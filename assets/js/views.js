/* global window, Data, Store, U, Charts, Planner, Quiz, Exam, SRS, QView */
(function () {
  "use strict";

  const DOMAIN_ORDER = ["start", "people", "process", "business", "cross"];
  const TABS = [
    ["glossary", "Glossary"],
    ["formulas", "Formulas & calculators"],
    ["eco", "ECO tasks"],
    ["processes", "Process map"],
    ["principles", "PMBOK 8"],
    ["agile", "Agile sheet"],
    ["exam", "Exam guide"]
  ];

  function md(s) {
    return U.esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`(.+?)`/g, "<code>$1</code>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  function badge(domainId, text) {
    const d = Data.domain(domainId);
    return '<span class="badge" data-domain="' + domainId + '">' + U.esc(text || d.name) + "</span>";
  }

  function pageHead(kicker, title, desc, actions) {
    return '<div class="page-head"><div class="grow"><div class="kicker">' + U.esc(kicker) + "</div><h1>" + U.esc(title) + "</h1>" +
      (desc ? "<p>" + U.esc(desc) + "</p>" : "") + "</div>" + (actions ? '<div class="row">' + actions + "</div>" : "") + "</div>";
  }

  function emptyBox(icon, title, text, actions) {
    return '<div class="empty"><div class="big">' + icon + "</div><h3>" + U.esc(title) + "</h3><p>" + U.esc(text) + "</p>" + (actions || "") + "</div>";
  }

  function when(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (isNaN(d)) return "—";
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) + " · " + d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  }

  function domainProgress(ds) {
    return '<div class="progress-row"><div class="progress thin"><div class="bar ' + ds.id + '" style="width:' + U.clamp(ds.mastery, 0, 100) + '%"></div></div><span class="val">' + ds.mastery + "%</span></div>";
  }

  function callout(variant, title, body) {
    let inner = "";
    if (Array.isArray(body)) inner = "<ul>" + body.map((b) => "<li>" + md(b) + "</li>").join("") + "</ul>";
    else inner = "<p>" + md(body) + "</p>";
    return '<div class="callout ' + variant + '"><div class="ct">' + U.esc(title) + "</div>" + inner + "</div>";
  }

  function sectionHTML(sec) {
    if (!sec) return "";
    switch (sec.t) {
      case "h": return "<h2>" + U.esc(sec.text) + "</h2>";
      case "h3": return "<h3>" + U.esc(sec.text) + "</h3>";
      case "p": return "<p>" + md(sec.text) + "</p>";
      case "list": return "<ul>" + (sec.items || []).map((i) => "<li>" + md(i) + "</li>").join("") + "</ul>";
      case "ol": return "<ol>" + (sec.items || []).map((i) => "<li>" + md(i) + "</li>").join("") + "</ol>";
      case "table":
        return '<table><thead><tr>' + (sec.headers || []).map((h) => "<th>" + U.esc(h) + "</th>").join("") + "</tr></thead><tbody>" +
          (sec.rows || []).map((r) => "<tr>" + r.map((c) => "<td>" + md(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
      case "callout": return callout(sec.variant || "exam", sec.title || "Exam lens", sec.text || sec.items || "");
      case "example": return callout("example", sec.title || "Worked example", sec.text || sec.items || "");
      case "formula": return '<div class="formula">' + U.esc(sec.text) + "</div>" + (sec.caption ? '<div class="help mb-2">' + md(sec.caption) + "</div>" : "");
      default: return sec.text ? "<p>" + md(sec.text) + "</p>" : "";
    }
  }

  function lessonCard(l) {
    const st = Store.lesson(l.id);
    const d = Data.domain(l.domain);
    return '<div class="card lesson-card">' +
      (st.read ? '<div class="done" title="Complete">✓</div>' : "") +
      '<div class="meta">' + badge(l.domain, d.short) + (l.task ? '<span class="chip">' + U.esc(l.task) + "</span>" : "") + (st.bookmark ? '<span class="chip" style="color:var(--warn)">Bookmarked</span>' : "") + "</div>" +
      '<h3><a href="#/lesson/' + l.id + '">' + U.esc(l.title) + "</a></h3>" +
      '<p class="summary">' + U.esc(l.summary || "") + "</p>" +
      '<div class="row between"><span class="tiny dim">' + U.minutes(l.minutes) + " · " + (l.sections ? l.sections.length : 0) + " sections</span>" +
      '<a class="btn sm ghost" href="#/lesson/' + l.id + '">' + (st.read ? "Review" : "Open") + "</a></div></div>";
  }

  const Views = {};

  /* ============================= DASHBOARD ============================= */
  Views.dashboard = function () {
    const s = Store.stats();
    const profile = Store.state.profile;
    const today = U.today();
    const next = Data.lessons.find((l) => !Store.lesson(l.id).read) || Data.lessons[0];
    const plan = Planner.generate();
    const wk = plan.weeks[plan.current] || plan.weeks[0];
    const due = SRS.stats();
    const days = profile.examDate ? U.daysBetween(today, profile.examDate) : null;
    const hour = new Date().getHours();
    const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    const name = profile.name ? ", " + profile.name : "";

    let h = '<div class="hero"><div class="hero-main">';
    h += '<div class="greeting">' + greet + U.esc(name) + " · " + U.fmtDate(today) + "</div>";
    h += "<h1>" + (s.attempts === 0 ? "Let's build your exam instincts." : s.readiness >= 75 ? "You're in exam-ready range." : "Keep the streak alive.") + "</h1>";
    h += '<p class="lead">' + (s.attempts === 0
      ? "Start with the exam blueprint and the PMI mindset, then run a short diagnostic. The trainer will build your plan from there."
      : "You have answered " + s.attempts + " practice questions at " + Math.round(s.accuracy * 100) + "% accuracy. Next best move: " + (Store.weakTasks().length ? "repair " + Data.task(Store.weakTasks()[0].id).title.toLowerCase() : "a mixed 10-question set") + ".") + "</p>";
    h += '<div class="row"><a class="btn primary lg" href="#/lesson/' + next.id + '">' + U.icon("play", 17) + " Continue: " + U.esc(next.title.length > 42 ? next.title.slice(0, 42) + "…" : next.title) + "</a>";
    h += '<button class="btn lg" data-action="quick-quiz">10-question warm-up</button></div>';
    h += '<div class="quick-grid">';
    h += '<button class="quick" data-action="quick-quiz"><span class="q-ico">' + U.icon("target", 17) + '</span><span>Practice quiz<small>10 adaptive questions</small></span></button>';
    h += '<button class="quick" data-action="due-cards"><span class="q-ico">' + U.icon("layers", 17) + '</span><span>Flashcards<small>' + due.due + " due · " + due.fresh + " new</small></span></button>";
    h += '<button class="quick" data-action="start-exam" data-kind="full"><span class="q-ico">' + U.icon("clock", 17) + '</span><span>Full mock<small>180 questions · 240 min</small></span></button>';
    h += "</div></div>";
    h += '<div class="hero-side">';
    h += '<div class="card"><div class="readiness-wrap">' + Charts.donut(s.readiness, { size: 122, stroke: 11, sub: "readiness" }) +
      '<div><div class="eyebrow">Exam readiness</div><div class="stat"><span class="n" style="font-size:24px">' + U.esc(s.label) + '</span><span class="l">practice heuristic</span></div>' +
      '<a class="tiny" href="#/progress">See the breakdown →</a></div></div></div>';
    h += '<div class="card">' + (days != null && days >= 0
      ? '<div class="eyebrow">Exam countdown</div><div class="countdown"><b>' + days + '</b><span>' + U.plural(days, "day") + " to go</span></div><div class=\"help mt-1\">" + U.fmtDate(profile.examDate) + " · " + plan.weeksCount + "-week plan</div>"
      : '<div class="eyebrow">Steady pace</div><div class="countdown"><b>' + s.streak + '</b><span>day streak</span></div><div class="help mt-1">No exam date set. Default: 10 weeks at 7 hrs/week.</div><a class="tiny" href="#/planner">Set your target date →</a>') + "</div>";
    h += "</div></div>";

    h += '<div class="grid g3 mt-3">';
    ["people", "process", "business"].forEach((id) => {
      const ds = s.domains[id];
      const d = Data.domain(id);
      h += '<div class="card"><div class="card-head"><div>' + badge(id) + ' <span class="tiny dim">' + d.weight + "% of exam</span></div><b style=\"font-size:20px\">" + ds.mastery + "%</b></div>";
      h += domainProgress(ds);
      h += '<div class="row between mt-2 tiny muted"><span>' + ds.lessonsDone + "/" + ds.lessonsTotal + " lessons</span><span>" + (ds.attempts ? ds.correct + "/" + ds.attempts + " correct" : "No questions yet") + "</span></div>";
      h += '<a class="btn sm ghost full mt-2" href="#/learn">Study ' + U.esc(d.short) + "</a></div>";
    });
    h += "</div>";

    h += '<div class="grid g2 mt-3">';
    h += '<div class="card"><div class="card-head"><h3>This week</h3><a class="btn sm ghost" href="#/planner">Full plan</a></div>';
    h += '<div class="eyebrow">Week ' + wk.n + " of " + plan.weeksCount + " · " + U.fmtShort(wk.start) + "–" + U.fmtShort(wk.end) + "</div>";
    h += '<h2 style="font-size:19px;margin:6px 0 10px">' + U.esc(wk.focus) + "</h2>";
    if (wk.lessons.length) {
      h += '<div class="stack" style="gap:7px">';
      wk.lessons.slice(0, 5).forEach((id) => {
        const l = Data.lesson(id);
        if (!l) return;
        const done = Store.lesson(id).read;
        h += '<a href="#/lesson/' + id + '" class="row" style="color:var(--text);gap:9px"><span class="dot ' + (done ? "ok" : l.domain) + '"></span><span class="sm" style="flex:1">' + U.esc(l.title) + '</span><span class="tiny dim">' + U.minutes(l.minutes) + "</span></a>";
      });
      if (wk.lessons.length > 5) h += '<div class="help">+' + (wk.lessons.length - 5) + " more this week</div>";
      h += "</div>";
    } else {
      h += '<p class="muted sm">No new lessons scheduled. Use the time for practice, flashcards and mock review.</p>';
    }
    h += '<div class="row mt-2"><span class="chip">' + wk.practice + " questions</span><span class=\"chip\">" + wk.cards + " card reviews</span>" + (wk.mock ? '<span class="chip" style="color:var(--warn)">' + (wk.mock === "full" ? "Full mock" : "Half mock") + "</span>" : "") + "</div></div>";

    h += '<div class="card"><div class="card-head"><h3>Recent activity</h3><a class="btn sm ghost" href="#/progress">Progress</a></div>';
    const feed = [];
    Store.state.sessions.forEach((x) => feed.push({ at: x.at, type: "Practice", text: x.total + " questions · " + x.pct + "%", pct: x.pct }));
    Store.state.exams.forEach((x) => feed.push({ at: x.at, type: x.label || "Mock", text: x.total + " scored · " + x.pct + "%", pct: x.pct }));
    feed.sort((a, b) => String(b.at).localeCompare(String(a.at)));
    if (!feed.length) {
      h += '<p class="muted sm">Nothing yet. Your first 10-question set takes about 10 minutes.</p><button class="btn sm primary" data-action="quick-quiz">Start now</button>';
    } else {
      h += '<div class="stack" style="gap:10px">';
      feed.slice(0, 5).forEach((f) => {
        const col = f.pct >= 70 ? "var(--ok)" : f.pct >= 50 ? "var(--warn)" : "var(--danger)";
        h += '<div class="row between"><div><div class="sm"><b>' + U.esc(f.type) + "</b> · " + U.esc(f.text) + '</div><div class="tiny dim">' + when(f.at) + '</div></div><b style="color:' + col + '">' + f.pct + "%</b></div>";
      });
      h += "</div>";
    }
    h += "</div></div>";

    if (s.lessonsDone === 0) {
      h += '<div class="card mt-3" style="border-color:color-mix(in srgb,var(--accent) 35%,var(--line))"><div class="card-head"><h3>New here? Start in this order</h3></div><div class="grid g3">';
      const starts = ["S1", "S3", "S2"].map((id) => Data.lesson(id)).filter(Boolean);
      starts.forEach((l) => {
        h += '<a class="card flat link" href="#/lesson/' + l.id + '" style="text-decoration:none;color:var(--text)"><div class="eyebrow">Start here</div><h3 style="font-size:15px;margin:6px 0">' + U.esc(l.title) + '</h3><div class="help">' + U.minutes(l.minutes) + "</div></a>";
      });
      h += "</div></div>";
    }
    return h;
  };

  /* ============================= LEARN ============================= */
  Views.learn = function () {
    const lt = Store.lessonTotals();
    let h = pageHead("Curriculum", "Learn", "Thirty-four modules mapped to the 26 official 2026 ECO tasks, plus the cross-cutting knowledge the scenarios assume.",
      '<a class="btn ghost" href="#/reference/eco">ECO checklist</a>');
    h += '<div class="card mb-2"><div class="row between"><div><div class="eyebrow">Coverage</div><div class="stat"><span class="n" style="font-size:24px">' + lt.done + " / " + lt.total + '</span><span class="l">modules complete</span></div></div><div style="min-width:220px;flex:1;max-width:420px"><div class="progress tall"><div class="bar" style="width:' + U.pct(lt.done, lt.total) + '%"></div></div><div class="help mt-1">' + U.pct(lt.done, lt.total) + "% of the curriculum</div></div></div></div>";
    h += '<div class="row mb-2"><div class="row" id="learnFilters">';
    h += '<button class="chip click ' + (App.learnFilter === "all" ? "active" : "") + '" data-action="learn-filter" data-d="all">All</button>';
    DOMAIN_ORDER.forEach((id) => {
      const d = Data.domain(id);
      if (!Data.lessonsFor(id).length) return;
      h += '<button class="chip click ' + (App.learnFilter === id ? "active" : "") + '" data-action="learn-filter" data-d="' + id + '">' + U.esc(d.short) + "</button>";
    });
    h += '</div><div class="spacer"></div><input type="search" id="learnSearch" placeholder="Search modules…" value="' + U.esc(App.learnQuery) + '" style="max-width:280px"></div>';
    h += '<div id="learnList">' + Views.learnList() + "</div>";
    return h;
  };

  Views.learnList = function () {
    const q = (App.learnQuery || "").toLowerCase().trim();
    let list = Data.lessons.filter((l) => App.learnFilter === "all" || l.domain === App.learnFilter);
    if (q) {
      list = list.filter((l) => {
        const txt = [l.title, l.summary, l.taskTitle, l.task, (l.keyTerms || []).map((k) => k.term + " " + k.def).join(" ")].join(" ").toLowerCase();
        return txt.indexOf(q) !== -1;
      });
    }
    if (!list.length) return emptyBox("⌕", "No modules match", "Try a different search or filter.", '<button class="btn sm ghost" data-action="clear-learn-filter">Clear filters</button>');
    let h = "";
    DOMAIN_ORDER.forEach((domId) => {
      const group = list.filter((l) => l.domain === domId);
      if (!group.length) return;
      const d = Data.domain(domId);
      const done = group.filter((l) => Store.lesson(l.id).read).length;
      h += '<div class="mb-3"><div class="row between mb-2"><div class="row">' + badge(domId) + '<h2 style="margin:0;font-size:19px">' + U.esc(d.name) + "</h2>" +
        (d.weight ? '<span class="tiny dim">' + d.weight + "% of exam</span>" : "") + '</div><span class="tiny dim">' + done + " / " + group.length + " complete</span></div>";
      h += '<div class="grid g3">' + group.map(lessonCard).join("") + "</div></div>";
    });
    h += '<div class="card mt-2"><div class="card-head"><h3>Task checklist</h3><span class="tiny dim">26 ECO tasks</span></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Task</th><th>Domain</th><th>Lesson</th><th>Questions</th><th>Accuracy</th><th></th></tr></thead><tbody>';
    Data.tasks.forEach((t) => {
      const l = Data.lessonForTask(t.id);
      const read = l && Store.lesson(l.id).read;
      const qs = Data.questionsFor({ task: t.id });
      const attempted = qs.filter((q) => Store.question(q.id).attempts > 0);
      let correct = 0, attempts = 0;
      attempted.forEach((q) => { const st = Store.question(q.id); correct += st.correct; attempts += st.attempts; });
      const acc = attempts ? Math.round((correct / attempts) * 100) : null;
      h += "<tr><td><b>" + U.esc(t.id) + "</b> · " + U.esc(t.title) + "</td><td>" + badge(t.domain, Data.domain(t.domain).short) + "</td>";
      h += "<td>" + (l ? '<a href="#/lesson/' + l.id + '">' + (read ? "✓ " : "") + U.esc(l.title) + "</a>" : '<span class="dim">—</span>') + "</td>";
      h += '<td class="num-cell">' + qs.length + "</td><td>" + (acc == null ? '<span class="dim">—</span>' : '<b style="color:' + (acc >= 70 ? "var(--ok)" : acc >= 50 ? "var(--warn)" : "var(--danger)") + '">' + acc + "%</b>") + "</td>";
      h += '<td><button class="btn sm ghost" data-action="task-quiz" data-task="' + t.id + '">Practice</button></td></tr>';
    });
    h += "</tbody></table></div></div>";
    return h;
  };

  /* ============================= LESSON ============================= */
  Views.lesson = function (id) {
    const l = Data.lesson(id);
    if (!l) return emptyBox("?", "Module not found", "That lesson link does not exist.", '<a class="btn primary" href="#/learn">Back to Learn</a>');
    const st = Store.lesson(l.id);
    const d = Data.domain(l.domain);
    const idx = Data.lessons.findIndex((x) => x.id === l.id);
    const prev = Data.lessons[idx - 1], next = Data.lessons[idx + 1];
    const qs = l.task ? Data.questionsFor({ task: l.task }) : [];

    let h = '<div class="lesson-hero"><div class="grow"><div class="row mb-1">' + badge(l.domain) + (l.task ? '<span class="chip">' + U.esc(l.task) + " · " + U.esc(l.taskTitle || "") + "</span>" : "") + '<span class="chip">' + U.minutes(l.minutes) + "</span>" + (st.read ? '<span class="chip" style="color:var(--ok)">✓ Complete</span>' : "") + "</div>";
    h += "<h1>" + U.esc(l.title) + "</h1><p class=\"summary\">" + U.esc(l.summary) + "</p></div>";
    h += '<div class="row"><button class="btn ' + (st.bookmark ? "soft" : "ghost") + '" data-action="lesson-bookmark">' + U.icon("bookmark", 16) + (st.bookmark ? " Bookmarked" : " Bookmark") + "</button>";
    h += '<button class="btn ' + (st.read ? "ok" : "primary") + '" data-action="lesson-complete">' + (st.read ? "✓ Complete" : "Mark complete") + "</button></div></div>";

    h += '<div class="lesson-body"><article class="prose">';
    if (l.objectives && l.objectives.length) {
      h += '<div class="callout tip"><div class="ct">' + U.icon("target", 14) + " In this module</div><ul>" + l.objectives.map((o) => "<li>" + md(o) + "</li>").join("") + "</ul></div>";
    }
    (l.sections || []).forEach((s) => { h += sectionHTML(s); });

    if (l.check) {
      h += '<div class="quickcheck" data-lesson="' + l.id + '"><div class="eyebrow">Two-minute check</div><h3 style="margin:6px 0 10px">' + U.esc(l.check.q) + "</h3>";
      (l.check.options || []).forEach((opt, i) => {
        h += '<button type="button" class="qc-opt" data-action="qc-answer" data-i="' + i + '">' + QView.letter(i) + ". " + U.esc(opt) + "</button>";
      });
      h += '<div id="qcWhy" class="feedback mt-1" style="display:none"></div></div>';
    }

    if (l.tips && l.tips.length) h += callout("tip", "Exam tips", l.tips);
    if (l.traps && l.traps.length) h += callout("trap", "Common traps", l.traps);

    h += '<div class="complete-bar"><button class="btn ' + (st.read ? "ok" : "primary") + '" data-action="lesson-complete">' + (st.read ? "✓ Marked complete" : "Mark lesson complete") + "</button>";
    if (l.task) h += '<button class="btn ghost" data-action="task-quiz" data-task="' + l.task + '">Practice this task (' + qs.length + " questions)</button>";
    h += '<span class="help">Your progress saves automatically on this device.</span></div>';
    h += '<div class="note-area"><label class="field">Your notes<textarea data-note="' + l.id + '" placeholder="Write the one thing you want to remember from this module…">' + U.esc(st.note || "") + "</textarea></label></div>";
    h += '<div class="row between mt-3"><div class="row">' + (prev ? '<a class="btn ghost" href="#/lesson/' + prev.id + '">← ' + U.esc(prev.title.length > 30 ? prev.title.slice(0, 30) + "…" : prev.title) + "</a>" : "") + "</div>" +
      (next ? '<a class="btn" href="#/lesson/' + next.id + '">' + U.esc(next.title.length > 30 ? next.title.slice(0, 30) + "…" : next.title) + " →</a>" : "") + "</div>";
    h += "</article>";

    h += '<aside class="lesson-side">';
    h += '<div class="side-card"><h4>Module map</h4><div class="obj"><span>' + U.icon("book", 14) + "</span><span>" + (l.sections || []).length + " sections</span></div><div class=\"obj\"><span>" + U.icon("clock", 14) + "</span><span>" + U.minutes(l.minutes) + "</span></div>";
    if (l.task) h += '<div class="obj"><span>' + U.icon("target", 14) + "</span><span>" + U.esc(l.task + " · " + (l.taskTitle || "")) + "</span></div>";
    h += "</div>";
    if (l.keyTerms && l.keyTerms.length) {
      h += '<div class="side-card"><h4>Key terms</h4><div class="terms">' + l.keyTerms.map((k) => '<div class="term"><b>' + U.esc(k.term) + "</b><span>" + U.esc(k.def) + "</span></div>").join("") + "</div></div>";
    }
    if (qs.length) {
      h += '<div class="side-card"><h4>Apply it</h4><p class="help">Test this task with ' + qs.length + " practice questions.</p><button class=\"btn primary sm full\" data-action=\"task-quiz\" data-task=\"" + l.task + '">Start practice</button></div>';
    }
    h += '<div class="side-card"><h4>Reference</h4><div class="stack" style="gap:6px">';
    h += '<a class="sm" href="#/reference/eco">ECO task list</a><a class="sm" href="#/reference/formulas">Formula sheet</a><a class="sm" href="#/reference/glossary">Glossary</a>';
    h += "</div></div></aside></div>";
    return h;
  };

  /* ============================= PRACTICE ============================= */
  Views.practice = function () {
    if (Quiz.active) return Views.practiceSession();
    const cfg = App.practiceCfg;
    const s = Store.stats();
    const missed = Data.questions.filter((q) => Store.question(q.id).lastCorrect === false).length;
    let h = pageHead("Practice", "Question bank", "Scenario-style practice with a detailed rationale and lesson reference for every answer. Filter by domain, task, delivery approach, or focus on what you keep missing.",
      '<a class="btn ghost" href="#/progress">Weak areas</a>');

    h += '<div class="grid g4 mb-2">';
    h += '<div class="card"><div class="stat"><span class="n">' + s.attempts + '</span><span class="l">Questions answered</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + Math.round(s.accuracy * 100) + '%</span><span class="l">Overall accuracy</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + missed + '</span><span class="l">To repair</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + s.tasks.filter((t) => t.attempts === 0).length + '</span><span class="l">Untouched tasks</span></div></div>';
    h += "</div>";

    h += '<form data-form="practice-start"><div class="grid g2">';
    h += '<div class="card"><div class="card-head"><h3>1. Choose a focus</h3></div><div class="row mb-2">';
    [["all", "All domains"], ["weak", "Weak areas"], ["missed", "Missed questions"]].forEach((m) => {
      h += '<button type="button" class="chip click ' + (cfg.scope === m[0] ? "active" : "") + '" data-action="practice-scope" data-v="' + m[0] + '">' + m[1] + "</button>";
    });
    h += "</div>";
    if (cfg.scope === "missed" && !missed) h += '<div class="callout warn"><div class="ct">Nothing to repair yet</div><p>Answer some questions first. Any question you miss lands here automatically.</p></div>';
    if (cfg.scope === "weak") h += '<div class="callout info"><div class="ct">Adaptive repair</div><p>Pulls from tasks where your accuracy is lowest and from questions you last got wrong.</p></div>';
    h += '<label class="field">Domain<select data-pcfg="domain"><option value="">All domains</option>';
    ["people", "process", "business"].forEach((id) => { h += '<option value="' + id + '"' + (cfg.domain === id ? " selected" : "") + ">" + Data.domain(id).name + " (" + Data.questionsFor({ domain: id }).length + ")</option>"; });
    h += "</select></label>";
    h += '<label class="field mt-2">Task<select data-pcfg="task"><option value="">All tasks</option>';
    Data.tasks.filter((t) => !cfg.domain || t.domain === cfg.domain).forEach((t) => {
      h += '<option value="' + t.id + '"' + (cfg.task === t.id ? " selected" : "") + ">" + t.id + " · " + U.esc(t.title) + "</option>";
    });
    h += "</select></label></div>";

    h += '<div class="card"><div class="card-head"><h3>2. Tune the set</h3></div>';
    h += '<div class="form-grid"><label class="field">Delivery approach<select data-pcfg="approach"><option value="any">Any approach</option>';
    ["predictive", "agile", "hybrid"].forEach((a) => { h += '<option value="' + a + '"' + (cfg.approach === a ? " selected" : "") + ">" + a.charAt(0).toUpperCase() + a.slice(1) + "</option>"; });
    h += '</select></label><label class="field">Difficulty<select data-pcfg="difficulty"><option value="">Any</option><option value="1"' + (String(cfg.difficulty) === "1" ? " selected" : "") + '>1 · Recall</option><option value="2"' + (String(cfg.difficulty) === "2" ? " selected" : "") + '>2 · Apply</option><option value="3"' + (String(cfg.difficulty) === "3" ? " selected" : "") + '>3 · Analyze</option></select></label>';
    h += '<label class="field">Questions<select data-pcfg="count">' + [10, 20, 40, 60].map((n) => '<option value="' + n + '"' + (Number(cfg.count) === n ? " selected" : "") + ">" + n + "</option>").join("") + '</select></label><label class="field">Mode<select data-pcfg="adaptive"><option value="1"' + (cfg.adaptive ? " selected" : "") + ">Adaptive (recommended)</option><option value=\"0\"" + (!cfg.adaptive ? " selected" : "") + ">Random mix</option></select></label></div>";
    h += '<div class="callout exam mt-2"><div class="ct">Why adaptive?</div><p>Adaptive practice up-weights questions you have not seen, questions you missed, and tasks where your accuracy is lowest. It still mixes domains by exam weight.</p></div>';
    h += '<button class="btn primary lg full mt-2" data-action="practice-start">Start practice</button></div>';
    h += "</div></form>";

    const recent = Store.state.sessions.slice(0, 6);
    if (recent.length) {
      h += '<div class="card mt-3"><div class="card-head"><h3>Recent sessions</h3><a class="sm" href="#/history">View all history</a></div><div class="table-wrap"><table class="tbl"><thead><tr><th>When</th><th>Scope</th><th>Questions</th><th>Score</th><th>Time</th></tr></thead><tbody>';
      recent.forEach((x) => {
        h += "<tr><td>" + when(x.at) + "</td><td>" + U.esc(x.scopeLabel || x.scope || "practice") + "</td><td class=\"num-cell\">" + x.total + "</td><td><b style=\"color:" + (x.pct >= 70 ? "var(--ok)" : x.pct >= 50 ? "var(--warn)" : "var(--danger)") + '">' + x.pct + '%</b></td><td class="dim">' + U.clock(x.seconds || 0) + "</td></tr>";
      });
      h += "</tbody></table></div></div>";
    }
    return h;
  };

  Views.practiceSession = function () {
    return '<div class="row between mb-2 no-print"><div class="row"><span class="badge" data-domain="process">Practice</span><span class="tiny dim">Answers save automatically</span></div><button class="btn sm ghost" data-action="quiz-exit">Exit practice</button></div>' + Quiz.render();
  };

  /* ============================= FLASHCARDS ============================= */
  Views.flashcards = function () {
    if (App.fc) return Views.flashcardsSession();
    const stats = SRS.stats();
    const domains = ["people", "process", "business"];
    let h = pageHead("Memory", "Flashcards", "Spaced repetition for the terms, formulas and distinctions that scenario questions assume you know cold.",
      '<a class="btn ghost" href="#/settings">Daily limit</a>');
    h += '<div class="grid g4 mb-3">';
    h += '<div class="card"><div class="stat"><span class="n">' + stats.due + '</span><span class="l">Due today</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + stats.fresh + '</span><span class="l">New cards</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + stats.mature + '</span><span class="l">Mature</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + stats.total + '</span><span class="l">Total cards</span></div></div>';
    h += "</div>";
    h += '<div class="grid g3">';
    domains.forEach((id) => {
      const st = SRS.stats(id);
      const d = Data.domain(id);
      h += '<div class="card"><div class="card-head"><div>' + badge(id) + "</div><span class=\"tiny dim\">" + st.total + " cards</span></div>";
      h += '<div class="progress thin mb-2"><div class="bar ' + id + '" style="width:' + U.pct(st.mature, st.total) + '%"></div></div>';
      h += '<div class="row between tiny muted"><span>' + st.due + " due · " + st.fresh + " new</span><span>" + st.mature + " mature</span></div>";
      h += '<button class="btn primary sm full mt-2" data-action="fc-start" data-domain="' + id + '">Review ' + U.esc(d.short) + "</button></div>";
    });
    h += "</div>";
    h += '<div class="card mt-2 center"><div class="row" style="justify-content:center"><button class="btn" data-action="fc-start" data-domain="">Review everything due</button><button class="btn ghost" data-action="fc-start" data-domain="" data-all="1">Review ahead (10 cards)</button></div>';
    h += '<p class="help mt-2">Grades: Again, Hard, Good, Easy. Intervals expand as cards mature. New cards per day: ' + (Store.state.profile.dailyNewCards || 15) + ".</p></div>";
    return h;
  };

  Views.flashcardsSession = function () {
    const f = App.fc;
    const total = f.queue.length;
    if (f.i >= total) {
      return '<div class="fc-stage"><div class="card pad-lg center"><div class="kicker">Review complete</div><h1>Cards done.</h1><p class="muted">You reviewed ' + total + " cards · " + f.again + " marked for another pass.</p><div class=\"row\" style=\"justify-content:center\"><button class=\"btn primary\" data-action=\"fc-restart\">Review more</button><a class=\"btn\" href=\"#/flashcards\">Back to decks</a></div></div></div>";
    }
    const c = f.queue[f.i];
    const st = Store.state.cards[c.id];
    const d = Data.domain(c.domain);
    let h = '<div class="fc-stage">';
    h += '<div class="row between mb-2 no-print"><div class="row">' + badge(c.domain) + '<span class="chip">' + (f.i + 1) + " / " + total + '</span><span class="chip">' + (st && st.interval ? "interval " + st.interval + "d" : "new") + "</span></div>";
    h += '<button class="btn sm ghost" data-action="fc-exit">End review</button></div>';
    h += '<div class="flashcard" data-action="fc-flip">';
    h += '<div class="fc-side">' + (f.flipped ? "Answer" : "Prompt") + "</div>";
    h += '<div class="fc-text">' + U.esc(c.front) + "</div>";
    if (f.flipped) h += '<div class="fc-back">' + U.esc(c.back) + "</div>";
    h += '<div class="fc-hint">' + (f.flipped ? "Grade yourself below" : "Click or press Space to reveal") + "</div></div>";
    if (!f.flipped) {
      h += '<button class="btn primary lg full mt-2" data-action="fc-flip">Show answer</button>';
    } else {
      h += '<div class="grade-row">';
      [["Again", 0, "var(--danger)"], ["Hard", 1, "var(--warn)"], ["Good", 2, "var(--accent)"], ["Easy", 3, "var(--ok)"]].forEach((g) => {
        h += '<button class="btn" data-action="fc-grade" data-g="' + g[1] + '" style="border-color:' + g[2] + '"><b>' + g[0] + "</b><span>" + SRS.nextInterval(c.id, g[1]) + "</span></button>";
      });
      h += "</div>";
    }
    h += '<div class="row mt-2" style="justify-content:center"><button class="btn sm ghost" data-action="fc-exit">End session</button></div></div>';
    return h;
  };

  /* ============================= EXAMS ============================= */
  Views.exams = function () {
    if (Exam.active) return Exam.render();
    let h = pageHead("Simulation", "Mock exams", "Full-length practice under exam conditions: 180 questions, 240 minutes, weighted domains, two breaks, and a diagnostic report.",
      '<a class="btn ghost" href="#/reference/exam">Exam guide</a>');
    h += '<div class="grid g3 mb-3">';
    const kinds = [
      { k: "full", t: "Full mock", q: 180, m: 240, d: "The real thing. 170 scored + 10 hidden pretest questions, weighted 33/41/26, with breaks after Q60 and Q120. Each attempt draws a fresh form from the 500-question bank." },
      { k: "half", t: "Half mock", q: 90, m: 120, d: "A focused simulation for a weekday evening. One break at the halfway mark." },
      { k: "quick", t: "Quick mock", q: 30, m: 35, d: "A low-friction timed set to practice pacing and question triage." }
    ];
    kinds.forEach((x) => {
      h += '<div class="card"><div class="row between mb-1"><h3 style="margin:0">' + x.t + '</h3><span class="badge" data-domain="process">' + x.q + " Q</span></div>";
      h += '<p class="muted sm">' + x.d + "</p>";
      h += '<div class="row tiny dim mb-2"><span>' + U.icon("clock", 13) + " " + x.m + " min</span><span>·</span><span>" + Math.round(x.m / x.q * 60) + " sec/question</span></div>";
      h += '<button class="btn primary full" data-action="start-exam" data-kind="' + x.k + '">Start ' + x.t.toLowerCase() + "</button></div>";
    });
    h += "</div>";

    const exams = Store.state.exams;
    if (exams.length) {
      h += '<div class="card mb-3"><div class="card-head"><h3>Your mock history</h3><span class="tiny dim">Best full mock: ' + (Store.mockBest("full") ? Store.mockBest("full").pct + "%" : "—") + "</span></div>";
      h += '<div class="table-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Type</th><th>Score</th><th>Correct</th><th>Time</th><th>Trend</th></tr></thead><tbody>';
      exams.forEach((e) => {
        h += "<tr><td>" + when(e.at) + "</td><td>" + U.esc(e.label || e.kind) + "</td><td><b style=\"color:" + (e.pct >= 75 ? "var(--ok)" : e.pct >= 60 ? "var(--warn)" : "var(--danger)") + '">' + e.pct + "%</b></td><td class=\"num-cell\">" + e.correct + "/" + e.total + '</td><td class="dim">' + U.clock(e.seconds || 0) + "</td><td>" + (e.byDomain ? Object.keys(e.byDomain).map((d) => '<span class="tiny dim">' + Data.domain(d).short + " " + Math.round((e.byDomain[d].correct / e.byDomain[d].total) * 100) + "%</span>").join(" · ") : "—") + "</td></tr>";
      });
      h += "</tbody></table></div></div>";
    }

    h += '<div class="grid g2"><div class="card"><h3>Before you start</h3><ul class="sm muted"><li>This is a <b>practice</b> simulation. PMI does not publish a passing score; aim for 75%+ on full mocks.</li><li>Plan <b>two full mocks</b>: one around the midpoint and one in your final two weeks. Each draws a different form.</li><li>Ten questions are ungraded pretest items, mixed in randomly, exactly like the real exam.</li><li>The timer pauses during the two 10-minute breaks in this trainer.</li><li>Answers and rationales are revealed only after you submit.</li><li>Closing the browser mid-exam ends the attempt; progress is not saved.</li></ul></div>';
    h += '<div class="card"><h3>Scoring & readiness</h3><p class="sm muted">Your result is scored on 170 items and broken down by domain and task. A completed full mock is the strongest input into your readiness score. Every answer also updates your task accuracy and missed-question bank.</p><div class="row"><span class="chip">33% People</span><span class="chip">41% Process</span><span class="chip">26% Business</span></div></div></div>';
    return h;
  };

  /* ============================= HISTORY ============================= */
  Views.history = function () {
    const all = (Store.state.sessions || []).slice();
    const range = App.historyRange || "all";
    const dom = App.historyDomain || "";
    const cutoff = range === "all" ? 0 : Date.now() - Number(range) * 86400000;
    const list = all.filter((x) => {
      const t = x.at ? new Date(x.at).getTime() : 0;
      if (cutoff && t < cutoff) return false;
      if (dom) {
        const cfg = x.config || {};
        const hitDomain = cfg.domain === dom || (x.results || []).some((r) => r.domain === dom);
        if (!hitDomain) return false;
      }
      return true;
    });

    let h = pageHead("History", "Practice history", "Every finished practice run is saved here with its score, timing and missed questions, so you can review and repair.",
      '<a class="btn ghost" href="#/practice">Start practice</a>');

    const totalQ = all.reduce((s, x) => s + (x.total || 0), 0);
    const totalCorrect = all.reduce((s, x) => s + (x.correct || 0), 0);
    const avg = totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0;
    const best = all.length ? Math.max.apply(null, all.map((x) => x.pct || 0)) : null;
    const minutes = Math.round(all.reduce((s, x) => s + (x.seconds || 0), 0) / 60);

    h += '<div class="grid g4 mb-3">';
    h += '<div class="card"><div class="stat"><span class="n">' + all.length + '</span><span class="l">Practice sessions</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + totalQ + '</span><span class="l">Questions answered</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + avg + '%</span><span class="l">Average score</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + (best == null ? "—" : best + "%") + '</span><span class="l">Best session</span></div><div class="help mt-1">' + minutes + " min practised</div></div>";
    h += "</div>";

    h += '<div class="row mb-2">';
    [["all", "All time"], ["7", "Last 7 days"], ["30", "Last 30 days"]].forEach((r) => {
      h += '<button class="chip click ' + (range === r[0] ? "active" : "") + '" data-action="history-range" data-v="' + r[0] + '">' + r[1] + "</button>";
    });
    h += '<span style="width:10px"></span>';
    [["", "All domains"], ["people", "People"], ["process", "Process"], ["business", "Business"]].forEach((d) => {
      h += '<button class="chip click ' + (dom === d[0] ? "active" : "") + '" data-action="history-domain" data-v="' + d[0] + '">' + d[1] + "</button>";
    });
    h += "</div>";

    if (!all.length) {
      h += emptyBox("◷", "No practice sessions yet", "Finish a practice set and it will show up here with its score, timing and missed questions.",
        '<a class="btn primary mt-2" href="#/practice">Start your first set</a>');
      return h;
    }

    if (!list.length) {
      h += emptyBox("⌕", "Nothing in this range", "Try a wider date range or a different domain.");
      return h;
    }

    h += '<div class="card"><div class="card-head"><h3>' + list.length + " session" + (list.length === 1 ? "" : "s") + '</h3><span class="tiny dim">Saved locally' + (Store.remote.enabled ? " and to disk" : "") + "</span></div>";
    h += '<div class="table-wrap"><table class="tbl"><thead><tr><th>When</th><th>Scope</th><th>Questions</th><th>Score</th><th>Time</th><th></th></tr></thead><tbody>';
    list.forEach((x) => {
      const pct = x.pct || 0;
      const color = pct >= 70 ? "var(--ok)" : pct >= 50 ? "var(--warn)" : "var(--danger)";
      const missed = (x.missedIds && x.missedIds.length) || (x.results ? x.results.filter((r) => !r.ok).length : 0);
      const scope = x.scopeLabel || x.scope || "practice";
      h += "<tr><td>" + when(x.at) + "</td><td>" + U.esc(scope) + "</td><td class=\"num-cell\">" + (x.total || 0) + (x.answered != null && x.answered < x.total ? ' <span class="tiny dim">(' + x.answered + " answered)</span>" : "") + "</td><td><b style=\"color:" + color + '">' + pct + "%</b></td><td class=\"dim\">" + U.clock(x.seconds || 0) + "</td><td class=\"right\">";
      if (missed && x.missedIds && x.missedIds.length) h += '<button class="btn sm ghost" data-action="history-retry" data-ids="' + U.esc(x.missedIds.join(",")) + '">Retry ' + missed + " missed</button>";
      else if (missed) h += '<span class="tiny dim">' + missed + " missed</span>";
      else h += '<span class="tiny dim">Clean</span>';
      h += "</td></tr>";
    });
    h += "</tbody></table></div></div>";

    if ((Store.state.exams || []).length) {
      h += '<div class="card mt-3"><div class="card-head"><h3>Mock exams</h3><a class="sm" href="#/exams">Open mocks</a></div>';
      h += '<div class="table-wrap"><table class="tbl"><thead><tr><th>When</th><th>Type</th><th>Score</th><th>Correct</th><th>Time</th></tr></thead><tbody>';
      Store.state.exams.forEach((e) => {
        h += "<tr><td>" + when(e.at) + "</td><td>" + U.esc(e.label || e.kind) + "</td><td><b>" + (e.pct || 0) + '%</b></td><td class="num-cell">' + (e.correct || 0) + "/" + (e.total || 0) + '</td><td class="dim">' + U.clock(e.seconds || 0) + "</td></tr>";
      });
      h += "</tbody></table></div></div>";
    }

    return h;
  };

  /* ============================= PROGRESS ============================= */
  Views.progress = function () {
    const s = Store.stats();
    let h = pageHead("Analytics", "Progress", "A practice-based view of where you are strong, where the exam will hurt you, and what to do next. None of this is an official PMI score.");
    h += '<div class="grid g4 mb-3">';
    [["Readiness", s.readiness + "%", s.label], ["Questions", String(s.attempts), Math.round(s.accuracy * 100) + "% accuracy"], ["Mock best", s.mockBest ? s.mockBest.pct + "%" : "—", s.mockBest ? s.mockBest.label : "No full mock yet"], ["Streak", s.streak + "d", "Consecutive study days"]].forEach((x) => {
      h += '<div class="card"><div class="stat"><span class="n">' + x[1] + '</span><span class="l">' + x[0] + "</span></div><div class=\"help mt-1\">" + U.esc(x[2]) + "</div></div>";
    });
    h += "</div>";

    h += '<div class="grid g2 mb-3"><div class="card"><div class="card-head"><h3>Readiness breakdown</h3><span class="badge" data-domain="cross">Heuristic</span></div>';
    const comps = [
      ["Lesson coverage", s.coverage * 100, 20],
      ["Question accuracy", s.accuracyScore * 100, 40],
      ["Full mock score", s.mockPct * 100, 25],
      ["Flashcard maturity", s.cardMaturity * 100, 15]
    ];
    comps.forEach((c) => {
      const contribution = Math.round((c[1] * c[2]) / 100);
      h += '<div class="mb-2"><div class="row between tiny"><span class="muted">' + c[0] + ' <span class="dim">· ' + c[2] + '% weight</span></span><b>' + Math.round(c[1]) + "% <span class=\"dim\">(" + contribution + " pts)</span></b></div><div class=\"progress thin mt-1\"><div class=\"bar\" style=\"width:" + U.clamp(c[1], 0, 100) + '%"></div></div></div>';
    });
    h += '<div class="divider"></div><div class="row between"><span class="muted sm">Total</span><b style="font-size:24px">' + s.readiness + "%</b></div>";
    h += '<p class="help mt-1">Weights: lessons 20%, practice accuracy 40%, best full mock 25%, mature cards 15%. Accuracy is confidence-weighted, so a handful of answers will not inflate readiness. A full mock carries real weight because stamina and triage matter.</p></div>';
    h += '<div class="card chart-wrap"><div style="width:100%"><div class="card-head"><h3>Domain mastery</h3></div>' + Charts.radar(["People", "Process", "Business"], [s.domains.people.mastery, s.domains.process.mastery, s.domains.business.mastery], { size: 300 }) + "</div></div></div>";

    h += '<div class="grid g3 mb-3">';
    ["people", "process", "business"].forEach((id) => {
      const ds = s.domains[id], d = Data.domain(id);
      h += '<div class="card"><div class="row between"><div>' + badge(id) + "</div><b>" + ds.mastery + "%</b></div>";
      h += '<div class="progress-row mt-2"><div class="progress thin"><div class="bar ' + id + '" style="width:' + ds.mastery + '%"></div></div></div>';
      h += '<div class="table-wrap mt-2" style="border:0"><table class="tbl" style="min-width:0"><tbody>';
      h += '<tr><td class="muted">Accuracy</td><td class="right num-cell">' + (ds.attempts ? Math.round(ds.accuracy * 100) + "% (" + ds.correct + "/" + ds.attempts + ")" : "—") + "</td></tr>";
      h += '<tr><td class="muted">Lessons</td><td class="right num-cell">' + ds.lessonsDone + "/" + ds.lessonsTotal + "</td></tr>";
      h += '<tr><td class="muted">Mature cards</td><td class="right num-cell">' + ds.cardsMature + "/" + ds.cardsTotal + "</td></tr>";
      if (ds.examAcc != null) h += '<tr><td class="muted">Last full mock</td><td class="right num-cell">' + Math.round(ds.examAcc * 100) + "%</td></tr>";
      h += "</tbody></table></div></div>";
    });
    h += "</div>";

    h += '<div class="card mb-3"><div class="card-head"><h3>Activity</h3><span class="tiny dim">Last 16 weeks · ' + s.streak + " day streak</span></div>" + Charts.heat(Store.state.activity, 16) + "</div>";

    h += '<div class="card mb-3"><div class="card-head"><h3>All 26 tasks</h3><span class="tiny dim">Practice accuracy</span></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Task</th><th>Domain</th><th>Attempts</th><th>Accuracy</th><th></th></tr></thead><tbody>';
    s.tasks.forEach((t) => {
      const acc = t.attempts ? Math.round(t.accuracy * 100) : null;
      h += "<tr><td><b>" + U.esc(t.id) + "</b> · " + U.esc(t.title) + "</td><td>" + badge(t.domain, Data.domain(t.domain).short) + '</td><td class="num-cell">' + t.attempts + "</td><td>" + (acc == null ? '<span class="dim">—</span>' : '<b style="color:' + (acc >= 70 ? "var(--ok)" : acc >= 50 ? "var(--warn)" : "var(--danger)") + '">' + acc + "%</b>") + '</td><td><button class="btn sm ghost" data-action="task-quiz" data-task="' + t.id + '">Practice</button></td></tr>';
    });
    h += "</tbody></table></div></div>";

    h += '<div class="grid g2">';
    h += '<div class="card"><div class="card-head"><h3>Weak areas</h3><a class="btn sm ghost" href="#/practice">Repair</a></div>';
    const weak = Store.weakTasks(6);
    if (!weak.length) h += '<p class="muted sm">Answer at least three questions in a task and your weakest areas will appear here.</p>';
    else {
      h += '<div class="stack" style="gap:11px">';
      weak.forEach((w) => {
        h += '<div><div class="row between tiny"><span>' + badge(w.domain, Data.domain(w.domain).short) + " " + U.esc(w.title) + '</span><b style="color:var(--danger)">' + Math.round(w.accuracy * 100) + "%</b></div><div class=\"progress thin mt-1\"><div class=\"bar\" style=\"width:" + Math.round(w.accuracy * 100) + '%;background:var(--danger)"></div></div></div>';
      });
      h += "</div>";
    }
    h += "</div>";
    h += '<div class="card"><div class="card-head"><h3>Mock trend</h3></div>';
    const exams = Store.state.exams.slice(0, 10).reverse();
    if (!exams.length) h += '<p class="muted sm">No mock exams yet. Start with a half mock, then a full one when you can protect four hours.</p><a class="btn sm primary" href="#/exams">Take a mock</a>';
    else {
      h += Charts.spark(exams.map((e) => e.pct), 300, 70);
      h += '<div class="row between tiny dim mt-1"><span>' + when(exams[0].at) + "</span><span>" + when(exams[exams.length - 1].at) + "</span></div>";
      h += '<div class="row mt-2"><span class="chip">Latest ' + exams[exams.length - 1].pct + "%</span><span class=\"chip\">Best " + Math.max.apply(null, exams.map((e) => e.pct)) + "%</span></div>";
    }
    h += "</div></div>";
    return h;
  };

  /* ============================= PLANNER ============================= */
  Views.planner = function () {
    const p = Store.state.profile;
    const plan = Planner.generate();
    const wk = plan.weeks[plan.current];
    let h = pageHead("Schedule", "Study planner", "Set a target date and weekly capacity. The planner sequences the curriculum, practice, cards and mocks around your life.");
    h += '<form data-form="planner" class="card mb-3"><div class="form-grid">';
    h += '<label class="field">Exam date<input type="date" name="examDate" value="' + U.esc(p.examDate || "") + '"><span class="help">Leave blank for a flexible 10-week plan.</span></label>';
    h += '<label class="field">Hours per week<input type="number" name="hoursPerWeek" min="2" max="40" step="1" value="' + (p.hoursPerWeek || 7) + '"><span class="help">Be realistic. Consistency beats heroics.</span></label>';
    h += '<label class="field">New cards per day<input type="number" name="dailyNewCards" min="0" max="60" step="1" value="' + (p.dailyNewCards || 15) + '"><span class="help">Lower this if reviews pile up.</span></label>';
    h += '<div class="field"><span>&nbsp;</span><button class="btn primary" type="submit">Save and rebuild plan</button></div>';
    h += "</div></form>";

    h += '<div class="grid g4 mb-3">';
    h += '<div class="card"><div class="stat"><span class="n">' + plan.weeksCount + '</span><span class="l">Weeks</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + plan.hours + 'h</span><span class="l">Per week</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + (plan.examMode ? U.fmtShort(plan.examDate) : "Flexible") + '</span><span class="l">Target</span></div></div>';
    h += '<div class="card"><div class="stat"><span class="n">' + (Data.lessons.length ? Math.round((plan.hours * plan.weeksCount) / Data.lessons.length * 10) / 10 : 0) + 'h</span><span class="l">Per module (budget)</span></div></div>';
    h += "</div>";

    if (plan.examMode) {
      const days = U.daysBetween(U.today(), plan.examDate);
      h += '<div class="callout ' + (days < 21 ? "warn" : "exam") + '"><div class="ct">' + (days < 21 ? "Compressed timeline" : "Target set") + "</div><p>" + (days < 21 ? "You have " + days + " days. Prioritize Process and People, do one full mock this week, and use the final days for repair—not new material." : "You have " + days + " days. The planner front-loads Process and People, brings Business Environment in alongside, and protects the final two weeks for mocks and weak-area repair.") + "</p></div>";
    }

    h += '<div class="stack">';
    plan.weeks.forEach((w, i) => {
      const prog = Planner.weekProgress(w);
      const isNow = i === plan.current;
      h += '<div class="card" style="' + (isNow ? "border-color:color-mix(in srgb,var(--accent) 55%,var(--line));box-shadow:var(--glow)" : "") + '">';
      h += '<div class="row between mb-1"><div class="row"><span class="badge" data-domain="' + (w.final ? "business" : "process") + '">Week ' + w.n + "</span>" + (isNow ? '<span class="chip" style="color:var(--accent)">This week</span>' : "") + '<span class="tiny dim">' + U.fmtShort(w.start) + "–" + U.fmtShort(w.end) + "</span></div>";
      h += '<span class="tiny dim">' + w.hours + "h budget · " + prog.lessonsDone + "/" + prog.lessonsTotal + " modules done</span></div>";
      h += '<h3 style="margin:2px 0 10px">' + U.esc(w.focus) + "</h3>";
      if (w.lessons.length) {
        h += '<div class="grid g2" style="gap:8px">';
        w.lessons.forEach((id) => {
          const l = Data.lesson(id);
          if (!l) return;
          const done = Store.lesson(id).read;
          h += '<a href="#/lesson/' + id + '" class="row" style="color:var(--text);gap:9px;padding:7px 9px;border:1px solid var(--line-soft);border-radius:9px"><span class="dot ' + (done ? "ok" : l.domain) + '"></span><span class="sm" style="flex:1">' + U.esc(l.title) + '</span><span class="tiny dim">' + U.minutes(l.minutes) + "</span></a>";
        });
        h += "</div>";
      } else {
        h += '<p class="muted sm">No new modules scheduled. Review weak tasks, re-read your notes, and protect energy for the mock.</p>';
      }
      if (w.review && w.review.length) {
        h += '<div class="row mt-2"><span class="tiny dim">Repair:</span>' + w.review.map((r) => '<button class="chip click" data-action="task-quiz" data-task="' + r.id + '">' + U.esc(r.id + " " + r.title) + "</button>").join("") + "</div>";
      }
      h += '<div class="row mt-2"><span class="chip">' + w.practice + " practice questions</span><span class=\"chip\">" + w.cards + " card reviews</span>" + (w.mock ? '<span class="chip" style="color:var(--warn)">' + (w.mock === "full" ? "Full mock exam" : "Half mock exam") + "</span>" : "") + "</div>";
      h += "</div>";
    });
    h += "</div>";
    h += '<p class="help mt-2">The plan adapts to the date and hours you enter. It does not reschedule automatically when you fall behind—use the dashboard and weak-area list to reprioritize.</p>';
    return h;
  };

  /* ============================= REFERENCE ============================= */
  Views.reference = function (tab) {
    tab = tab || "glossary";
    if (!TABS.some((t) => t[0] === tab)) tab = "glossary";
    let h = pageHead("Reference", "Study reference", "The facts, formulas and frameworks you will reach for repeatedly. Searchable, printable, and built for the 2026 exam.");
    h += '<div class="tabs">' + TABS.map((t) => '<a href="#/reference/' + t[0] + '" class="' + (t[0] === tab ? "active" : "") + '">' + t[1] + "</a>").join("") + "</div>";
    if (tab === "glossary") {
      h += '<div class="row mb-2"><input type="search" id="glossSearch" placeholder="Search ' + (window.PMP_GLOSSARY || []).length + ' terms…" value="' + U.esc(App.glossQuery) + '" style="max-width:340px"><span class="tiny dim">' + (window.PMP_GLOSSARY || []).length + " terms</span></div>";
      h += '<div id="glossList">' + Views.glossList() + "</div>";
    } else if (tab === "formulas") {
      h += '<div class="grid g2 mb-3">' + (window.PMP_FORMULAS || []).map((f) => '<div class="formula-card"><h3>' + U.esc(f.name) + '</h3><div class="eq">' + U.esc(f.eq) + '</div><div class="desc">' + U.esc(f.desc) + (f.example ? '<br><b>Example:</b> ' + U.esc(f.example) : "") + "</div></div>").join("") + "</div>";
      h += '<div class="grid g2">';
      h += '<div class="card"><h3>Earned value calculator</h3><p class="sm muted">Enter PV, EV, AC and BAC. Leave EAC blank to use the CPI forecast.</p><form data-form="evm"><div class="form-grid"><label class="field">PV<input type="number" step="any" name="pv" value="100000"></label><label class="field">EV<input type="number" step="any" name="ev" value="90000"></label><label class="field">AC<input type="number" step="any" name="ac" value="95000"></label><label class="field">BAC<input type="number" step="any" name="bac" value="200000"></label><label class="field">EAC (optional)<input type="number" step="any" name="eac"></label></div><button class="btn primary sm mt-2">Calculate</button></form><div id="evmOut" class="mt-2"></div></div>';
      h += '<div class="card"><h3>Quick calculators</h3><form data-form="pert"><div class="form-grid"><label class="field">Optimistic<input type="number" step="any" name="o" value="4"></label><label class="field">Most likely<input type="number" step="any" name="m" value="6"></label><label class="field">Pessimistic<input type="number" step="any" name="p" value="14"></label></div><button class="btn sm mt-2">PERT estimate</button></form><div id="pertOut" class="mt-1"></div><div class="divider"></div><form data-form="channels"><div class="form-grid"><label class="field">Stakeholders<input type="number" step="1" name="n" value="8"></label></div><button class="btn sm mt-2">Communication channels</button></form><div id="chanOut" class="mt-1"></div><div class="divider"></div><form data-form="emv"><div class="form-grid"><label class="field">Probability %<input type="number" step="any" name="p" value="30"></label><label class="field">Impact ($)<input type="number" step="any" name="i" value="-50000"></label></div><button class="btn sm mt-2">Expected monetary value</button></form><div id="emvOut" class="mt-1"></div></div>';
      h += "</div>";
    } else if (tab === "eco") {
      h += '<div class="callout exam"><div class="ct">July 2026 ECO</div><p>People 33% · Process 41% · Business Environment 26%. The 26 tasks below are the official blueprint. Enablers are illustrative, not exhaustive.</p></div>';
      ["people", "process", "business"].forEach((dom) => {
        const d = Data.domain(dom);
        h += '<div class="mb-3"><div class="row mb-2">' + badge(dom) + '<h2 style="margin:0;font-size:20px">' + d.name + '</h2><span class="tiny dim">' + d.weight + "% of exam · " + Data.tasksFor(dom).length + " tasks</span></div>";
        Data.tasksFor(dom).forEach((t) => {
          const l = Data.lessonForTask(t.id);
          h += '<div class="card mb-2"><div class="row between"><div class="row"><span class="badge" data-domain="' + dom + '">' + t.id + '</span><b>' + U.esc(t.title) + "</b></div>" + (l ? '<a class="btn sm ghost" href="#/lesson/' + l.id + '">Lesson</a>' : "") + "</div><ul class=\"sm muted\" style=\"margin:10px 0 0\">" + t.enablers.map((e) => "<li>" + U.esc(e) + "</li>").join("") + "</ul></div>";
        });
        h += "</div>";
      });
    } else if (tab === "processes") {
      h += '<div class="callout exam"><div class="ct">PMBOK 8th edition</div><p>40 non-prescriptive processes across 7 performance domains and 5 focus areas. Do not memorize the matrix; learn the plan–do–monitor pattern and when to tailor it. Names below are a study map.</p></div>';
      Data.meta.performanceDomains.forEach((pd) => {
        const rows = Data.meta.processMap.filter((p) => p.domain === pd.name);
        h += '<div class="card mb-2"><div class="row between"><h3 style="margin:0">' + U.esc(pd.name) + '</h3><span class="tiny dim">' + rows.length + " processes</span></div><p class=\"help\">" + U.esc(pd.desc) + "</p>";
        h += '<div class="table-wrap"><table class="tbl"><thead><tr><th>Process</th><th>Focus area</th></tr></thead><tbody>' + rows.map((r) => "<tr><td>" + U.esc(r.name) + '</td><td><span class="chip">' + U.esc(r.focus) + "</span></td></tr>").join("") + "</tbody></table></div></div>";
      });
    } else if (tab === "principles") {
      h += '<div class="grid g2 mb-3"><div class="card"><h3>6 principles</h3><div class="stack" style="gap:10px">' + Data.meta.principles.map((p, i) => '<div class="row" style="align-items:flex-start;gap:10px"><span class="badge" data-domain="cross">' + (i + 1) + "</span><div><b>" + U.esc(p.name) + '</b><div class="help">' + U.esc(p.desc) + "</div></div></div>").join("") + "</div></div>";
      h += '<div class="card"><h3>7 performance domains</h3><div class="stack" style="gap:10px">' + Data.meta.performanceDomains.map((p) => '<div><b class="sm">' + U.esc(p.name) + '</b><div class="help">' + U.esc(p.desc) + "</div></div>").join("") + "</div></div></div>";
      h += '<div class="card"><h3>5 focus areas</h3><div class="row">' + Data.meta.focusAreas.map((f) => '<span class="chip">' + U.esc(f) + "</span>").join("") + "</div><p class=\"help mt-2\">In predictive delivery the focus areas tend to flow in sequence. In adaptive delivery, initiating and closing happen at the project level while planning, executing and monitoring repeat each iteration.</p></div>";
    } else if (tab === "agile") {
      h += '<div class="grid g2">';
      h += '<div class="card"><h3>Scrum</h3><table class="tbl"><tbody><tr><td><b>Roles</b></td><td>Product Owner, Scrum Master, Developers</td></tr><tr><td><b>Events</b></td><td>Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective</td></tr><tr><td><b>Artifacts</b></td><td>Product Backlog, Sprint Backlog, Increment</td></tr><tr><td><b>Commitments</b></td><td>Product Goal, Sprint Goal, Definition of Done</td></tr></tbody></table></div>';
      h += '<div class="card"><h3>Kanban</h3><table class="tbl"><tbody><tr><td><b>Core</b></td><td>Visualize flow, limit WIP, manage flow, make policies explicit</td></tr><tr><td><b>Metrics</b></td><td>Cycle time, lead time, throughput, WIP, cumulative flow</td></tr><tr><td><b>Classes of service</b></td><td>Standard, fixed date, expedite, intangible</td></tr></tbody></table></div>';
      h += '<div class="card"><h3>Agile planning</h3><ul class="sm muted"><li>Product vision → roadmap → release plan → iteration plan</li><li>Stories use INVEST and acceptance criteria; the Definition of Ready gates entry</li><li>Estimate in relative units (story points), forecast with velocity ranges</li><li>Burndown tracks remaining work; burnup tracks completed scope</li><li>Retrospectives feed an improvement backlog</li></ul></div>';
      h += '<div class="card"><h3>Hybrid reality</h3><ul class="sm muted"><li>Predictive governance with agile delivery is common</li><li>Fixed budgets and fixed scope fight agile; fix time and cost, flex scope</li><li>Stage gates can coexist with iterations</li><li>Distributed teams need explicit working agreements and information radiators</li></ul></div>';
      h += "</div>";
    } else if (tab === "exam") {
      h += '<div class="grid g2 mb-3">';
      h += '<div class="card"><h3>The exam</h3><table class="tbl"><tbody><tr><td>Questions</td><td><b>180</b> (170 scored + 10 pretest)</td></tr><tr><td>Time</td><td><b>240 minutes</b></td></tr><tr><td>Breaks</td><td>Two 10-minute breaks (after the case-study section and mid-way)</td></tr><tr><td>Weights</td><td>People 33% · Process 41% · Business 26%</td></tr><tr><td>Approaches</td><td>~40% predictive · ~60% agile/hybrid</td></tr><tr><td>Formats</td><td>Single/multi-response, case sets, graphic, matching, pull-down, point-and-click</td></tr><tr><td>Pass mark</td><td>Not published; criterion-referenced</td></tr></tbody></table></div>';
      h += '<div class="card"><h3>Eligibility</h3><ul class="sm muted"><li>Four-year degree: 36 months leading projects in the last 10 years</li><li>Associate/vocational: 48 months</li><li>High school/GED: 60 months</li><li>GAC bachelor’s: 24 months</li><li>Plus <b>35 hours</b> of project management training (or an active CAPM)</li></ul><p class="help">Always confirm current requirements on pmi.org before applying.</p></div>';
      h += "</div>";
      h += '<div class="callout warn"><div class="ct">This app is not the 35-hour course</div><p>PMP Trainer is an independent study tool. It does not issue a certificate and does not satisfy PMI’s 35 contact-hour training requirement. You need training from an eligible provider (PMI ATP, GAC program, accredited institution, employer program, or a self-paced course with an end-of-course assessment). The app teaches the same body of knowledge; it is not accredited training.</p></div>';
      h += '<div class="card mt-2"><h3>Application and exam-day path</h3><ol class="sm muted"><li>Confirm eligibility and document each project’s months, role and deliverables.</li><li>Complete 35 training hours and keep the certificate.</li><li>Submit the application; if audited, provide verification.</li><li>Pay the exam fee and schedule at Pearson VUE (test center or online proctored).</li><li>Run the system test if testing online; prepare ID and a private space.</li><li>Take the tutorial, manage the two breaks, and use the review screen.</li><li>You may retake up to three times within a one-year eligibility period.</li><li>After passing: 60 PDUs every three years to maintain the credential.</li></ol></div>';
      h += '<div class="card mt-2"><h3>How to answer scenarios</h3><ul class="sm muted"><li>Answer what the question asks: <b>first</b>, <b>next</b>, <b>best</b>. Do not jump to a later step.</li><li>Assess before you act; follow the process; collaborate before escalating.</li><li>Prefer root-cause analysis, prevention, and value over output.</li><li>Eliminate absolutes (“always”, “never”), blame, and unilateral action.</li><li>In agile scenarios, protect the team, the backlog, and the feedback loop.</li><li>When two answers are plausible, choose the one that keeps the project moving with the least irreversible risk.</li></ul></div>';
    }
    return h;
  };

  Views.glossList = function () {
    const q = (App.glossQuery || "").toLowerCase().trim();
    let list = (window.PMP_GLOSSARY || []).slice().sort((a, b) => a.term.localeCompare(b.term));
    if (q) list = list.filter((g) => (g.term + " " + g.def + " " + (g.tags || []).join(" ")).toLowerCase().indexOf(q) !== -1);
    if (!list.length) return emptyBox("⌕", "No terms match", "Try a broader search.");
    let h = '<div class="card"><div class="gloss">';
    list.forEach((g) => { h += '<div class="gloss-item"><b>' + U.esc(g.term) + "</b><p>" + U.esc(g.def) + "</p></div>"; });
    h += "</div></div>";
    return h;
  };

  /* ============================= SETTINGS ============================= */
  Views.settings = function () {
    const p = Store.state.profile;
    const issues = Data.validate();
    const counts = Data.domainCounts();
    let h = pageHead("Setup", "Settings", "Your profile, appearance, backups and the health of the built-in content.");
    h += '<div class="grid g2">';
    h += '<form data-form="settings" class="card"><h3>Profile</h3><div class="stack">';
    h += '<label class="field">Name (optional)<input type="text" name="name" value="' + U.esc(p.name || "") + '" placeholder="What should the dashboard call you?"></label>';
    h += '<label class="field">Exam date<input type="date" name="examDate" value="' + U.esc(p.examDate || "") + '"></label>';
    h += '<label class="field">Hours per week<input type="number" name="hoursPerWeek" min="2" max="40" value="' + (p.hoursPerWeek || 7) + '"></label>';
    h += '<label class="field">New flashcards per day<input type="number" name="dailyNewCards" min="0" max="60" value="' + (p.dailyNewCards || 15) + '"></label>';
    h += '<label class="field">Theme<select name="theme"><option value="dark"' + (p.theme === "dark" ? " selected" : "") + '>Dark</option><option value="light"' + (p.theme === "light" ? " selected" : "") + '>Light</option></select></label>';
    h += '<button class="btn primary" type="submit">Save settings</button></div></form>';
    h += '<div class="card"><h3>Backup &amp; restore</h3><p class="sm muted">Progress is saved in this browser and, when you use the launcher, mirrored to a JSON file on this PC. Export a backup before changing machines, or to keep a second copy.</p>';
    h += '<div class="row"><button class="btn" data-action="export">' + U.icon("download", 16) + ' Export backup</button><button class="btn ghost" data-action="import">' + U.icon("upload", 16) + ' Import backup</button><input type="file" id="importFile" accept=".json,application/json" class="hide"></div>';
    h += '<div class="divider"></div><h3 style="color:var(--danger)">Reset everything</h3><p class="help">Deletes all lessons, answers, cards and mock results on this device. Export first.</p><button class="btn danger" data-action="reset">Reset progress</button></div>';
    h += "</div>";

    const remote = Store.remote;
    h += '<div class="card mt-3"><div class="card-head"><h3>Local save &amp; updates</h3>' + (remote.enabled ? '<span class="chip">Connected</span>' : '<span class="chip">Launcher not running</span>') + "</div>";
    h += '<p class="sm muted">' + (remote.enabled
      ? "Progress saves in this browser and is mirrored to a JSON file on this PC. The Update button pulls new versions from GitHub."
      : "You opened the app without the launcher, so progress is stored in this browser only. Start <b>Start PMP Trainer</b> to enable the disk backup and the Update button.") + "</p>";
    h += '<div class="table-wrap mb-2"><table class="tbl"><tbody>';
    h += "<tr><td>Save location</td><td>" + (remote.enabled ? "Browser + disk backup" : "Browser storage only") + "</td></tr>";
    if (remote.enabled) {
      h += "<tr><td>Version</td><td>" + U.esc(Data.meta.version) + " · " + U.esc(remote.commit || "commit unknown") + "</td></tr>";
      h += "<tr><td>Last disk save</td><td>" + (remote.savedAt ? when(remote.savedAt) : "No backup written yet") + "</td></tr>";
    }
    h += "</tbody></table></div>";
    h += '<div class="row">';
    h += '<button class="btn primary" data-action="check-update" id="settingsUpdateBtn">' + U.icon("refresh", 16) + ' Check for updates</button>';
    h += '<button class="btn ghost" data-action="save-disk"' + (remote.enabled ? "" : " disabled") + ">Save to disk now</button>";
    h += '<button class="btn ghost" data-action="restore-disk"' + (remote.enabled ? "" : " disabled") + ">Restore disk backup</button>";
    h += "</div></div>";

    h += '<div class="grid g2 mt-3"><div class="card"><h3>Content health</h3><div class="row mb-2"><span class="chip">' + Data.lessons.length + ' modules</span><span class="chip">' + Data.questions.length + ' questions</span><span class="chip">' + Data.flashcards.length + ' cards</span><span class="chip">' + (window.PMP_GLOSSARY || []).length + " glossary terms</span></div>";
    h += '<div class="table-wrap"><table class="tbl"><thead><tr><th>Domain</th><th>Modules</th><th>Questions</th><th>Cards</th></tr></thead><tbody>';
    ["people", "process", "business", "cross", "start"].forEach((id) => {
      const c = counts[id];
      if (!c) return;
      h += "<tr><td>" + badge(id, Data.domain(id).short) + "</td><td class=\"num-cell\">" + c.lessons + "</td><td class=\"num-cell\">" + c.questions + "</td><td class=\"num-cell\">" + c.cards + "</td></tr>";
    });
    h += "</tbody></table></div>";
    if (issues.length) {
      h += '<div class="callout warn mt-2"><div class="ct">Validation issues (' + issues.length + ")</div><ul class=\"sm\" style=\"max-height:160px;overflow:auto\">" + issues.slice(0, 20).map((i) => "<li>" + U.esc(i) + "</li>").join("") + "</ul></div>";
    } else {
      h += '<div class="callout tip mt-2"><div class="ct">All checks passed</div><p>Every module, question, task map and flashcard passed the startup validator.</p></div>';
    }
    h += "</div>";
    h += '<div class="card"><h3>About</h3><p class="sm muted"><b>PMP Trainer</b> is a local, offline study program built around the PMI <i>PMP Certification Exam Content Outline</i> (July 2026) and the PMBOK Guide 8th edition framework. It includes original practice questions and explanations.</p><p class=\"sm muted\">It is not affiliated with, endorsed by, or sponsored by the Project Management Institute. PMP and PMBOK are registered marks of PMI. Practice scores are study aids, not predictions of your official result.</p><div class=\"row\"><span class=\"chip\">Version ' + Data.meta.version + '</span><span class="chip">Content ' + Data.meta.build + "</span><span class=\"chip\">Offline</span></div></div></div>";
    return h;
  };

  window.Views = Views;
})();
