/* Data collection helpers. Content files call L(), Q() and F(). */
(function () {
  "use strict";
  window.PMP_LESSONS = window.PMP_LESSONS || [];
  window.PMP_QUESTIONS = window.PMP_QUESTIONS || [];
  window.PMP_FLASHCARDS = window.PMP_FLASHCARDS || [];
  window.PMP_GLOSSARY = window.PMP_GLOSSARY || [];
  window.PMP_FORMULAS = window.PMP_FORMULAS || [];

  window.L = function (lesson) {
    window.PMP_LESSONS.push(lesson);
    return lesson;
  };

  // Compact question helper. Keys:
  // id, d(domain), t(task), a(approach), diff(1-3), type, s(scenario), stem,
  // o(options), c(correct indices), e(explanation), n(option notes), r(reference)
  window.Q = function (x) {
    const q = {
      id: x.id,
      domain: x.d,
      task: x.t || null,
      approach: x.a || "any",
      difficulty: x.diff || 2,
      type: x.type || "single",
      scenario: x.s || null,
      stem: x.stem,
      options: x.o || [],
      correct: (x.c || []).slice(),
      explanation: x.e || "",
      notes: x.n || [],
      ref: x.r || "",
      left: x.left || null,
      right: x.right || null
    };
    window.PMP_QUESTIONS.push(q);
    return q;
  };

  window.F = function (d, t, front, back, tags) {
    window.PMP_FLASHCARDS.push({
      id: "fc_" + (window.PMP_FLASHCARDS.length + 1),
      domain: d, task: t || null, front: front, back: back, tags: tags || []
    });
  };

  window.G = function (term, def, tags) {
    window.PMP_GLOSSARY.push({ term: term, def: def, tags: tags || [] });
  };

  window.FM = function (name, eq, desc, example) {
    window.PMP_FORMULAS.push({ name: name, eq: eq, desc: desc, example: example || "" });
  };
})();
