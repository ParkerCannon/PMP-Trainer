/* global window, Store, Data, U */
(function () {
  "use strict";

  const SRS = {
    state: function (id) {
      return Store.state.cards[id] || null;
    },

    ensure: function (id) {
      if (!Store.state.cards[id]) {
        Store.state.cards[id] = { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: U.today(), last: null };
      }
      return Store.state.cards[id];
    },

    grade: function (id, g) {
      const s = this.ensure(id);
      const today = U.today();
      if (g === 0) {
        s.reps = 0;
        s.interval = 0;
        s.ease = Math.max(1.3, s.ease - 0.2);
        s.lapses += 1;
        s.due = today;
      } else {
        if (g === 1) s.ease = Math.max(1.3, s.ease - 0.15);
        if (g === 3) s.ease = Math.min(3.2, s.ease + 0.15);
        if (s.reps === 0) s.interval = 1;
        else if (s.reps === 1) s.interval = 3;
        else {
          let mult = s.ease;
          if (g === 1) mult = 1.2;
          if (g === 3) mult = s.ease * 1.15;
          s.interval = Math.max(2, Math.round(s.interval * mult));
        }
        s.reps += 1;
        s.due = U.addDays(today, s.interval);
      }
      s.last = today;
      s.gradedAt = new Date().toISOString();
      Store.touch(1);
      Store.saveSoon();
      return s;
    },

    nextInterval: function (id, g) {
      const s = Store.state.cards[id] || { ease: 2.5, interval: 0, reps: 0, lapses: 0 };
      if (g === 0) return "Again";
      if (s.reps === 0) return g === 1 ? "1d" : g === 2 ? "1d" : "3d";
      if (s.reps === 1) return g === 1 ? "2d" : g === 2 ? "3d" : "5d";
      let mult = s.ease;
      if (g === 1) mult = 1.2;
      if (g === 3) mult = s.ease * 1.15;
      const days = Math.max(2, Math.round(s.interval * mult));
      if (days >= 30) return Math.round(days / 30) + "mo";
      return days + "d";
    },

    stats: function (domain) {
      const cards = Data.flashcards.filter((c) => !domain || c.domain === domain);
      const today = U.today();
      let seen = 0, due = 0, mature = 0;
      cards.forEach((c) => {
        const s = Store.state.cards[c.id];
        if (s) {
          seen++;
          if (s.due && s.due <= today) due++;
          if (s.interval >= 21) mature++;
        }
      });
      return { total: cards.length, seen: seen, due: due, mature: mature, fresh: cards.length - seen };
    },

    queue: function (domain, limit) {
      const today = U.today();
      const cards = Data.flashcards.filter((c) => !domain || c.domain === domain);
      const due = [], fresh = [];
      cards.forEach((c) => {
        const s = Store.state.cards[c.id];
        if (!s) fresh.push(c);
        else if (s.due && s.due <= today) due.push(c);
      });
      due.sort((a, b) => String(Store.state.cards[a.id].due).localeCompare(String(Store.state.cards[b.id].due)));
      const maxNew = Store.state.profile.dailyNewCards || 15;
      let picked = due.concat(fresh.slice(0, maxNew));
      if (!picked.length && cards.length) picked = U.sample(cards, Math.min(10, cards.length));
      picked = picked.slice(0, limit || 40);
      return U.shuffle(picked);
    }
  };

  window.SRS = SRS;
})();
