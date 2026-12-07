/* global window, U */
(function () {
  "use strict";
  const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];

  const QView = {
    letter: function (i) { return LETTERS[i] || String(i + 1); },

    isCorrect: function (q, ans) {
      if (!q || !ans) return false;
      if (q.type === "match") {
        if (!Array.isArray(ans) || ans.length !== (q.left || []).length) return false;
        return (q.left || []).every((_, i) => Number(ans[i]) === Number(q.correct[i]));
      }
      if (!Array.isArray(ans) || !ans.length) return false;
      const a = ans.map(Number).sort((x, y) => x - y);
      const c = (q.correct || []).map(Number).sort((x, y) => x - y);
      if (a.length !== c.length) return false;
      return a.every((v, i) => v === c[i]);
    },

    isAnswered: function (q, ans) {
      if (!ans) return false;
      if (q.type === "match") {
        return Array.isArray(ans) && ans.length === (q.left || []).length && ans.every((v) => v !== null && v !== undefined && v !== "");
      }
      return Array.isArray(ans) && ans.length > 0;
    },

    answerLabel: function (q, ans) {
      if (!QView.isAnswered(q, ans)) return "No answer";
      if (q.type === "match") {
        return (q.left || []).map((l, i) => U.esc(l) + " → " + U.esc((q.right || [])[ans[i]] || "?")).join("; ");
      }
      const idx = Array.isArray(ans) ? ans : [];
      return idx.map((i) => QView.letter(i) + ". " + U.esc(q.options[i] || "")).join("; ");
    },

    correctLabel: function (q) {
      if (q.type === "match") {
        return (q.left || []).map((l, i) => U.esc(l) + " → " + U.esc((q.right || [])[q.correct[i]] || "?")).join("; ");
      }
      return (q.correct || []).map((i) => QView.letter(i) + ". " + U.esc(q.options[i] || "")).join("; ");
    },

    html: function (q, opts) {
      opts = opts || {};
      const selected = opts.selected || [];
      const revealed = !!opts.revealed;
      const showNotes = opts.showNotes !== false;
      const isMatch = q.type === "match";

      let h = "";
      if (q.scenario) h += '<div class="scenario"><b>Scenario.</b> ' + U.esc(q.scenario) + "</div>";
      h += '<div class="q-stem">' + U.esc(q.stem) + "</div>";

      if (q.type === "multi") h += '<div class="multi-hint">Select all that apply.</div>';

      if (isMatch) {
        h += '<div class="match-list">';
        (q.left || []).forEach((left, i) => {
          const val = selected[i];
          const ok = revealed && Number(val) === Number(q.correct[i]);
          const cls = revealed ? (ok ? " correct" : " wrong") : "";
          h += '<div class="match-row' + cls + '"><div class="left">' + U.esc(left) + "</div>";
          h += '<select data-match="' + i + '"' + (revealed ? " disabled" : "") + ">";
          h += '<option value="">Select a match…</option>';
          (q.right || []).forEach((r, ri) => {
            h += '<option value="' + ri + '"' + (String(val) === String(ri) ? " selected" : "") + ">" + U.esc(r) + "</option>";
          });
          h += "</select></div>";
        });
        h += "</div>";
      } else {
        h += '<div class="options">';
        (q.options || []).forEach((opt, i) => {
          const isSel = selected.indexOf(i) !== -1;
          const isCor = (q.correct || []).indexOf(i) !== -1;
          let cls = "option";
          if (isSel) cls += " selected";
          if (revealed && isCor) cls += " correct";
          if (revealed && isSel && !isCor) cls += " wrong";
          h += '<button type="button" class="' + cls + '" data-action="pick" data-i="' + i + '"' + (revealed || opts.disabled ? " disabled" : "") + ">";
          h += '<span class="letter">' + QView.letter(i) + "</span>";
          h += "<span>" + U.esc(opt);
          if (revealed && showNotes && q.notes && q.notes[i]) {
            const noteCls = isCor ? "good" : "bad";
            h += '<span class="option-note ' + noteCls + '">' + (isCor ? "✓ " : "✕ ") + U.esc(q.notes[i]) + "</span>";
          }
          h += "</span></button>";
        });
        h += "</div>";
      }

      if (revealed) {
        const ok = QView.isCorrect(q, selected);
        h += '<div class="feedback ' + (ok ? "good" : "bad") + '">';
        h += '<div class="fb-title">' + (ok ? "✓ Correct" : "✕ Not quite") + "</div>";
        h += '<div class="fb-body">' + U.esc(q.explanation || "") + "</div>";
        if (!ok) {
          h += '<div class="fb-body mt-1"><b>Correct answer:</b> ' + QView.correctLabel(q) + "</div>";
          if (q.type !== "match" && q.notes && q.notes.length) {
            h += '<div class="fb-body mt-1">';
            (q.options || []).forEach((opt, i) => {
              if (q.notes[i]) h += "<div><b>" + QView.letter(i) + ":</b> " + U.esc(q.notes[i]) + "</div>";
            });
            h += "</div>";
          }
        }
        if (q.ref) h += '<div class="ref">' + U.esc(q.ref) + "</div>";
        h += "</div>";
      }
      return h;
    }
  };

  window.QView = QView;
})();
