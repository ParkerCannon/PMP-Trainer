/* global window, Store, Data, QView, U */
(function () {
  "use strict";

  const Quiz = {
    active: null,

    buildPool: function (config) {
      let pool = Data.questionsFor({
        domain: config.domain || null,
        task: config.task || null,
        approach: config.approach || null,
        difficulty: config.difficulty || null
      });

      if (config.scope === "missed") {
        pool = pool.filter((q) => Store.question(q.id).lastCorrect === false);
      } else if (config.scope === "weak") {
        const weak = Store.weakTasks(10);
        const ids = {};
        weak.forEach((w) => { ids[w.id] = true; });
        if (Object.keys(ids).length) {
          pool = pool.filter((q) => ids[q.task] || Store.question(q.id).lastCorrect === false);
        } else {
          pool = pool.filter((q) => {
            const st = Store.question(q.id);
            return st.attempts > 0 && st.correct / st.attempts < 0.7;
          });
        }
      }

      return pool;
    },

    weighted: function (pool, count) {
      const scored = pool.map((q) => {
        const st = Store.question(q.id);
        let w = 1;
        if (!st.attempts) w = 2.2;
        else {
          const acc = st.correct / st.attempts;
          w = 1 + (1 - acc) * 3;
          if (st.lastCorrect === false) w += 2;
        }
        return { q: q, w: w * (0.65 + Math.random() * 0.7) };
      });
      scored.sort((a, b) => b.w - a.w);
      return scored.slice(0, count).map((x) => x.q);
    },

    choose: function (config) {
      const count = Math.max(1, Number(config.count) || 10);
      const pool = this.buildPool(config);
      if (!pool.length) return [];
      const allScope = !config.domain && !config.task;

      if (allScope && config.scope === "all") {
        const weights = Data.meta.exam.weights;
        let quotas = {
          people: Math.round((count * weights.people) / 100),
          process: Math.round((count * weights.process) / 100),
          business: Math.round((count * weights.business) / 100)
        };
        let sum = quotas.people + quotas.process + quotas.business;
        const order = ["process", "people", "business"];
        let k = 0;
        while (sum < count) { quotas[order[k % 3]]++; sum++; k++; }
        while (sum > count) {
          const key = order[k % 3];
          if (quotas[key] > 0) { quotas[key]--; sum--; }
          k++;
        }
        let picked = [];
        Object.keys(quotas).forEach((dom) => {
          const dp = pool.filter((q) => q.domain === dom);
          const take = config.adaptive ? this.weighted(dp, quotas[dom]) : U.sample(dp, quotas[dom]);
          picked = picked.concat(take);
        });
        if (picked.length < count) {
          const used = {};
          picked.forEach((q) => { used[q.id] = true; });
          const rest = pool.filter((q) => !used[q.id]);
          picked = picked.concat(U.sample(rest, count - picked.length));
        }
        return U.shuffle(picked).slice(0, count);
      }

      if (config.adaptive) return this.weighted(pool, count);
      return U.sample(pool, count);
    },

    startWith: function (questions, config) {
      if (!questions || !questions.length) return null;
      const cfg = Object.assign({ scope: "all", count: questions.length }, config || {});
      this.active = {
        config: cfg,
        questions: questions.slice(),
        i: 0,
        answers: {},
        revealed: {},
        startedAt: Date.now(),
        done: false,
        saved: false,
        elapsed: 0
      };
      this.active.questions.forEach((q) => { if (q.type === "match") this.active.answers[q.id] = []; });
      return this.active;
    },

    start: function (config) {
      return this.startWith(this.choose(config), config);
    },

    stop: function () {
      this.active = null;
    },

    current: function () {
      if (!this.active || this.active.done) return null;
      return this.active.questions[this.active.i];
    },

    answer: function (qid) {
      return this.active ? (this.active.answers[qid] || []) : [];
    },

    pick: function (optionIndex) {
      const a = this.active;
      if (!a || a.done) return;
      const q = a.questions[a.i];
      if (!q || q.type === "match" || a.revealed[q.id]) return;
      const cur = a.answers[q.id] || [];
      if (q.type === "multi") {
        const at = cur.indexOf(optionIndex);
        if (at === -1) cur.push(optionIndex); else cur.splice(at, 1);
        a.answers[q.id] = cur;
      } else {
        a.answers[q.id] = [optionIndex];
      }
    },

    match: function (leftIndex, rightIndex) {
      const a = this.active;
      if (!a || a.done) return;
      const q = a.questions[a.i];
      if (!q || q.type !== "match" || a.revealed[q.id]) return;
      const cur = (a.answers[q.id] || []).slice();
      while (cur.length < q.left.length) cur.push(null);
      cur[leftIndex] = rightIndex === "" ? null : Number(rightIndex);
      a.answers[q.id] = cur;
    },

    submit: function () {
      const a = this.active;
      if (!a || a.done) return;
      const q = a.questions[a.i];
      const ans = a.answers[q.id] || [];
      if (!QView.isAnswered(q, ans)) return;
      if (a.revealed[q.id]) return;
      const ok = QView.isCorrect(q, ans);
      a.revealed[q.id] = { correct: ok };
      Store.recordAnswer(q, ok);
      a.elapsed = Math.round((Date.now() - a.startedAt) / 1000);
    },

    next: function () {
      const a = this.active;
      if (!a || a.done) return;
      this.submit();
      const q = a.questions[a.i];
      if (!a.revealed[q.id]) return;
      if (a.i >= a.questions.length - 1) {
        this.finish();
      } else {
        a.i += 1;
      }
    },

    finish: function () {
      const a = this.active;
      if (!a || a.done) return;
      a.done = true;
      a.elapsed = Math.round((Date.now() - a.startedAt) / 1000);
      if (!a.saved) {
        a.saved = true;
        const byDomain = {}, byTask = {};
        let correct = 0;
        a.questions.forEach((q) => {
          const ok = a.revealed[q.id] && a.revealed[q.id].correct;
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
        const results = a.questions.map((q) => {
          const rev = a.revealed[q.id];
          return { id: q.id, ok: !!(rev && rev.correct), skipped: !!(rev && rev.skipped), domain: q.domain, task: q.task || null };
        });
        const answered = results.filter((r) => { const rev = a.revealed[r.id]; return !!(rev && !rev.skipped); }).length;
        let scopeLabel = "All domains";
        if (a.config.task) {
          const t = Data.task(a.config.task);
          scopeLabel = t ? t.id + " · " + t.title : a.config.task;
        } else if (a.config.domain) {
          const d = Data.domain(a.config.domain);
          scopeLabel = d ? d.name : a.config.domain;
        } else if (a.config.scope === "missed") {
          scopeLabel = "Missed questions";
        } else if (a.config.scope === "weak") {
          scopeLabel = "Weak areas";
        } else if (a.config.scope === "review") {
          scopeLabel = "Review";
        }
        Store.recordSession({
          type: "practice",
          scope: a.config.scope || "all",
          scopeLabel: scopeLabel,
          total: a.questions.length,
          answered: answered,
          correct: correct,
          pct: Math.round((correct / a.questions.length) * 100),
          byDomain: byDomain,
          byTask: byTask,
          results: results,
          missedIds: results.filter((r) => !r.ok).map((r) => r.id),
          seconds: a.elapsed,
          config: { domain: a.config.domain || null, task: a.config.task || null, approach: a.config.approach || null }
        });
      }
    },

    render: function () {
      const a = this.active;
      if (!a) return "";
      if (a.done) return this.renderSummary();
      const q = a.questions[a.i];
      const ans = a.answers[q.id] || [];
      const rev = a.revealed[q.id] || null;
      const answered = QView.isAnswered(q, ans);
      const pct = Math.round((a.i / a.questions.length) * 100);
      const dom = Data.domain(q.domain);
      let h = '<div class="q-wrap">';
      h += '<div class="q-progress"><span class="q-num">Question ' + (a.i + 1) + " of " + a.questions.length + "</span>";
      h += '<div class="progress thin"><div class="bar" style="width:' + pct + '%"></div></div>';
      h += '<span class="q-timer">' + U.clock((Date.now() - a.startedAt) / 1000) + "</span></div>";
      h += '<div class="q-head"><span class="badge" data-domain="' + q.domain + '">' + U.esc(dom.name) + "</span>";
      if (q.task) h += '<span class="chip">' + U.esc(q.task) + "</span>";
      h += '<span class="chip">' + U.esc(q.approach === "any" ? "any approach" : q.approach) + "</span>";
      h += '<span class="chip">Difficulty ' + q.difficulty + "/3</span></div>";
      h += QView.html(q, { selected: ans, revealed: !!rev });
      h += '<div class="q-actions">';
      if (!rev) {
        h += '<button class="btn primary" data-action="quiz-submit"' + (answered ? "" : " disabled") + ">Submit answer</button>";
        h += '<button class="btn ghost" data-action="quiz-skip">Skip</button>';
        h += '<span class="help">Press <span class="kbd">1</span>–<span class="kbd">4</span> to choose, <span class="kbd">Enter</span> to submit.</span>';
      } else {
        h += '<button class="btn primary" data-action="quiz-next">' + (a.i >= a.questions.length - 1 ? "See results" : "Next question") + "</button>";
        h += '<span class="help">' + (rev.correct ? "Correct — nice." : "Review the rationale, then keep going.") + "</span>";
      }
      h += "</div></div>";
      return h;
    },

    renderSummary: function () {
      const a = this.active;
      let correct = 0;
      const byDomain = {};
      a.questions.forEach((q) => {
        const ok = a.revealed[q.id] && a.revealed[q.id].correct;
        if (ok) correct++;
        byDomain[q.domain] = byDomain[q.domain] || { total: 0, correct: 0 };
        byDomain[q.domain].total++;
        if (ok) byDomain[q.domain].correct++;
      });
      const pct = Math.round((correct / a.questions.length) * 100);
      const mins = Math.max(1, Math.round(a.elapsed / 60));
      let h = '<div class="q-wrap">';
      h += '<div class="card pad-lg center mb-2"><div class="kicker">Practice complete</div>';
      h += '<div class="row" style="justify-content:center;gap:30px;margin:10px 0 4px">';
      h += Charts.donut(pct, { size: 150, sub: correct + " of " + a.questions.length, color: pct >= 70 ? "var(--ok)" : pct >= 50 ? "var(--warn)" : "var(--danger)" });
      h += '<div style="text-align:left"><h1 style="margin:0">' + (pct >= 75 ? "Strong round." : pct >= 60 ? "Good progress." : "Worth another pass.") + "</h1>";
      h += '<p class="muted" style="margin:6px 0 0">' + mins + " " + U.plural(mins, "minute") + " · " + a.questions.length + " questions</p>";
      h += '<div class="row mt-1"><a class="btn primary" href="#/practice" data-action="quiz-new">New practice</a><a class="btn" href="#/dashboard">Dashboard</a>';
      if (a.questions.some((q) => !a.revealed[q.id] || !a.revealed[q.id].correct)) h += '<button class="btn ghost" data-action="quiz-retry-wrong">Retry wrong answers</button>';
      h += "</div></div></div></div>";
      h += '<div class="grid g3 mt-2">';
      Object.keys(byDomain).forEach((d) => {
        const b = byDomain[d];
        const dom = Data.domain(d);
        h += '<div class="card"><div class="row between mb-1"><span class="badge" data-domain="' + d + '">' + U.esc(dom.name) + "</span><b>" + Math.round((b.correct / b.total) * 100) + "%</b></div>";
        h += '<div class="progress thin"><div class="bar" style="width:' + Math.round((b.correct / b.total) * 100) + '%"></div></div>';
        h += '<div class="help mt-1">' + b.correct + " of " + b.total + " correct</div></div>";
      });
      h += "</div>";
      h += '<h2 class="mt-3">Review every question</h2>';
      h += this.renderReview();
      h += "</div>";
      return h;
    },

    renderReview: function () {
      const a = this.active;
      return a.questions.map((q, i) => {
        const rev = a.revealed[q.id];
        if (!rev) return "";
        const ok = rev.correct;
        const ans = a.answers[q.id] || [];
        let h = '<details class="review-item"><summary><span class="mono dim">' + (i + 1) + '.</span> <span>' + U.esc(q.stem) + '</span><span class="res ' + (ok ? "ok" : "no") + '">' + (ok ? "Correct" : "Incorrect") + "</span></summary>";
        h += '<div class="review-body">';
        h += '<div class="ans">Your answer: <b class="' + (ok ? "ok" : "no") + '">' + QView.answerLabel(q, ans) + "</b></div>";
        if (!ok) h += '<div class="ans">Correct: <b class="ok">' + QView.correctLabel(q) + "</b></div>";
        h += "<p>" + U.esc(q.explanation) + "</p>";
        if (q.ref) h += '<div class="ref dim tiny">' + U.esc(q.ref) + "</div>";
        h += "</div></details>";
        return h;
      }).join("");
    },

    retryWrong: function () {
      const a = this.active;
      if (!a) return;
      const wrong = a.questions.filter((q) => !a.revealed[q.id] || !a.revealed[q.id].correct);
      if (!wrong.length) return;
      this.active = {
        config: Object.assign({}, a.config, { count: wrong.length }),
        questions: U.shuffle(wrong),
        i: 0,
        answers: {},
        revealed: {},
        startedAt: Date.now(),
        done: false,
        saved: false,
        elapsed: 0
      };
      wrong.forEach((q) => { if (q.type === "match") this.active.answers[q.id] = []; });
    }
  };

  window.Quiz = Quiz;
})();
