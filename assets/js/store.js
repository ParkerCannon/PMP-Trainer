/* global window, document, localStorage, U */
(function () {
  "use strict";
  const KEY = "pmptrainer.state.v1";

  function fresh() {
    return {
      version: 1,
      createdAt: U.today(),
      profile: { name: "", examDate: "", hoursPerWeek: 7, dailyNewCards: 15, theme: "dark" },
      lessons: {},
      cards: {},
      questions: {},
      sessions: [],
      exams: [],
      studyDays: [],
      activity: {}
    };
  }

  function merge(base, incoming) {
    if (!incoming || typeof incoming !== "object") return base;
    const out = Object.assign({}, base);
    Object.keys(incoming).forEach((k) => {
      if (incoming[k] && typeof incoming[k] === "object" && !Array.isArray(incoming[k]) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
        out[k] = Object.assign({}, base[k], incoming[k]);
      } else {
        out[k] = incoming[k];
      }
    });
    return out;
  }

  const Store = {
    state: fresh(),
    _saveTimer: null,
    _pushTimer: null,
    _remotePromise: null,
    _unloadBound: false,
    remote: {
      enabled: false,
      ready: false,
      commit: null,
      branch: null,
      version: null,
      savedAt: null,
      lastError: null
    },

    normalizeState: function () {
      this.state.sessions = Array.isArray(this.state.sessions) ? this.state.sessions : [];
      this.state.exams = Array.isArray(this.state.exams) ? this.state.exams : [];
      this.state.studyDays = Array.isArray(this.state.studyDays) ? this.state.studyDays : [];
      this.state.activity = this.state.activity || {};
      this.state.lessons = this.state.lessons || {};
      this.state.cards = this.state.cards || {};
      this.state.questions = this.state.questions || {};
      return this.state;
    },

    hasProgress: function () {
      return (
        Object.keys(this.state.lessons || {}).length > 0 ||
        Object.keys(this.state.questions || {}).length > 0 ||
        Object.keys(this.state.cards || {}).length > 0 ||
        (this.state.sessions || []).length > 0 ||
        (this.state.exams || []).length > 0
      );
    },

    load: function () {
      let raw = null;
      try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          this.state = merge(fresh(), parsed);
        } catch (e) {
          console.warn("Could not read saved progress; starting fresh.", e);
          this.state = fresh();
        }
      }
      return this.normalizeState();
    },

    saveLocalOnly: function () {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.state));
        return true;
      } catch (e) {
        console.warn("Could not save progress.", e);
        return false;
      }
    },

    save: function () {
      const ok = this.saveLocalOnly();
      if (!ok && window.App && App.toast) App.toast("Could not save progress. Export a backup from Settings.", "bad");
      if (this.remote.enabled) this.pushProgressSoon();
      return ok;
    },

    /* ---------- local server: disk backup + updater ---------- */
    initRemote: function () {
      const self = this;
      if (this._remotePromise) return this._remotePromise;
      if (typeof location === "undefined" || location.protocol === "file:") {
        this.remote.ready = true;
        this._remotePromise = Promise.resolve({ available: false, restored: false });
        return this._remotePromise;
      }
      const pending = fetch("api/ping", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (info) {
          if (!info || !info.ok) return { available: false, restored: false };
          self.remote.enabled = true;
          self.remote.commit = info.commit || null;
          self.remote.branch = info.branch || null;
          self.remote.version = info.version || null;
          if (!self._unloadBound) {
            self._unloadBound = true;
            window.addEventListener("pagehide", function () { self.flushProgress(); });
            document.addEventListener("visibilitychange", function () {
              if (document.visibilityState === "hidden") self.flushProgress();
            });
          }
          return fetch("api/progress", { cache: "no-store" })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (saved) {
              let restored = false;
              if (saved && saved.exists && saved.state) {
                self.remote.savedAt = saved.savedAt || null;
                if (!self.hasProgress()) {
                  self.state = merge(fresh(), saved.state);
                  self.normalizeState();
                  self.saveLocalOnly();
                  restored = true;
                } else {
                  // Browser progress wins, but mirror it to disk so the file is current.
                  self.pushProgressNow();
                }
              } else if (self.hasProgress()) {
                self.pushProgressNow();
              }
              return { available: true, restored: restored };
            });
        })
        .catch(function () {
          self.remote.enabled = false;
          return { available: false, restored: false };
        });
      this._remotePromise = pending.then(function (res) {
        self.remote.ready = true;
        return res;
      });
      return this._remotePromise;
    },

    pushProgressSoon: function () {
      clearTimeout(this._pushTimer);
      const self = this;
      this._pushTimer = setTimeout(function () { self._pushTimer = null; self.pushProgressNow(); }, 900);
    },

    flushProgress: function () {
      const hadPending = !!(this._saveTimer || this._pushTimer);
      if (this._saveTimer) {
        clearTimeout(this._saveTimer);
        this._saveTimer = null;
        this.saveLocalOnly();
      }
      if (!hadPending) return;
      if (this._pushTimer) {
        clearTimeout(this._pushTimer);
        this._pushTimer = null;
      }
      this.pushProgressNow(true);
    },

    pushProgressNow: function (keepalive) {
      const self = this;
      if (!this.remote.enabled) return Promise.resolve(false);
      const payload = JSON.stringify({ app: "PMP Trainer", version: this.state.version, state: this.state });
      const opts = {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-PMP-Trainer": "1" },
        body: payload
      };
      // Browsers cap keepalive bodies at 64 KB; only use it for typical-sized progress.
      if (keepalive && typeof Blob !== "undefined") {
        try { if (new Blob([payload]).size < 60000) opts.keepalive = true; } catch (e) { /* keepalive is optional */ }
      }
      return fetch("api/progress", opts)
        .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)); })
        .then(function (res) {
          if (res && res.savedAt) self.remote.savedAt = res.savedAt;
          self.remote.lastError = null;
          return true;
        })
        .catch(function (e) {
          self.remote.lastError = e && e.message ? e.message : "save failed";
          return false;
        });
    },

    saveToDiskNow: function () {
      const self = this;
      if (!this.remote.enabled) return Promise.resolve({ ok: false, message: "The local server is not running. Start PMP Trainer with the launcher." });
      return this.pushProgressNow().then(function (ok) {
        return ok
          ? { ok: true, savedAt: self.remote.savedAt }
          : { ok: false, message: "Could not write the disk backup. " + (self.remote.lastError || "") };
      });
    },

    restoreFromDisk: function () {
      const self = this;
      if (!this.remote.enabled) return Promise.resolve({ ok: false, message: "The local server is not running. Start PMP Trainer with the launcher." });
      return fetch("api/progress", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)); })
        .then(function (res) {
          if (!res || !res.exists || !res.state) return { ok: false, message: "No disk backup was found yet. Finish a practice session first." };
          self.state = merge(fresh(), res.state);
          self.normalizeState();
          self.saveLocalOnly();
          self.remote.savedAt = res.savedAt || null;
          return { ok: true, savedAt: res.savedAt || null };
        })
        .catch(function (e) {
          return { ok: false, message: e && e.message ? e.message : "Could not read the disk backup." };
        });
    },

    saveSoon: function () {
      clearTimeout(this._saveTimer);
      this._saveTimer = setTimeout(() => { this._saveTimer = null; this.save(); }, 250);
    },

    reset: function () {
      this.state = fresh();
      this.save();
    },

    touch: function (n) {
      const t = U.today();
      if (this.state.studyDays.indexOf(t) === -1) this.state.studyDays.push(t);
      this.state.activity[t] = (this.state.activity[t] || 0) + (n || 1);
      this.saveSoon();
    },

    streak: function () {
      const days = this.state.studyDays || [];
      const set = {};
      days.forEach((d) => { set[d] = true; });
      let cursor = U.today();
      if (!set[cursor]) cursor = U.addDays(cursor, -1);
      let n = 0;
      while (set[cursor]) { n++; cursor = U.addDays(cursor, -1); }
      return n;
    },

    activityFor: function (iso) {
      return this.state.activity[iso] || 0;
    },

    lesson: function (id) {
      return this.state.lessons[id] || { read: false, bookmark: false, note: "" };
    },

    setLesson: function (id, patch) {
      const cur = this.lesson(id);
      this.state.lessons[id] = Object.assign({}, cur, patch);
      this.saveSoon();
    },

    markLesson: function (id, read) {
      this.setLesson(id, { read: !!read, readAt: read ? U.today() : null });
      if (read) this.touch(2);
    },

    toggleBookmark: function (id) {
      const cur = this.lesson(id);
      this.setLesson(id, { bookmark: !cur.bookmark });
      return !cur.bookmark;
    },

    setNote: function (id, note) {
      this.setLesson(id, { note: note });
    },

    question: function (id) {
      return this.state.questions[id] || { attempts: 0, correct: 0, last: null, lastCorrect: null };
    },

    recordAnswer: function (q, isCorrect) {
      const cur = this.question(q.id);
      cur.attempts += 1;
      if (isCorrect) cur.correct += 1;
      cur.last = new Date().toISOString();
      cur.lastCorrect = !!isCorrect;
      cur.domain = q.domain;
      cur.task = q.task;
      this.state.questions[q.id] = cur;
      this.touch(1);
      this.saveSoon();
    },

    recordSession: function (s) {
      s.id = s.id || U.uid();
      s.at = s.at || new Date().toISOString();
      this.state.sessions.unshift(s);
      if (this.state.sessions.length > 200) this.state.sessions.length = 200;
      this.touch(2);
      this.saveSoon();
    },

    recordExam: function (e) {
      e.id = e.id || U.uid();
      e.at = e.at || new Date().toISOString();
      this.state.exams.unshift(e);
      if (this.state.exams.length > 60) this.state.exams.length = 60;
      this.touch(3);
      this.saveSoon();
    },

    lessonTotals: function () {
      const all = (window.Data ? Data.lessons : []);
      const done = all.filter((l) => this.lesson(l.id).read).length;
      return { done: done, total: all.length };
    },

    cardTotals: function () {
      const cards = (window.Data ? Data.flashcards : []);
      let seen = 0, mature = 0, due = 0;
      const today = U.today();
      cards.forEach((c) => {
        const s = this.state.cards[c.id];
        if (s) {
          seen++;
          if (s.interval >= 21) mature++;
          if (s.due && s.due <= today) due++;
        }
      });
      return { total: cards.length, seen: seen, mature: mature, due: due, fresh: cards.length - seen };
    },

    mockBest: function (kind) {
      const exams = this.state.exams.filter((e) => !kind || e.kind === kind);
      if (!exams.length) return null;
      let best = exams[0];
      exams.forEach((e) => { if (e.pct > best.pct) best = e; });
      return best;
    },

    domainStats: function (domainId) {
      const lessons = (window.Data ? Data.lessons.filter((l) => l.domain === domainId) : []);
      const done = lessons.filter((l) => this.lesson(l.id).read).length;
      const cards = (window.Data ? Data.flashcards.filter((c) => c.domain === domainId) : []);
      let mature = 0;
      cards.forEach((c) => { const s = this.state.cards[c.id]; if (s && s.interval >= 21) mature++; });
      let attempts = 0, correct = 0;
      Object.keys(this.state.questions).forEach((id) => {
        const st = this.state.questions[id];
        if (st.domain === domainId) { attempts += st.attempts; correct += st.correct; }
      });
      const acc = attempts ? correct / attempts : 0;
      const accScore = acc * (attempts / (attempts + 10));
      const cov = lessons.length ? done / lessons.length : 0;
      const cardM = cards.length ? mature / cards.length : 0;
      const exams = this.state.exams.filter((e) => e.byDomain && e.byDomain[domainId] && e.kind === "full");
      let examAcc = null;
      if (exams.length) examAcc = exams[0].byDomain[domainId].correct / Math.max(1, exams[0].byDomain[domainId].total);
      let mastery;
      if (examAcc == null) {
        mastery = 0.60 * accScore + 0.25 * cov + 0.15 * cardM;
      } else {
        mastery = 0.40 * accScore + 0.20 * cov + 0.15 * cardM + 0.25 * examAcc;
      }
      return {
        id: domainId,
        attempts: attempts,
        correct: correct,
        accuracy: acc,
        lessonsDone: done,
        lessonsTotal: lessons.length,
        cardsMature: mature,
        cardsTotal: cards.length,
        examAcc: examAcc,
        coverage: cov,
        mastery: Math.round(mastery * 100)
      };
    },

    taskStats: function () {
      const map = {};
      (window.Data ? Data.tasks : []).forEach((t) => {
        map[t.id] = { task: t, attempts: 0, correct: 0 };
      });
      Object.keys(this.state.questions).forEach((id) => {
        const st = this.state.questions[id];
        if (st.task && map[st.task]) {
          map[st.task].attempts += st.attempts;
          map[st.task].correct += st.correct;
        }
      });
      return Object.values(map).map((x) => ({
        id: x.task.id,
        domain: x.task.domain,
        title: x.task.title,
        attempts: x.attempts,
        correct: x.correct,
        accuracy: x.attempts ? x.correct / x.attempts : 0
      }));
    },

    stats: function () {
      const lt = this.lessonTotals();
      let attempts = 0, correct = 0;
      Object.keys(this.state.questions).forEach((id) => {
        const st = this.state.questions[id];
        attempts += st.attempts;
        correct += st.correct;
      });
      const accuracy = attempts ? correct / attempts : 0;
      const accuracyScore = accuracy * (attempts / (attempts + 10));
      const coverage = lt.total ? lt.done / lt.total : 0;
      const cards = this.cardTotals();
      const cardM = cards.total ? cards.mature / cards.total : 0;
      const best = this.mockBest("full");
      const mockPct = best ? best.pct / 100 : 0;
      const readiness = Math.round(100 * (coverage * 0.20 + accuracyScore * 0.40 + mockPct * 0.25 + cardM * 0.15));
      let label = "Starting out";
      if (readiness >= 85) label = "Strong";
      else if (readiness >= 75) label = "Exam ready";
      else if (readiness >= 60) label = "On track";
      else if (readiness >= 40) label = "Building";
      return {
        readiness: U.clamp(readiness, 0, 100),
        label: label,
        coverage: coverage,
        lessonsDone: lt.done,
        lessonsTotal: lt.total,
        attempts: attempts,
        correct: correct,
        accuracy: accuracy,
        accuracyScore: accuracyScore,
        cards: cards,
        cardMaturity: cardM,
        mockPct: mockPct,
        mockBest: best,
        streak: this.streak(),
        domains: {
          people: this.domainStats("people"),
          process: this.domainStats("process"),
          business: this.domainStats("business")
        },
        tasks: this.taskStats()
      };
    },

    weakTasks: function (limit) {
      const stats = this.taskStats();
      return stats
        .filter((t) => t.attempts >= 3)
        .sort((a, b) => a.accuracy - b.accuracy)
        .slice(0, limit || 6);
    },

    exportJSON: function () {
      return JSON.stringify({
        app: "PMP Trainer",
        exportedAt: new Date().toISOString(),
        version: this.state.version,
        state: this.state
      }, null, 2);
    },

    importJSON: function (text) {
      let parsed;
      try { parsed = JSON.parse(text); } catch (e) { throw new Error("That file is not valid JSON."); }
      const incoming = parsed && parsed.state ? parsed.state : parsed;
      if (!incoming || typeof incoming !== "object" || !incoming.profile) {
        throw new Error("That does not look like a PMP Trainer backup.");
      }
      this.state = merge(fresh(), incoming);
      this.normalizeState();
      this.save();
      return true;
    }
  };

  window.Store = Store;
})();
