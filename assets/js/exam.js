/* global window, Store, Data, QView, Charts, U */
(function () {
  "use strict";

  const KINDS = {
    full: { label: "Full mock", questions: 180, minutes: 240, pretest: 10, breaks: [60, 120] },
    half: { label: "Half mock", questions: 90, minutes: 120, pretest: 5, breaks: [45] },
    quick: { label: "Quick mock", questions: 30, minutes: 35, pretest: 0, breaks: [] }
  };

  function quotas(count) {
    const w = Data.meta.exam.weights;
    const q = {
      people: Math.round((count * w.people) / 100),
      process: Math.round((count * w.process) / 100),
      business: Math.round((count * w.business) / 100)
    };
    let sum = q.people + q.process + q.business;
    const order = ["process", "people", "business"];
    let k = 0;
    while (sum < count) { q[order[k % 3]]++; sum++; k++; }
    while (sum > count) { const key = order[k % 3]; if (q[key] > 0) { q[key]--; sum--; } k++; }
    return q;
  }

  const Exam = {
    active: null,
    reviewFilter: "incorrect",

    draw: function (kind) {
      const cfg = KINDS[kind];
      const qs = quotas(cfg.questions);
      let picked = [];
      Object.keys(qs).forEach((dom) => {
        const pool = Data.questionsFor({ domain: dom });
        picked = picked.concat(U.sample(pool, qs[dom]));
      });
      if (picked.length < cfg.questions) {
        const used = {};
        picked.forEach((q) => { used[q.id] = true; });
        const rest = Data.questions.filter((q) => !used[q.id]);
        picked = picked.concat(U.sample(rest, cfg.questions - picked.length));
      }
      picked = U.shuffle(picked).slice(0, cfg.questions);
      return picked;
    },

    start: function (kind) {
      const cfg = KINDS[kind] || KINDS.full;
      const questions = this.draw(kind);
      if (!questions.length) return null;
      const ids = U.shuffle(questions.map((q) => q.id));
      const pretest = {};
      ids.slice(0, Math.min(cfg.pretest, ids.length)).forEach((id) => { pretest[id] = true; });
      const active = {
        kind: kind,
        label: cfg.label,
        questions: questions,
        pretest: pretest,
        answers: {},
        flags: {},
        i: 0,
        startedAt: Date.now(),
        duration: cfg.minutes * 60,
        remaining: cfg.minutes * 60,
        breaks: cfg.breaks,
        breakDone: {},
        onBreak: false,
        breakRemaining: 0,
        submitted: false,
        result: null
      };
      questions.forEach((q) => { if (q.type === "match") active.answers[q.id] = []; });
      this.active = active;
      this.reviewFilter = "incorrect";
      this.startTimer();
      return active;
    },

    startTimer: function () {
      this.stopTimer();
      this._timer = setInterval(() => this.tick(), 1000);
    },

    stopTimer: function () {
      if (this._timer) { clearInterval(this._timer); this._timer = null; }
    },

    tick: function () {
      const a = this.active;
      if (!a || a.submitted) return;
      if (a.onBreak) {
        a.breakRemaining = Math.max(0, a.breakRemaining - 1);
        const el = document.getElementById("breakTimer");
        if (el) el.textContent = U.clock(a.breakRemaining);
        if (a.breakRemaining <= 0) { a.onBreak = false; if (window.App) App.render(); }
        return;
      }
      a.remaining = Math.max(0, a.remaining - 1);
      const el = document.getElementById("examTimer");
      if (el) {
        el.textContent = U.clock(a.remaining);
        el.classList.toggle("low", a.remaining < 600);
      }
      if (a.remaining <= 0) this.submit(true);
    },

    current: function () {
      return this.active ? this.active.questions[this.active.i] : null;
    },

    answer: function (qid) {
      return this.active ? (this.active.answers[qid] || []) : [];
    },

    pick: function (idx) {
      const a = this.active;
      if (!a || a.submitted) return;
      const q = a.questions[a.i];
      if (!q || q.type === "match") return;
      const cur = a.answers[q.id] || [];
      if (q.type === "multi") {
        const at = cur.indexOf(idx);
        if (at === -1) cur.push(idx); else cur.splice(at, 1);
        a.answers[q.id] = cur;
      } else {
        a.answers[q.id] = [idx];
      }
    },

    match: function (leftIndex, rightIndex) {
      const a = this.active;
      if (!a || a.submitted) return;
      const q = a.questions[a.i];
      if (!q || q.type !== "match") return;
      const cur = (a.answers[q.id] || []).slice();
      while (cur.length < q.left.length) cur.push(null);
      cur[leftIndex] = rightIndex === "" ? null : Number(rightIndex);
      a.answers[q.id] = cur;
    },

    goTo: function (idx) {
      const a = this.active;
      if (!a || a.submitted) return;
      idx = U.clamp(idx, 0, a.questions.length - 1);
      const old = a.i;
      a.i = idx;
      if (idx > old) {
        for (let b = 0; b < a.breaks.length; b++) {
          const at = a.breaks[b];
          if (old < at && idx >= at && !a.breakDone[at]) {
            a.breakDone[at] = true;
            a.onBreak = true;
            a.breakRemaining = 10 * 60;
            break;
          }
        }
      }
      if (window.App) App.render();
    },

    next: function () { this.goTo(this.active.i + 1); },
    prev: function () { this.goTo(this.active.i - 1); },

    toggleFlag: function () {
      const a = this.active;
      if (!a) return;
      const id = a.questions[a.i].id;
      a.flags[id] = !a.flags[id];
      if (window.App) App.render();
    },

    resume: function () {
      const a = this.active;
      if (!a) return;
      a.onBreak = false;
      a.breakRemaining = 0;
      if (window.App) App.render();
    },

    answeredCount: function () {
      const a = this.active;
      if (!a) return 0;
      return a.questions.filter((q) => QView.isAnswered(q, a.answers[q.id])).length;
    },

    submit: function (auto) {
      const a = this.active;
      if (!a || a.submitted) return;
      const byDomain = {}, byTask = {};
      let correct = 0, scored = 0;
      a.questions.forEach((q) => {
        if (a.pretest[q.id]) return;
        scored++;
        const ok = QView.isCorrect(q, a.answers[q.id]);
        if (ok) correct++;
        byDomain[q.domain] = byDomain[q.domain] || { total: 0, correct: 0 };
        byDomain[q.domain].total++;
        if (ok) byDomain[q.domain].correct++;
        if (q.task) {
          byTask[q.task] = byTask[q.task] || { total: 0, correct: 0 };
          byTask[q.task].total++;
          if (ok) byTask[q.task].correct++;
        }
      });
      const pct = scored ? Math.round((correct / scored) * 100) : 0;
      const seconds = a.duration - a.remaining;
      a.submitted = true;
      a.onBreak = false;
      this.stopTimer();
      a.result = {
        kind: a.kind,
        label: a.label,
        total: scored,
        correct: correct,
        pct: pct,
        seconds: seconds,
        byDomain: byDomain,
        byTask: byTask,
        auto: !!auto
      };
      Store.recordExam({
        kind: a.kind,
        label: a.label,
        total: scored,
        correct: correct,
        pct: pct,
        seconds: seconds,
        byDomain: byDomain,
        byTask: byTask
      });
      if (window.App) { App.render(); App.refreshChrome(); }
    },

    close: function () {
      this.stopTimer();
      this.active = null;
      if (window.App) App.render();
    },

    render: function () {
      const a = this.active;
      if (!a) return "";
      if (a.submitted) return this.renderResult();
      if (a.onBreak) return this.renderBreak();
      const q = a.questions[a.i];
      const ans = a.answers[q.id] || [];
      const dom = Data.domain(q.domain);
      const total = a.questions.length;
      const answered = this.answeredCount();
      let h = '<div class="exam-top no-print">';
      h += '<span class="badge" data-domain="process">' + U.esc(a.label) + "</span>";
      h += '<span class="q-timer' + (a.remaining < 600 ? " low" : "") + '" id="examTimer">' + U.clock(a.remaining) + "</span>";
      h += '<span class="sep"></span>';
      h += '<span class="help">' + answered + " of " + total + " answered</span>";
      h += '<span class="spacer"></span>';
      h += '<button class="btn sm ghost" data-action="exam-calc">Calculator</button>';
      h += '<button class="btn sm ' + (a.flags[q.id] ? "soft" : "ghost") + '" data-action="exam-flag">' + (a.flags[q.id] ? "Flagged" : "Flag for review") + "</button>";
      h += '<button class="btn sm danger" data-action="exam-submit">Submit exam</button>';
      h += "</div>";
      h += '<div class="exam-layout"><div class="exam-main">';
      h += '<div class="card pad-lg">';
      h += '<div class="q-head"><span class="q-num">Question ' + (a.i + 1) + " of " + total + "</span>";
      h += '<span class="badge" data-domain="' + q.domain + '">' + U.esc(dom.name) + "</span>";
      if (q.task) h += '<span class="chip">' + U.esc(q.task) + "</span>";
      h += '<span class="chip">' + U.esc(q.approach === "any" ? "any approach" : q.approach) + "</span></div>";
      h += QView.html(q, { selected: ans, revealed: false });
      h += '<div class="q-actions"><button class="btn" data-action="exam-prev"' + (a.i === 0 ? " disabled" : "") + '>← Previous</button>';
      h += '<button class="btn primary" data-action="exam-next">' + (a.i === total - 1 ? "Review & submit" : "Next →") + "</button>";
      h += '<span class="help">' + (q.type === "multi" ? "Select all that apply. " : "") + "Answers are not revealed until you submit.</span></div>";
      h += "</div></div>";
      h += '<aside class="exam-side no-print"><div class="card"><div class="card-head"><h3 style="font-size:14px">Question map</h3><span class="tiny muted">' + answered + "/" + total + "</span></div>";
      h += '<div class="qmap">';
      a.questions.forEach((qq, i) => {
        const cls = [];
        if (QView.isAnswered(qq, a.answers[qq.id])) cls.push("answered");
        if (a.flags[qq.id]) cls.push("flagged");
        if (i === a.i) cls.push("current");
        h += '<button class="' + cls.join(" ") + '" data-action="exam-jump" data-i="' + i + '" title="Question ' + (i + 1) + '">' + (i + 1) + "</button>";
      });
      h += "</div>";
      h += '<div class="legend mt-2"><span><i class="ans"></i>Answered</span><span><i class="flag"></i>Flagged</span></div>';
      h += '<div class="divider"></div><div class="help">Two 10-minute breaks are offered after Q60 and Q120. The timer pauses during breaks in this practice exam.</div>';
      h += '<button class="btn ghost sm full mt-2" data-action="exam-exit">Exit exam</button>';
      h += "</div></aside></div>";
      return h;
    },

    renderBreak: function () {
      const a = this.active;
      return '<div class="break-screen"><div class="card pad-lg"><div class="kicker">Optional break</div>' +
        "<h1>Take ten.</h1><p class=\"muted\">Stretch, hydrate, and reset. Your exam timer is paused. When you are ready, continue with question " + (a.i + 1) + ".</p>" +
        '<div class="big" id="breakTimer">' + U.clock(a.breakRemaining) + "</div>" +
        '<div class="row" style="justify-content:center"><button class="btn primary lg" data-action="exam-resume">Resume exam</button></div>' +
        '<p class="help mt-2">On the real exam you may also review this section before starting your break. Break time is not part of the 240 minutes in this trainer.</p>' +
        "</div></div>";
    },

    renderResult: function () {
      const a = this.active, r = a.result;
      const pct = r.pct;
      let h = '<div class="exam-result">';
      h += '<div class="card pad-lg mb-2"><div class="exam-result-hero">';
      h += Charts.donut(pct, { size: 200, stroke: 14, sub: r.correct + " of " + r.total + " scored", color: pct >= 75 ? "var(--ok)" : pct >= 60 ? "var(--warn)" : "var(--danger)" });
      h += '<div><div class="kicker">' + U.esc(r.label) + " complete</div><h1 style=\"margin:4px 0 6px\">" + (pct >= 75 ? "You are in range." : pct >= 60 ? "Close — keep tightening." : "This is information, not a verdict.") + "</h1>";
      h += '<p class="muted" style="margin:0 0 10px">Practice score <b>' + pct + "%</b> · " + U.clock(r.seconds) + " used · " + r.total + " scored questions.</p>";
      h += '<p class="help" style="max-width:560px">PMI does not publish a passing score; the exam is criterion-referenced. Use 75%+ on full mocks as a study target, not a guarantee. The 10 pretest questions are ungraded and hidden, just like the real exam.</p>';
      h += '<div class="row mt-2"><button class="btn primary" data-action="exam-close">Back to mock exams</button><a class="btn" href="#/progress">See progress</a><button class="btn ghost" data-action="exam-review-all">Review all</button></div>';
      h += "</div></div></div>";
      h += '<div class="grid g3 mb-2">';
      Object.keys(r.byDomain).forEach((d) => {
        const b = r.byDomain[d], dom = Data.domain(d);
        const p = Math.round((b.correct / b.total) * 100);
        h += '<div class="card"><div class="row between mb-1"><span class="badge" data-domain="' + d + '">' + U.esc(dom.name) + '</span><b style="font-size:19px">' + p + "%</b></div>";
        h += '<div class="progress thin"><div class="bar" style="width:' + p + '%"></div></div>';
        h += '<div class="help mt-1">' + b.correct + " of " + b.total + " scored correct</div></div>";
      });
      h += "</div>";
      const weak = Object.keys(r.byTask).map((id) => {
        const b = r.byTask[id];
        return { id: id, pct: b.correct / b.total, correct: b.correct, total: b.total };
      }).filter((x) => x.pct < 0.7).sort((x, y) => x.pct - y.pct).slice(0, 6);
      if (weak.length) {
        h += '<div class="card mb-2"><div class="card-head"><h3>Repair these tasks first</h3><a class="btn sm ghost" href="#/practice">Practice</a></div><div class="grid g2">';
        weak.forEach((w) => {
          const t = Data.task(w.id);
          if (!t) return;
          h += '<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line-soft)"><span class="sm">' + U.esc(t.id + " · " + t.title) + '</span><b class="tiny" style="color:var(--danger)">' + w.correct + "/" + w.total + "</b></div>";
        });
        h += "</div></div>";
      }
      h += '<div class="card"><div class="card-head"><h3>Question review</h3><div class="btn-group">';
      const filters = [["incorrect", "Incorrect"], ["flagged", "Flagged"], ["all", "All"]];
      filters.forEach((f) => {
        h += '<button class="' + (this.reviewFilter === f[0] ? "active" : "") + '" data-action="exam-filter" data-f="' + f[0] + '">' + f[1] + "</button>";
      });
      h += "</div></div>";
      h += this.renderReview();
      h += "</div></div>";
      return h;
    },

    renderReview: function () {
      const a = this.active, r = a.result;
      const rows = [];
      a.questions.forEach((q, i) => {
        const ok = QView.isCorrect(q, a.answers[q.id]);
        if (this.reviewFilter === "incorrect" && ok) return;
        if (this.reviewFilter === "flagged" && !a.flags[q.id]) return;
        rows.push({ q: q, i: i, ok: ok });
      });
      if (!rows.length) return '<div class="empty"><div class="big">✓</div><p>Nothing here. Change the filter or enjoy the clean sheet.</p></div>';
      return rows.map((row) => {
        const q = row.q;
        const ans = a.answers[q.id] || [];
        let h = '<details class="review-item"><summary><span class="mono dim">' + (row.i + 1) + '.</span><span>' + U.esc(q.stem) + '</span><span class="res ' + (row.ok ? "ok" : "no") + '">' + (row.ok ? "Correct" : "Incorrect") + "</span></summary>";
        h += '<div class="review-body">';
        h += '<div class="ans">Your answer: <b class="' + (row.ok ? "ok" : "no") + '">' + QView.answerLabel(q, ans) + "</b></div>";
        if (!row.ok) h += '<div class="ans">Correct: <b class="ok">' + QView.correctLabel(q) + "</b></div>";
        h += "<p>" + U.esc(q.explanation) + "</p>";
        if (q.ref) h += '<div class="dim tiny">' + U.esc(q.ref) + "</div>";
        h += "</div></details>";
        return h;
      }).join("");
    },

    kinds: KINDS
  };

  window.Exam = Exam;
})();
