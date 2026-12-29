/* global window, document, location, Data, Store, Views, U, Quiz, Exam, SRS, Planner, QView */
(function () {
  "use strict";

  const NAV = [
    { label: "Study", items: [
      ["dashboard", "Dashboard", "grid"],
      ["learn", "Learn", "book"],
      ["practice", "Practice", "target"],
      ["flashcards", "Flashcards", "layers"],
      ["exams", "Mock exams", "clock"]
    ]},
    { label: "Track", items: [
      ["progress", "Progress", "chart"],
      ["history", "History", "clock"],
      ["planner", "Study planner", "calendar"]
    ]},
    { label: "Library", items: [
      ["reference", "Reference", "archive"],
      ["settings", "Settings", "settings"]
    ]}
  ];

  const App = {
    practiceCfg: { scope: "all", domain: "", task: "", approach: "any", difficulty: "", count: 10, adaptive: true },
    learnFilter: "all",
    learnQuery: "",
    glossQuery: "",
    historyRange: "all",
    historyDomain: "",
    fc: null,
    calcExpr: "",
    _confirm: null,
    _noteTimer: null,
    _updating: false,

    init: function () {
      Data.init();
      Store.load();
      this.applyTheme();
      this.renderNav();
      this.bind();
      this.render();
      this.refreshChrome();
      const issues = Data.validate();
      if (issues.length) console.warn("PMP Trainer content validation:", issues);
      console.log("PMP Trainer ready · " + Data.lessons.length + " modules · " + Data.questions.length + " questions · " + Data.flashcards.length + " cards");

      const hadLocal = Store.hasProgress();
      Store.initRemote().then((res) => {
        this.refreshServerStatus();
        if (res && res.restored && !hadLocal) {
          this.applyTheme();
          this.toast("Restored your saved progress from the disk backup.", "ok");
          this.render();
          this.refreshChrome();
        } else {
          const route = this.parse().name;
          if (route === "settings" || route === "history") this.render();
        }
      });
    },

    renderNav: function () {
      const nav = document.getElementById("nav");
      let h = "";
      NAV.forEach((section) => {
        h += '<div class="nav-label">' + section.label + "</div>";
        section.items.forEach((it) => {
          h += '<a href="#/' + it[0] + '" data-nav="' + it[0] + '">' + U.icon(it[2], 18) + "<span>" + it[1] + "</span></a>";
        });
      });
      nav.innerHTML = h;
    },

    parse: function () {
      let raw = (location.hash || "#/dashboard").replace(/^#\/?/, "");
      if (!raw) raw = "dashboard";
      const bits = raw.split("/");
      return { name: bits[0] || "dashboard", param: bits[1] || "", sub: bits[2] || "" };
    },

    render: function (opts) {
      opts = opts || {};
      const route = this.parse();
      let html = "";
      let crumb = "Dashboard";

      if (route.name === "lesson") {
        html = Views.lesson(route.param);
        const l = Data.lesson(route.param);
        crumb = l ? l.title : "Module";
      } else if (route.name === "reference") {
        html = Views.reference(route.param);
        crumb = "Reference · " + (route.param || "glossary");
      } else if (Views[route.name]) {
        html = Views[route.name]();
        const labels = {
          dashboard: "Dashboard", learn: "Learn", practice: Quiz.active ? "Practice session" : "Practice",
          flashcards: this.fc ? "Flashcards · review" : "Flashcards", exams: Exam.active ? "Mock exam" : "Mock exams",
          progress: "Progress", history: "History", planner: "Study planner", settings: "Settings"
        };
        crumb = labels[route.name] || route.name;
      } else {
        html = Views.dashboard();
      }

      document.getElementById("view").innerHTML = html || Views.dashboard();
      document.getElementById("crumb").textContent = crumb;

      const activeMap = { lesson: "learn" };
      const navKey = activeMap[route.name] || route.name;
      U.$$("#nav a").forEach((a) => {
        a.classList.toggle("active", a.getAttribute("data-nav") === navKey);
      });

      this.refreshChrome();
      if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: "auto" });
    },

    refreshChrome: function () {
      const s = Store.stats();
      const pill = document.getElementById("readinessPill");
      if (pill) {
        pill.textContent = "Readiness " + s.readiness + "%";
        pill.classList.toggle("ready", s.readiness >= 75);
        pill.classList.toggle("close", s.readiness >= 60 && s.readiness < 75);
      }
      const mini = document.getElementById("streakMini");
      if (mini) {
        mini.innerHTML = '<span style="color:var(--warn)">' + U.icon("flame", 17) + "</span><span><b>" + s.streak + "</b> day streak</span>";
      }
      this.refreshServerStatus();
    },

    refreshServerStatus: function () {
      const el = document.getElementById("serverStatus");
      if (!el) return;
      if (Store.remote.enabled) {
        el.innerHTML = '<span class="dot ok"></span><span>Local save on' + (Store.remote.commit ? " · " + U.esc(Store.remote.commit) : "") + "</span>";
        el.title = "Progress is saved in this browser and mirrored to a disk backup. Updates are available.";
        el.classList.add("on");
      } else {
        el.innerHTML = '<span class="dot"></span><span>Browser-only save</span>';
        el.title = "Start PMP Trainer with the launcher to enable the disk backup and updater.";
        el.classList.remove("on");
      }
    },

    applyTheme: function () {
      const t = Store.state.profile.theme === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", t);
      const btn = document.getElementById("themeBtn");
      if (btn) btn.textContent = t === "dark" ? "Switch to light mode" : "Switch to dark mode";
    },

    toggleTheme: function () {
      Store.state.profile.theme = Store.state.profile.theme === "light" ? "dark" : "light";
      Store.save();
      this.applyTheme();
    },

    bind: function () {
      document.addEventListener("click", (e) => this.onClick(e));
      document.addEventListener("change", (e) => this.onChange(e));
      document.addEventListener("input", (e) => this.onInput(e));
      document.addEventListener("submit", (e) => this.onSubmit(e));
      document.addEventListener("keydown", (e) => this.onKey(e));
      window.addEventListener("hashchange", () => {
        this.closeMenu();
        this.closeModal();
        this.render();
      });
      window.addEventListener("beforeunload", (e) => {
        if (Exam.active && !Exam.active.submitted) {
          e.preventDefault();
          e.returnValue = "A mock exam is in progress.";
        }
      });
    },

    onClick: function (e) {
      if (e.target.closest("#modalRoot a")) {
        this.closeModal();
        return;
      }
      const el = e.target.closest("[data-action]");
      if (!el) return;
      const action = el.getAttribute("data-action");
      if (el.tagName !== "A") e.preventDefault();
      if (action === "modal-backdrop") {
        if (e.target === el) this.closeModal();
        return;
      }
      if (action === "modal-close") { this.closeModal(); return; }
      if (action === "confirm-yes") {
        const fn = this._confirm;
        this.closeModal();
        if (fn) fn();
        return;
      }
      this.action(action, el, e);
    },

    action: function (action, el) {
      switch (action) {
        /* ---------- shell ---------- */
        case "toggle-theme": this.toggleTheme(); break;
        case "open-menu": document.body.classList.add("menu-open"); break;
        case "close-menu": this.closeMenu(); break;
        case "open-search": this.openSearch(); break;
        case "export": this.exportBackup(); break;
        case "import": { const f = document.getElementById("importFile"); if (f) f.click(); break; }
        case "reset": this.resetAll(); break;
        case "check-update": this.checkUpdate(); break;
        case "save-disk": this.saveDiskBackup(); break;
        case "restore-disk": this.restoreDiskBackup(); break;
        case "reload-app": location.reload(); break;
        case "history-range": this.historyRange = el.getAttribute("data-v"); this.render(); break;
        case "history-domain": this.historyDomain = el.getAttribute("data-v"); this.render(); break;
        case "history-retry": this.retryFromHistory(el.getAttribute("data-ids")); break;
        case "learn-filter":
          this.learnFilter = el.getAttribute("data-d");
          this.render();
          break;
        case "clear-learn-filter":
          this.learnFilter = "all"; this.learnQuery = "";
          this.render();
          break;

        /* ---------- lessons ---------- */
        case "lesson-complete": {
          const route = this.parse();
          const id = route.param;
          const cur = Store.lesson(id).read;
          Store.markLesson(id, !cur);
          this.toast(!cur ? "Module marked complete." : "Marked as not complete.", !cur ? "ok" : "");
          this.render();
          break;
        }
        case "lesson-bookmark": {
          const route = this.parse();
          const on = Store.toggleBookmark(route.param);
          this.toast(on ? "Bookmarked." : "Bookmark removed.");
          this.render();
          break;
        }
        case "qc-answer": this.quickCheck(el); break;

        /* ---------- practice ---------- */
        case "practice-scope":
          this.practiceCfg.scope = el.getAttribute("data-v");
          this.render();
          break;
        case "practice-start":
          this.startPractice();
          break;
        case "quick-quiz":
          this.startPractice({ scope: "all", domain: "", task: "", approach: "any", difficulty: "", count: 10, adaptive: true });
          break;
        case "task-quiz":
          this.startTaskQuiz(el.getAttribute("data-task"));
          break;
        case "pick":
          if (Quiz.active && this.parse().name === "practice") {
            Quiz.pick(Number(el.getAttribute("data-i")));
            this.render({ keepScroll: true });
          } else if (Exam.active && !Exam.active.submitted) {
            Exam.pick(Number(el.getAttribute("data-i")));
            this.render({ keepScroll: true });
          }
          break;
        case "quiz-submit":
          Quiz.submit();
          this.render();
          break;
        case "quiz-next":
          Quiz.next();
          this.render();
          break;
        case "quiz-skip": this.skipQuestion(); break;
        case "quiz-exit": this.exitQuiz(); break;
        case "quiz-new":
          Quiz.stop();
          this.render();
          break;
        case "quiz-retry-wrong":
          Quiz.retryWrong();
          this.render();
          break;

        /* ---------- flashcards ---------- */
        case "fc-start": this.startFlashcards(el.getAttribute("data-domain") || "", el.getAttribute("data-all") === "1"); break;
        case "due-cards": this.startFlashcards("", false); break;
        case "fc-flip":
          if (this.fc) { this.fc.flipped = !this.fc.flipped; this.render({ keepScroll: true }); }
          break;
        case "fc-grade": this.gradeCard(Number(el.getAttribute("data-g"))); break;
        case "fc-exit": this.fc = null; this.render(); break;
        case "fc-restart": this.startFlashcards("", false); break;

        /* ---------- exams ---------- */
        case "start-exam": this.startExam(el.getAttribute("data-kind")); break;
        case "exam-prev": Exam.prev(); break;
        case "exam-next": Exam.next(); break;
        case "exam-jump": Exam.goTo(Number(el.getAttribute("data-i"))); break;
        case "exam-flag": Exam.toggleFlag(); break;
        case "exam-resume": Exam.resume(); break;
        case "exam-submit": this.confirmSubmitExam(); break;
        case "exam-exit": this.exitExam(); break;
        case "exam-close": Exam.close(); break;
        case "exam-filter": Exam.reviewFilter = el.getAttribute("data-f"); this.render({ keepScroll: true }); break;
        case "exam-review-all": Exams.setFilterAll(); break;
        case "exam-calc": this.openCalculator(); break;
        case "calc-key": this.calcKey(el.getAttribute("data-k")); break;
        case "calc-clear": { const i = document.getElementById("calcExpr"); if (i) i.value = ""; const o = document.getElementById("calcOut"); if (o) o.textContent = ""; break; }
        case "calc-eq": this.calcEqual(); break;
        default: break;
      }
    },

    onChange: function (e) {
      const el = e.target;
      if (el.matches("[data-pcfg]")) {
        const key = el.getAttribute("data-pcfg");
        let val = el.value;
        if (key === "adaptive") val = el.value === "1";
        if (key === "count") val = Number(el.value);
        this.practiceCfg[key] = val;
        if (key === "domain") {
          if (this.practiceCfg.task) {
            const t = Data.task(this.practiceCfg.task);
            if (!t || t.domain !== val) this.practiceCfg.task = "";
          }
          this.render();
        } else if (key === "task") {
          this.render();
        }
      } else if (el.matches("[data-match]")) {
        const left = Number(el.getAttribute("data-match"));
        if (Quiz.active && this.parse().name === "practice") { Quiz.match(left, el.value); this.render({ keepScroll: true }); }
        else if (Exam.active && !Exam.active.submitted) { Exam.match(left, el.value); this.render({ keepScroll: true }); }
      } else if (el.id === "importFile") {
        this.importBackup(el.files && el.files[0]);
      }
    },

    onInput: function (e) {
      const el = e.target;
      if (el.id === "learnSearch") {
        this.learnQuery = el.value;
        const box = document.getElementById("learnList");
        if (box) box.innerHTML = Views.learnList();
      } else if (el.id === "glossSearch") {
        this.glossQuery = el.value;
        const box = document.getElementById("glossList");
        if (box) box.innerHTML = Views.glossList();
      } else if (el.id === "searchInput") {
        this.runSearch(el.value);
      } else if (el.matches("[data-note]")) {
        const id = el.getAttribute("data-note");
        const val = el.value;
        clearTimeout(this._noteTimer);
        this._noteTimer = setTimeout(() => { Store.setNote(id, val); Store.saveSoon(); }, 400);
      }
    },

    onSubmit: function (e) {
      const form = e.target;
      const type = form.getAttribute("data-form");
      if (!type) return;
      e.preventDefault();
      if (type === "practice-start") {
        this.startPractice();
      } else if (type === "planner") {
        const fd = new FormData(form);
        const examDate = String(fd.get("examDate") || "");
        if (examDate && U.parseDate(examDate) && U.daysBetween(U.today(), examDate) < 0) {
          this.toast("Pick a future exam date (or leave it blank).", "bad");
          return;
        }
        Store.state.profile.examDate = examDate;
        Store.state.profile.hoursPerWeek = U.clamp(Number(fd.get("hoursPerWeek")) || 7, 2, 40);
        Store.state.profile.dailyNewCards = U.clamp(Number(fd.get("dailyNewCards")) || 0, 0, 60);
        Store.save();
        this.toast("Plan rebuilt.");
        this.render();
      } else if (type === "settings") {
        const fd = new FormData(form);
        Store.state.profile.name = String(fd.get("name") || "").trim();
        Store.state.profile.examDate = String(fd.get("examDate") || "");
        Store.state.profile.hoursPerWeek = U.clamp(Number(fd.get("hoursPerWeek")) || 7, 2, 40);
        Store.state.profile.dailyNewCards = U.clamp(Number(fd.get("dailyNewCards")) || 0, 0, 60);
        Store.state.profile.theme = String(fd.get("theme") || "dark");
        Store.save();
        this.applyTheme();
        this.toast("Settings saved.");
        this.render();
      } else if (type === "evm") {
        this.calcEVM(form);
      } else if (type === "pert") {
        this.calcPERT(form);
      } else if (type === "channels") {
        this.calcChannels(form);
      } else if (type === "emv") {
        this.calcEMV(form);
      }
    },

    onKey: function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); this.openSearch(); return;
      }
      if (e.key === "Escape") { this.closeModal(); this.closeMenu(); return; }
      const tag = (e.target.tagName || "").toLowerCase();
      const typing = tag === "input" || tag === "textarea" || tag === "select";
      if (typing) return;
      const route = this.parse();

      if (route.name === "practice" && Quiz.active && !Quiz.active.done) {
        const q = Quiz.current();
        if (!q) return;
        const revealed = Quiz.active.revealed[q.id];
        if (e.key === "Enter") {
          e.preventDefault();
          if (revealed) { Quiz.next(); this.render(); }
          else { Quiz.submit(); this.render(); }
          return;
        }
        if (!revealed) {
          let idx = -1;
          if (/^[1-8]$/.test(e.key)) idx = Number(e.key) - 1;
          const letter = e.key.toUpperCase();
          if (/^[A-H]$/.test(letter)) idx = letter.charCodeAt(0) - 65;
          if (idx >= 0 && idx < (q.options || []).length) {
            e.preventDefault(); Quiz.pick(idx); this.render({ keepScroll: true });
          }
        }
      } else if (route.name === "exams" && Exam.active && !Exam.active.submitted && !Exam.active.onBreak) {
        if (e.key === "ArrowRight") { e.preventDefault(); Exam.next(); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); Exam.prev(); }
        else if (e.key.toLowerCase() === "f") { e.preventDefault(); Exam.toggleFlag(); }
        else {
          const q = Exam.current();
          let idx = -1;
          if (/^[1-8]$/.test(e.key)) idx = Number(e.key) - 1;
          const letter = e.key.toUpperCase();
          if (/^[A-H]$/.test(letter)) idx = letter.charCodeAt(0) - 65;
          if (idx >= 0 && q && idx < (q.options || []).length) {
            e.preventDefault(); Exam.pick(idx); this.render({ keepScroll: true });
          }
        }
      } else if (route.name === "flashcards" && this.fc) {
        const total = this.fc.queue.length;
        if (this.fc.i >= total) return;
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          if (!this.fc.flipped) { this.fc.flipped = true; this.render({ keepScroll: true }); }
        } else if (this.fc.flipped && /^[1-4]$/.test(e.key)) {
          e.preventDefault(); this.gradeCard(Number(e.key) - 1);
        }
      }
    },

    /* ---------- helpers ---------- */
    closeMenu: function () { document.body.classList.remove("menu-open"); },

    toast: function (msg, type) {
      const box = document.getElementById("toasts");
      const t = document.createElement("div");
      t.className = "toast " + (type || "");
      t.textContent = msg;
      box.appendChild(t);
      setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .3s"; setTimeout(() => t.remove(), 320); }, 3600);
    },

    modal: function (inner) {
      const root = document.getElementById("modalRoot");
      root.innerHTML = '<div class="modal-back" data-action="modal-backdrop"><div class="modal">' + inner + "</div></div>";
    },

    closeModal: function () {
      document.getElementById("modalRoot").innerHTML = "";
      this._confirm = null;
    },

    confirm: function (opts) {
      this._confirm = opts.onYes || null;
      this.modal(
        '<div class="modal-head"><h3>' + U.esc(opts.title || "Are you sure?") + '</h3><button class="icon-btn" data-action="modal-close">✕</button></div>' +
        '<div class="modal-body"><p class="muted">' + U.esc(opts.body || "") + "</p></div>" +
        '<div class="modal-foot"><button class="btn ghost" data-action="modal-close">Cancel</button><button class="btn ' + (opts.danger ? "danger" : "primary") + '" data-action="confirm-yes">' + U.esc(opts.yes || "Confirm") + "</button></div>"
      );
    },

    startPractice: function (override) {
      const cfg = Object.assign({}, this.practiceCfg, override || {});
      this.practiceCfg = Object.assign({}, cfg);
      const session = Quiz.start(cfg);
      if (!session) {
        this.toast("No questions match those filters yet.", "bad");
        return;
      }
      if (this.parse().name !== "practice") location.hash = "#/practice";
      else this.render();
    },

    startTaskQuiz: function (taskId) {
      const t = Data.task(taskId);
      if (!t) return;
      const qs = Data.questionsFor({ task: taskId });
      this.startPractice({ scope: "all", domain: t.domain, task: taskId, approach: "any", difficulty: "", count: Math.min(20, qs.length), adaptive: false });
    },

    skipQuestion: function () {
      const a = Quiz.active;
      if (!a || a.done) return;
      const q = a.questions[a.i];
      a.revealed[q.id] = { correct: false, skipped: true };
      if (a.i >= a.questions.length - 1) Quiz.finish();
      else a.i += 1;
      this.render();
    },

    exitQuiz: function () {
      const a = Quiz.active;
      if (!a) return;
      if (a.done) { Quiz.stop(); this.render(); return; }
      this.confirm({
        title: "Exit practice?",
        body: "This session will be discarded. Your answered questions still count in your stats.",
        yes: "Exit",
        danger: true,
        onYes: () => { Quiz.stop(); this.render(); }
      });
    },

    startFlashcards: function (domain, all) {
      const cards = Data.flashcards.filter((c) => !domain || c.domain === domain);
      let queue = [];
      if (all) queue = U.sample(cards, Math.min(10, cards.length));
      else queue = SRS.queue(domain, 40);
      if (!queue.length) {
        this.toast("No cards available in that deck yet.", "bad");
        return;
      }
      this.fc = { queue: queue, i: 0, flipped: false, again: 0, domain: domain, all: !!all };
      if (this.parse().name !== "flashcards") location.hash = "#/flashcards";
      else this.render();
    },

    gradeCard: function (g) {
      if (!this.fc) return;
      const c = this.fc.queue[this.fc.i];
      if (!c) return;
      SRS.grade(c.id, g);
      if (g === 0) this.fc.again += 1;
      this.fc.i += 1;
      this.fc.flipped = false;
      this.render();
    },

    startExam: function (kind) {
      if (Exam.active && !Exam.active.submitted) {
        this.toast("You already have a mock in progress.", "bad");
        location.hash = "#/exams";
        return;
      }
      if (Exam.active && Exam.active.submitted) Exam.stopTimer();
      const a = Exam.start(kind || "full");
      if (!a) { this.toast("Not enough questions to build that mock.", "bad"); return; }
      if (this.parse().name !== "exams") location.hash = "#/exams";
      else this.render();
    },

    confirmSubmitExam: function () {
      const a = Exam.active;
      if (!a || a.submitted) return;
      const unanswered = a.questions.length - Exam.answeredCount();
      this.confirm({
        title: "Submit the exam?",
        body: unanswered + " question" + (unanswered === 1 ? "" : "s") + " unanswered. Unanswered items are scored as incorrect. You cannot change answers after submitting.",
        yes: "Submit exam",
        danger: true,
        onYes: () => Exam.submit()
      });
    },

    exitExam: function () {
      this.confirm({
        title: "Exit the exam?",
        body: "This attempt will be discarded. The full mock is meant to be completed in one sitting.",
        yes: "Exit exam",
        danger: true,
        onYes: () => Exam.close()
      });
    },

    quickCheck: function (el) {
      const box = el.closest(".quickcheck");
      if (!box) return;
      const id = box.getAttribute("data-lesson");
      const l = Data.lesson(id);
      if (!l || !l.check) return;
      const chosen = Number(el.getAttribute("data-i"));
      const correct = Number(l.check.answer);
      U.$$(".qc-opt", box).forEach((b, i) => {
        b.disabled = true;
        if (i === correct) b.classList.add("good");
        if (i === chosen && chosen !== correct) b.classList.add("bad");
      });
      const why = document.getElementById("qcWhy");
      if (why) {
        why.style.display = "block";
        why.className = "feedback " + (chosen === correct ? "good" : "bad");
        why.innerHTML = '<div class="fb-title">' + (chosen === correct ? "✓ Correct" : "✕ Not quite") + '</div><div class="fb-body">' + U.esc(l.check.why || "") + "</div>";
      }
      if (chosen === correct && !Store.lesson(id).read) {
        Store.markLesson(id, true);
        this.refreshChrome();
        this.toast("Check correct — module marked complete.", "ok");
      }
    },

    exportBackup: function () {
      U.download("pmp-trainer-backup-" + U.today() + ".json", Store.exportJSON());
      this.toast("Backup downloaded.");
    },

    importBackup: function (file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Store.importJSON(String(reader.result));
          this.applyTheme();
          this.toast("Backup restored.");
          this.render();
        } catch (err) {
          this.toast(err.message || "Could not import that file.", "bad");
        }
      };
      reader.onerror = () => this.toast("Could not read that file.", "bad");
      reader.readAsText(file);
    },

    /* ---------- local server: updates + disk backup ---------- */
    checkUpdate: function () {
      if (this._updating) return;
      this._updating = true;
      const self = this;
      const buttons = [document.getElementById("updateBtn"), document.getElementById("settingsUpdateBtn")].filter(Boolean);
      const saved = buttons.map(function (b) { return { html: b.innerHTML, disabled: b.disabled }; });
      buttons.forEach(function (b) { b.disabled = true; b.innerHTML = "Checking…"; });
      const restore = function () {
        self._updating = false;
        buttons.forEach(function (b, i) { b.disabled = saved[i].disabled; b.innerHTML = saved[i].html; });
      };
      const ready = Store.remote.ready ? Promise.resolve() : Store.initRemote();
      ready
        .then(function () {
          if (!Store.remote.enabled) {
            self.toast("Updates need the local launcher. Open Start PMP Trainer, then try again.", "bad");
            return;
          }
          return fetch("api/update", { method: "POST", headers: { "X-PMP-Trainer": "1" } })
            .then(function (r) { return r.json().then(function (body) { return { ok: r.ok, body: body }; }).catch(function () { return { ok: r.ok, body: null }; }); })
            .then(function (result) {
              if (!result.ok || !result.body || result.body.ok === false) {
                self.toast((result.body && result.body.message) || "Update check failed.", "bad");
                return;
              }
              if (result.body.updated) {
                self.confirm({
                  title: "Update installed",
                  body: "PMP Trainer was updated to " + (result.body.to || result.body.commit || "the latest version") + ". Reload now to use the new version.",
                  yes: "Reload now",
                  onYes: function () { location.reload(); }
                });
              } else {
                self.toast(result.body.message || "You're up to date.", "ok");
              }
            })
            .catch(function () { self.toast("Could not reach the update service. Is the launcher running?", "bad"); });
        })
        .then(restore, restore);
    },

    saveDiskBackup: function () {
      const ready = Store.remote.ready ? Promise.resolve() : Store.initRemote();
      ready
        .then(function () { return Store.saveToDiskNow(); })
        .then((r) => {
          if (r.ok) {
            const at = r.savedAt ? new Date(r.savedAt).toLocaleTimeString() : "";
            this.toast("Saved to disk" + (at ? " at " + at : "") + ".", "ok");
          } else {
            this.toast(r.message || "Could not save to disk.", "bad");
          }
        });
    },

    restoreDiskBackup: function () {
      const ready = Store.remote.ready ? Promise.resolve() : Store.initRemote();
      ready.then(() => {
        if (!Store.remote.enabled) { this.toast("Restore needs the local launcher. Open Start PMP Trainer.", "bad"); return; }
        this.confirm({
          title: "Restore from disk backup?",
          body: "This replaces the progress in this browser with the newest disk backup. Export a backup first if you are unsure.",
          yes: "Restore",
          danger: true,
          onYes: () => {
            Store.restoreFromDisk().then((r) => {
              if (!r.ok) { this.toast(r.message || "Could not restore.", "bad"); return; }
              this.applyTheme();
              this.render();
              this.refreshChrome();
              this.toast("Restored from the disk backup.", "ok");
            });
          }
        });
      });
    },

    retryFromHistory: function (idsCsv) {
      const ids = String(idsCsv || "").split(",").map((x) => x.trim()).filter(Boolean);
      if (!ids.length) { this.toast("No missed questions are stored for that session."); return; }
      const qs = ids.map((id) => Data.questionById[id]).filter(Boolean);
      if (!qs.length) { this.toast("Those questions are no longer available.", "bad"); return; }
      Quiz.startWith(qs, { scope: "review", count: qs.length });
      if (this.parse().name !== "practice") location.hash = "#/practice";
      else this.render();
    },

    resetAll: function () {
      this.confirm({
        title: "Reset all progress?",
        body: "This removes lessons read, notes, flashcards, question history, sessions and mock results in this browser, and it overwrites the disk backup. It cannot be undone.",
        yes: "Reset everything",
        danger: true,
        onYes: () => {
          Store.reset();
          Quiz.stop();
          Exam.close();
          this.fc = null;
          this.applyTheme();
          this.toast("Progress reset.");
          location.hash = "#/dashboard";
          this.render();
        }
      });
    },

    /* ---------- calculators ---------- */
    openCalculator: function () {
      const keys = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "(", ")"];
      let h = '<div class="modal-head"><h3>Calculator</h3><button class="icon-btn" data-action="modal-close">✕</button></div><div class="modal-body">';
      h += '<input type="text" id="calcExpr" placeholder="e.g. (120000-90000)/90000*100" autocomplete="off" style="font-family:var(--mono);font-size:17px">';
      h += '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px">';
      keys.forEach((k) => {
        h += '<button class="btn" data-action="calc-key" data-k="' + k + '" style="font-family:var(--mono)">' + k + "</button>";
      });
      h += '<button class="btn" data-action="calc-key" data-k="+" style="font-family:var(--mono)">+</button>';
      h += '<button class="btn" data-action="calc-key" data-k="%" style="font-family:var(--mono)">%</button>';
      h += '<button class="btn danger" data-action="calc-clear">C</button>';
      h += '<button class="btn primary" data-action="calc-eq">=</button>';
      h += "</div><div id=\"calcOut\" class=\"mt-2\" style=\"font-family:var(--mono);font-size:22px;font-weight:800\"></div>";
      h += '<p class="help mt-2">Exam tip: you get an on-screen calculator, not a spreadsheet. Practice the formulas by hand so you can sanity-check the result.</p></div>';
      this.modal(h);
      setTimeout(() => {
        const i = document.getElementById("calcExpr");
        if (i) {
          i.focus();
          i.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); App.calcEqual(); } });
        }
      }, 30);
    },

    calcKey: function (k) {
      const i = document.getElementById("calcExpr");
      if (!i) return;
      i.value += k;
      i.focus();
    },

    calcEqual: function () {
      const i = document.getElementById("calcExpr");
      const out = document.getElementById("calcOut");
      if (!i || !out) return;
      const expr = i.value.trim();
      if (!expr) return;
      if (!/^[0-9+\-*/().%\s]+$/.test(expr)) { out.textContent = "Invalid expression"; return; }
      try {
        const val = Function('"use strict";return (' + expr + ")")();
        if (typeof val !== "number" || !isFinite(val)) { out.textContent = "Invalid result"; return; }
        out.textContent = "= " + (Math.round(val * 10000) / 10000).toLocaleString();
      } catch (e) {
        out.textContent = "Invalid expression";
      }
    },

    money: function (n) {
      if (n == null || isNaN(n) || !isFinite(n)) return "n/a";
      const rounded = Math.round(n);
      return (rounded < 0 ? "−$" : "$") + Math.abs(rounded).toLocaleString();
    },

    num: function (n) {
      if (n == null || isNaN(n) || !isFinite(n)) return "n/a";
      return (Math.round(n * 100) / 100).toLocaleString();
    },

    calcEVM: function (form) {
      const fd = new FormData(form);
      const pv = Number(fd.get("pv")), ev = Number(fd.get("ev")), ac = Number(fd.get("ac")), bac = Number(fd.get("bac"));
      let eac = fd.get("eac") ? Number(fd.get("eac")) : null;
      const cpi = ac ? ev / ac : null;
      const spi = pv ? ev / pv : null;
      if (eac == null && cpi) eac = bac / cpi;
      const etc = eac != null ? eac - ac : null;
      const vac = eac != null ? bac - eac : null;
      const tcpi = (bac - ac) ? (bac - ev) / (bac - ac) : null;
      const cv = ev - ac, sv = ev - pv;
      const rows = [
        ["CV = EV − AC", this.money(cv), cv >= 0 ? "Under budget" : "Over budget"],
        ["SV = EV − PV", this.money(sv), sv >= 0 ? "Ahead of schedule" : "Behind schedule"],
        ["CPI = EV / AC", this.num(cpi), cpi >= 1 ? "Efficient" : "Cost-inefficient"],
        ["SPI = EV / PV", this.num(spi), spi >= 1 ? "Ahead" : "Behind"],
        ["EAC", this.money(eac), "Forecast final cost"],
        ["ETC = EAC − AC", this.money(etc), "Remaining forecast"],
        ["VAC = BAC − EAC", this.money(vac), vac >= 0 ? "Expected underrun" : "Expected overrun"],
        ["TCPI", this.num(tcpi), "Efficiency needed to hit BAC"]
      ];
      const out = document.getElementById("evmOut");
      if (out) out.innerHTML = '<div class="table-wrap"><table class="tbl"><thead><tr><th>Metric</th><th>Value</th><th>Read</th></tr></thead><tbody>' + rows.map((r) => "<tr><td>" + r[0] + '</td><td class="num-cell">' + r[1] + '</td><td class="muted">' + r[2] + "</td></tr>").join("") + "</tbody></table></div>";
    },

    calcPERT: function (form) {
      const fd = new FormData(form);
      const o = Number(fd.get("o")), m = Number(fd.get("m")), p = Number(fd.get("p"));
      const te = (o + 4 * m + p) / 6;
      const sd = (p - o) / 6;
      const v = sd * sd;
      const out = document.getElementById("pertOut");
      if (out) out.innerHTML = '<div class="callout tip"><div class="ct">Expected duration</div><p><b>' + this.num(te) + "</b> · standard deviation " + this.num(sd) + " · variance " + this.num(v) + "</p></div>";
    },

    calcChannels: function (form) {
      const n = Number(new FormData(form).get("n"));
      const c = n > 0 ? (n * (n - 1)) / 2 : 0;
      const out = document.getElementById("chanOut");
      if (out) out.innerHTML = '<div class="callout tip"><div class="ct">Channels</div><p><b>' + c + "</b> communication channels for " + n + " stakeholders. Adding one person adds <b>" + n + "</b> channels.</p></div>";
    },

    calcEMV: function (form) {
      const fd = new FormData(form);
      const p = Number(fd.get("p")), i = Number(fd.get("i"));
      const emv = (p / 100) * i;
      const out = document.getElementById("emvOut");
      if (out) out.innerHTML = '<div class="callout ' + (emv < 0 ? "trap" : "tip") + '"><div class="ct">Expected monetary value</div><p><b>' + this.money(emv) + "</b> (" + p + "% × " + this.money(i) + ")</p></div>";
    },

    /* ---------- search ---------- */
    openSearch: function () {
      this.modal(
        '<div class="search-box">' + U.icon("search", 18) + '<input type="search" id="searchInput" placeholder="Search lessons, terms, formulas…" autocomplete="off"><button class="icon-btn" data-action="modal-close">✕</button></div>' +
        '<div class="search-results" id="searchResults"></div>'
      );
      setTimeout(() => { const i = document.getElementById("searchInput"); if (i) { i.focus(); this.runSearch(""); } }, 30);
    },

    runSearch: function (q) {
      q = String(q || "").toLowerCase().trim();
      const out = document.getElementById("searchResults");
      if (!out) return;
      const results = [];
      Data.lessons.forEach((l) => {
        const txt = [l.title, l.summary, l.taskTitle, l.task].join(" ").toLowerCase();
        if (!q || txt.indexOf(q) !== -1) results.push({ type: "Module", title: l.title, sub: l.id + " · " + Data.domain(l.domain).short, href: "#/lesson/" + l.id, rank: l.title.toLowerCase().indexOf(q) === 0 ? 0 : 1 });
      });
      (window.PMP_GLOSSARY || []).forEach((g) => {
        if (!q) return;
        if ((g.term + " " + g.def).toLowerCase().indexOf(q) !== -1) results.push({ type: "Glossary", title: g.term, sub: g.def.slice(0, 90), href: "#/reference/glossary", rank: 2 });
      });
      (window.PMP_FORMULAS || []).forEach((f) => {
        if (!q) return;
        if ((f.name + " " + f.eq + " " + f.desc).toLowerCase().indexOf(q) !== -1) results.push({ type: "Formula", title: f.name, sub: f.eq, href: "#/reference/formulas", rank: 2 });
      });
      if (q) {
        Data.tasks.forEach((t) => {
          if ((t.id + " " + t.title).toLowerCase().indexOf(q) !== -1) {
            const l = Data.lessonForTask(t.id);
            results.push({ type: "ECO task", title: t.id + " · " + t.title, sub: Data.domain(t.domain).name + " · Task " + t.num, href: l ? "#/lesson/" + l.id : "#/reference/eco", rank: 3 });
          }
        });
      }
      results.sort((a, b) => a.rank - b.rank || a.title.localeCompare(b.title));
      if (!results.length) { out.innerHTML = '<div class="empty" style="border:0;margin:20px">No matches for “' + U.esc(q) + '”.</div>'; return; }
      out.innerHTML = results.slice(0, 14).map((r) => '<a class="search-hit" href="' + r.href + '"><b>' + U.esc(r.title) + '</b><span>' + U.esc(r.type) + (r.sub ? " · " + U.esc(r.sub) : "") + "</span></a>").join("");
    }
  };

  // Small helper attached to Exams for review filter. Kept here to avoid growing exam.js.
  const Exams = {
    setFilterAll: function () { Exam.reviewFilter = "all"; App.render({ keepScroll: true }); }
  };

  window.App = App;
  window.Exams = Exams;
  document.addEventListener("DOMContentLoaded", function () { App.init(); });
})();
