/* global window, PMP_META, PMP_LESSONS, PMP_QUESTIONS, PMP_FLASHCARDS */
(function () {
  "use strict";

  const Data = {
    meta: null,
    lessons: [],
    questions: [],
    flashcards: [],
    tasks: [],
    domains: [],
    lessonById: {},
    questionById: {},
    taskById: {},
    domainById: {},

    init: function () {
      this.meta = window.PMP_META || { domains: [], tasks: [], exam: {} };
      this.domains = (this.meta.domains || []).slice();
      this.tasks = (this.meta.tasks || []).slice();
      this.lessons = (window.PMP_LESSONS || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
      this.questions = (window.PMP_QUESTIONS || []).slice();
      this.flashcards = (window.PMP_FLASHCARDS || []).slice();

      this.domains.forEach((d) => { this.domainById[d.id] = d; });
      this.tasks.forEach((t) => { this.taskById[t.id] = t; });
      this.lessons.forEach((l) => { this.lessonById[l.id] = l; });
      this.questions.forEach((q) => { this.questionById[q.id] = q; });

      this.questions.forEach((q) => {
        if (!q.ref) {
          const t = this.taskById[q.task];
          q.ref = t ? (this.domainById[q.domain] ? this.domainById[q.domain].name : q.domain) + " · Task " + t.num + ": " + t.title : "";
        }
      });
      this.lessons.forEach((l) => {
        if (!l.task) return;
        const t = this.taskById[l.task];
        l.taskTitle = t ? t.title : "";
      });
      return this;
    },

    domain: function (id) { return this.domainById[id] || { id: id, name: id, short: id, weight: 0, color: "var(--muted)" }; },
    task: function (id) { return this.taskById[id] || null; },
    lesson: function (id) { return this.lessonById[id] || null; },

    lessonsFor: function (domain) {
      return this.lessons.filter((l) => !domain || l.domain === domain);
    },

    lessonForTask: function (taskId) {
      return this.lessons.find((l) => l.task === taskId) || null;
    },

    questionsFor: function (opts) {
      opts = opts || {};
      return this.questions.filter((q) => {
        if (opts.domain && q.domain !== opts.domain) return false;
        if (opts.task && q.task !== opts.task) return false;
        if (opts.approach && opts.approach !== "any" && q.approach !== opts.approach && q.approach !== "any") return false;
        if (opts.difficulty && q.difficulty !== opts.difficulty) return false;
        if (opts.type && q.type !== opts.type) return false;
        if (opts.exclude && opts.exclude[q.id]) return false;
        return true;
      });
    },

    tasksFor: function (domain) {
      return this.tasks.filter((t) => t.domain === domain);
    },

    modulesFor: function (domain) {
      return this.lessons.filter((l) => l.domain === domain);
    },

    domainCounts: function () {
      const out = {};
      this.domains.forEach((d) => { out[d.id] = { lessons: 0, questions: 0, cards: 0 }; });
      this.lessons.forEach((l) => { if (out[l.domain]) out[l.domain].lessons++; });
      this.questions.forEach((q) => { if (out[q.domain]) out[q.domain].questions++; });
      this.flashcards.forEach((c) => { if (out[c.domain]) out[c.domain].cards++; });
      return out;
    },

    validate: function () {
      const issues = [];
      const seen = {};
      this.lessons.forEach((l) => {
        if (!l.id) issues.push("Lesson without id: " + (l.title || "?"));
        if (seen["L" + l.id]) issues.push("Duplicate lesson id: " + l.id);
        seen["L" + l.id] = true;
        if (!l.title) issues.push("Lesson " + l.id + " has no title");
        if (!l.domain) issues.push("Lesson " + l.id + " has no domain");
        if (!Array.isArray(l.sections) || !l.sections.length) issues.push("Lesson " + l.id + " has no sections");
      });
      const seenQ = {};
      this.questions.forEach((q) => {
        if (!q.id) issues.push("Question without id: " + (q.stem || "?").slice(0, 40));
        if (seenQ[q.id]) issues.push("Duplicate question id: " + q.id);
        seenQ[q.id] = true;
        if (!this.domainById[q.domain]) issues.push(q.id + ": unknown domain " + q.domain);
        if (q.task && !this.taskById[q.task]) issues.push(q.id + ": unknown task " + q.task);
        if (q.task && this.taskById[q.task] && this.taskById[q.task].domain !== q.domain) issues.push(q.id + ": task " + q.task + " belongs to another domain");
        if (!q.stem) issues.push(q.id + ": missing stem");
        if (!q.explanation) issues.push(q.id + ": missing explanation");
        if (q.type === "match") {
          if (!Array.isArray(q.left) || !Array.isArray(q.right)) issues.push(q.id + ": match question missing left/right");
          else if (!Array.isArray(q.correct) || q.correct.length !== q.left.length) issues.push(q.id + ": match answer length mismatch");
        } else {
          if (!Array.isArray(q.options) || q.options.length < 2) issues.push(q.id + ": needs at least 2 options");
          if (!Array.isArray(q.correct) || !q.correct.length) issues.push(q.id + ": missing correct answer");
          q.correct.forEach((i) => {
            if (i < 0 || i >= (q.options || []).length) issues.push(q.id + ": correct index out of range");
          });
          if ((q.type === "single" || !q.type) && q.correct.length !== 1) issues.push(q.id + ": single-response with " + q.correct.length + " correct answers");
        }
      });
      const seenF = {};
      this.flashcards.forEach((c) => {
        if (!c.id) issues.push("Flashcard without id");
        if (seenF[c.id]) issues.push("Duplicate flashcard id: " + c.id);
        seenF[c.id] = true;
        if (!c.front || !c.back) issues.push("Flashcard " + c.id + " missing front/back");
      });
      this.tasks.forEach((t) => {
        if (!this.lessonForTask(t.id)) issues.push("No lesson for task " + t.id + " (" + t.title + ")");
        if (!this.questions.some((q) => q.task === t.id)) issues.push("No questions for task " + t.id + " (" + t.title + ")");
      });
      return issues;
    }
  };

  window.Data = Data;
})();
