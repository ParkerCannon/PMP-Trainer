# PMP Trainer local server
# Serves the app over http://127.0.0.1 so browser storage is stable,
# saves a disk backup of progress, and powers the in-app Update button.
#
# Usage:
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools\pmp-server.ps1
#
# Optional:
#   -Port 8123        preferred port (falls back to the next free port)
#   -RepoRoot <path>  folder that contains index.html
#   -NoBrowser        start the server without opening a window

param(
  [int]$Port = 8123,
  [string]$RepoRoot = (Split-Path -Parent $PSScriptRoot),
  [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
$env:GIT_TERMINAL_PROMPT = "0"

$RepoRoot = [IO.Path]::GetFullPath($RepoRoot)
$AppName = "PMP Trainer"

function Write-Log {
  param([string]$Message, [string]$Color = "Gray")
  Write-Host ("[{0}] {1}" -f (Get-Date).ToString("HH:mm:ss"), $Message) -ForegroundColor $Color
}

# ---------------------------------------------------------------------------
# Dependencies
# ---------------------------------------------------------------------------
function Find-Git {
  $cmd = Get-Command git -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  $candidates = @(
    (Join-Path $env:ProgramFiles "Git\cmd\git.exe"),
    (Join-Path ${env:ProgramFiles(x86)} "Git\cmd\git.exe"),
    (Join-Path $env:LOCALAPPDATA "Programs\Git\cmd\git.exe")
  )
  foreach ($c in $candidates) {
    if ($c -and (Test-Path -LiteralPath $c)) { return $c }
  }
  return $null
}

function Ensure-Git {
  $git = Find-Git
  if ($git) { return $git }

  Write-Log "Git is required for the in-app updater but was not found." "Yellow"
  $winget = Get-Command winget -ErrorAction SilentlyContinue
  if (-not $winget) {
    Write-Log "Install Git from https://git-scm.com/download/win, then start the app again." "Red"
    return $null
  }

  $answer = Read-Host "Install Git now with winget? [Y/n]"
  if ($answer -and $answer.Trim().ToLower() -notin @("y", "yes")) {
    Write-Log "Skipping Git install. The app will run, but updates are disabled." "Yellow"
    return $null
  }

  Write-Log "Installing Git with winget..." "Cyan"
  & winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
  if ($LASTEXITCODE -ne 0) {
    Write-Log "winget could not install Git (exit $LASTEXITCODE)." "Red"
  }
  return (Find-Git)
}

$script:Git = Ensure-Git
if (-not $script:Git) {
  Write-Log "Updater disabled. The study app itself will still work." "Yellow"
} else {
  Write-Log "Git: $script:Git"
}

# ---------------------------------------------------------------------------
# Small helpers
# ---------------------------------------------------------------------------
function Get-AppVersion {
  $meta = Join-Path $RepoRoot "data\meta.js"
  if (Test-Path -LiteralPath $meta) {
    $text = Get-Content -LiteralPath $meta -Raw
    if ($text -match 'version:\s*"([^"]+)"') { return $Matches[1] }
  }
  return "unknown"
}

function Invoke-Git {
  param([string[]]$GitArgs)
  if (-not $script:Git) {
    return [pscustomobject]@{ ok = $false; out = "Git is not available."; code = -1 }
  }
  $output = & $script:Git -C $RepoRoot @GitArgs 2>&1
  $code = $LASTEXITCODE
  return [pscustomobject]@{
    ok = ($code -eq 0)
    out = (($output | ForEach-Object { "$_" }) -join "`n").Trim()
    code = $code
  }
}

function Get-Commit {
  $r = Invoke-Git @("rev-parse", "--short", "HEAD")
  if ($r.ok) { return $r.out }
  return $null
}

function Get-Branch {
  $r = Invoke-Git @("rev-parse", "--abbrev-ref", "HEAD")
  if ($r.ok) { return $r.out }
  return $null
}

function Get-Behind {
  $r = Invoke-Git @("rev-list", "--count", "HEAD..@{u}")
  if ($r.ok -and $r.out -match '^\d+$') { return [int]$r.out }
  return $null
}

function Read-RequestBody {
  param($Request)
  if (-not $Request.HasEntityBody) { return "" }
  $reader = New-Object IO.StreamReader($Request.InputStream, $Request.ContentEncoding)
  try { return $reader.ReadToEnd() } finally { $reader.Close() }
}

function Send-Bytes {
  param($Response, [byte[]]$Bytes, [string]$ContentType, [int]$Status = 200, [switch]$NoBody)
  $Response.StatusCode = $Status
  $Response.ContentType = $ContentType
  $Response.Headers["Cache-Control"] = "no-store, no-cache, must-revalidate"
  $Response.Headers["Pragma"] = "no-cache"
  $Response.Headers["X-Content-Type-Options"] = "nosniff"
  $Response.ContentLength64 = $Bytes.Length
  if (-not $NoBody -and $Bytes.Length -gt 0) {
    $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
  }
}

function Send-Json {
  param($Response, $Object, [int]$Status = 200)
  $json = $Object | ConvertTo-Json -Depth 30 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($json)
  Send-Bytes -Response $Response -Bytes $bytes -ContentType "application/json; charset=utf-8" -Status $Status
}

function Send-Text {
  param($Response, [string]$Text, [int]$Status = 200)
  $bytes = [Text.Encoding]::UTF8.GetBytes($Text)
  Send-Bytes -Response $Response -Bytes $bytes -ContentType "text/plain; charset=utf-8" -Status $Status
}

function Test-OurServer {
  param([int]$TestPort)
  try {
    $r = Invoke-WebRequest -Uri ("http://127.0.0.1:{0}/api/ping" -f $TestPort) -UseBasicParsing -TimeoutSec 2
    if ($r.StatusCode -ne 200) { return $false }
    $info = $r.Content | ConvertFrom-Json
    return [bool]$info.ok
  } catch {
    return $false
  }
}

function Open-App {
  param([int]$OpenPort)
  if ($NoBrowser) { return }
  $url = ("http://127.0.0.1:{0}/" -f $OpenPort)
  $edge = @(
    (Join-Path ${env:ProgramFiles(x86)} "Microsoft\Edge\Application\msedge.exe"),
    (Join-Path $env:ProgramFiles "Microsoft\Edge\Application\msedge.exe")
  ) | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
  if ($edge) {
    Start-Process -FilePath $edge -ArgumentList ("--app={0}" -f $url) | Out-Null
  } else {
    Start-Process $url | Out-Null
  }
}

# ---------------------------------------------------------------------------
# Progress backup on disk
# ---------------------------------------------------------------------------
$ProgressDir = Join-Path $env:LOCALAPPDATA "PMP Trainer"
$ProgressFile = Join-Path $ProgressDir "progress.json"
$ProgressBackup = Join-Path $ProgressDir "progress.bak.json"
if (-not (Test-Path -LiteralPath $ProgressDir)) {
  New-Item -ItemType Directory -Path $ProgressDir -Force | Out-Null
}

function Read-Progress {
  if (-not (Test-Path -LiteralPath $ProgressFile)) {
    return [pscustomobject]@{ exists = $false; savedAt = $null; state = $null }
  }
  try {
    $raw = Get-Content -LiteralPath $ProgressFile -Raw
    $parsed = $raw | ConvertFrom-Json
    if ($parsed -and $parsed.state) {
      return [pscustomobject]@{ exists = $true; savedAt = $parsed.savedAt; state = $parsed.state }
    }
    # Older format: the file itself is the state.
    return [pscustomobject]@{ exists = $true; savedAt = (Get-Item -LiteralPath $ProgressFile).LastWriteTimeUtc.ToString("o"); state = $parsed }
  } catch {
    return [pscustomobject]@{ exists = $false; savedAt = $null; state = $null }
  }
}

function Write-ProgressFile {
  param([string]$Body)
  $parsed = $Body | ConvertFrom-Json
  if (-not $parsed -or -not $parsed.state) {
    throw "Progress payload must contain a state object."
  }
  $savedAt = (Get-Date).ToUniversalTime().ToString("o")
  $payload = [pscustomobject]@{ app = "PMP Trainer"; savedAt = $savedAt; state = $parsed.state }
  $json = $payload | ConvertTo-Json -Depth 40 -Compress

  if (Test-Path -LiteralPath $ProgressFile) {
    Copy-Item -LiteralPath $ProgressFile -Destination $ProgressBackup -Force
  }
  $tmp = $ProgressFile + ".tmp"
  [IO.File]::WriteAllText($tmp, $json, (New-Object System.Text.UTF8Encoding -ArgumentList $false))
  Move-Item -LiteralPath $tmp -Destination $ProgressFile -Force
  return $savedAt
}

# ---------------------------------------------------------------------------
# HTTP server
# ---------------------------------------------------------------------------
if (Test-OurServer $Port) {
  Write-Log ("{0} is already running on port {1}. Opening it." -f $AppName, $Port) "Green"
  Open-App $Port
  exit 0
}

$listener = New-Object System.Net.HttpListener
$boundPort = $null
try {
  $listener.Prefixes.Add(("http://127.0.0.1:{0}/" -f $Port))
  $listener.Start()
  $boundPort = $Port
} catch {
  # Preferred port is busy. Try the next few.
  try { $listener.Close() } catch { }
  for ($p = $Port + 1; $p -le ($Port + 12); $p++) {
    try {
      $listener = New-Object System.Net.HttpListener
      $listener.Prefixes.Add(("http://127.0.0.1:{0}/" -f $p))
      $listener.Start()
      $boundPort = $p
      break
    } catch {
      try { $listener.Close() } catch { }
    }
  }
}

if (-not $boundPort) {
  Write-Log "Could not start the local server. Close other PMP Trainer windows and try again." "Red"
  Read-Host "Press Enter to close"
  exit 1
}

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "text/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".ico"  = "image/x-icon"
  ".woff2" = "font/woff2"
  ".woff" = "font/woff"
  ".ttf"  = "font/ttf"
  ".txt"  = "text/plain; charset=utf-8"
  ".md"   = "text/plain; charset=utf-8"
  ".map"  = "application/json; charset=utf-8"
}

function Test-SameOrigin {
  param($Request)
  $origin = $Request.Headers["Origin"]
  if (-not $origin) { return $true }
  $allowed = @(
    ("http://127.0.0.1:{0}" -f $boundPort),
    ("http://localhost:{0}" -f $boundPort)
  )
  return ($allowed -contains $origin.TrimEnd("/"))
}

function Test-ApiGuard {
  param($Request)
  if (-not (Test-SameOrigin $Request)) { return $false }
  return ($Request.Headers["X-PMP-Trainer"] -eq "1")
}

Write-Log ("{0} local server: http://127.0.0.1:{1}/" -f $AppName, $boundPort) "Green"
Write-Log ("Repo: {0}" -f $RepoRoot)
Write-Log ("Disk backup: {0}" -f $ProgressFile)
Write-Log "Keep this window open while you study. Close it to stop the app." "Yellow"

Open-App $boundPort

while ($listener.IsListening) {
  $context = $null
  try {
    $context = $listener.GetContext()
  } catch {
    break
  }

  try {
    $req = $context.Request
    $res = $context.Response
    $method = $req.HttpMethod.ToUpperInvariant()
    $path = $req.Url.AbsolutePath
    $lower = $path.ToLowerInvariant()

    # ---------------- API ----------------
    if ($lower -eq "/api/ping") {
      Send-Json $res ([pscustomobject]@{
        ok = $true
        app = $AppName
        version = Get-AppVersion
        commit = Get-Commit
        branch = Get-Branch
        repo = $RepoRoot
        savedAt = (Read-Progress).savedAt
      })
      continue
    }

    if ($lower -eq "/api/status") {
      Send-Json $res ([pscustomobject]@{
        ok = $true
        version = Get-AppVersion
        commit = Get-Commit
        branch = Get-Branch
        behind = Get-Behind
        git = [bool]$script:Git
      })
      continue
    }

    if ($lower -eq "/api/progress" -and $method -eq "GET") {
      $p = Read-Progress
      Send-Json $res ([pscustomobject]@{
        ok = $true
        exists = $p.exists
        savedAt = $p.savedAt
        state = $p.state
      })
      continue
    }

    if ($lower -eq "/api/progress" -and $method -eq "POST") {
      if (-not (Test-ApiGuard $req)) { Send-Json $res ([pscustomobject]@{ ok = $false; message = "Forbidden." }) 403; continue }
      try {
        $savedAt = Write-ProgressFile (Read-RequestBody $req)
        Send-Json $res ([pscustomobject]@{ ok = $true; savedAt = $savedAt })
      } catch {
        Send-Json $res ([pscustomobject]@{ ok = $false; message = "$($_.Exception.Message)" }) 400
      }
      continue
    }

    if ($lower -eq "/api/update" -and $method -eq "POST") {
      if (-not (Test-ApiGuard $req)) { Send-Json $res ([pscustomobject]@{ ok = $false; message = "Forbidden." }) 403; continue }
      if (-not $script:Git) {
        Send-Json $res ([pscustomobject]@{ ok = $false; message = "Git is not available, so automatic updates are off." })
        continue
      }
      $from = Get-Commit
      $fetch = Invoke-Git @("fetch", "--quiet", "origin")
      if (-not $fetch.ok) {
        Send-Json $res ([pscustomobject]@{ ok = $false; message = "Could not reach GitHub. Check your connection and try again."; detail = $fetch.out; commit = $from })
        continue
      }
      $behind = Get-Behind
      if ($behind -eq 0) {
        Send-Json $res ([pscustomobject]@{ ok = $true; updated = $false; message = "You are already up to date."; commit = $from })
        continue
      }
      $pull = Invoke-Git @("pull", "--ff-only")
      $to = Get-Commit
      if (-not $pull.ok) {
        Send-Json $res ([pscustomobject]@{ ok = $false; message = "Update found, but the pull could not finish. Commit or stash local changes, then retry."; detail = $pull.out; commit = $from; behind = $behind })
        continue
      }
      Send-Json $res ([pscustomobject]@{ ok = $true; updated = $true; message = "Updated to $to."; from = $from; to = $to; commit = $to; behindBefore = $behind })
      Write-Log ("Updated {0} -> {1}" -f $from, $to) "Green"
      continue
    }

    if ($lower.StartsWith("/api/")) {
      Send-Json $res ([pscustomobject]@{ ok = $false; message = "Unknown API endpoint." }) 404
      continue
    }

    # ---------------- Static files ----------------
    if ($method -ne "GET" -and $method -ne "HEAD") {
      Send-Text $res "Method not allowed." 405
      continue
    }

    $relative = [Uri]::UnescapeDataString($path).TrimStart("/")
    if ([string]::IsNullOrWhiteSpace($relative)) { $relative = "index.html" }
    $relative = $relative.Replace("/", "\")

    # Never serve Git internals or the disk backup.
    if ($relative -match '(^|\\)\.git(\\|$)' -or $relative -match 'progress(\.bak)?\.json$') {
      Send-Text $res "Not found." 404
      continue
    }

    $full = [IO.Path]::GetFullPath((Join-Path $RepoRoot $relative))
    if (-not $full.StartsWith($RepoRoot, [StringComparison]::OrdinalIgnoreCase)) {
      Send-Text $res "Forbidden." 403
      continue
    }

    if (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
      # Unknown extensionless route: let the app's hash router handle it.
      if (-not [IO.Path]::HasExtension($full)) {
        $full = Join-Path $RepoRoot "index.html"
      }
    }

    if (Test-Path -LiteralPath $full -PathType Leaf) {
      $bytes = [IO.File]::ReadAllBytes($full)
      $ext = [IO.Path]::GetExtension($full).ToLowerInvariant()
      $type = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
      Send-Bytes -Response $res -Bytes $bytes -ContentType $type -NoBody:($method -eq "HEAD")
    } else {
      Send-Text $res ("Not found: {0}" -f $path) 404
    }
  } catch {
    try { Send-Text $context.Response ("Server error: {0}" -f $_.Exception.Message) 500 } catch { }
  } finally {
    try { $context.Response.Close() } catch { }
  }
}

try { $listener.Stop() } catch { }
Write-Log "Server stopped." "Yellow"
