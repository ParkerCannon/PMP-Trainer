/* global window, Store, Data, U */
(function () {
  "use strict";

  const Planner = {
    generate: function () {
      const profile = Store.state.profile;
      const hours = Math.max(2, Number(profile.hoursPerWeek) || 7);
      const today = U.today();
      let weeksCount = 10;
      let examMode = false;
      let examDate = profile.examDate || "";

      if (examDate && U.parseDate(examDate)) {
        const days = U.daysBetween(today, examDate);
        if (days >= 1) {
          weeksCount = U.clamp(Math.ceil(days / 7), 2, 26);
          examMode = true;
        } else {
          examDate = "";
        }
      }

      const learningWeeks = Math.max(1, weeksCount - (weeksCount >= 4 ? 2 : 1));
      const order = ["start", "process", "people", "business", "cross"];
      let lessons = [];
      order.forEach((d) => {
        lessons = lessons.concat(Data.lessons.filter((l) => l.domain === d));
      });
      const seen = {};
      lessons = lessons.filter((l) => { if (seen[l.id]) return false; seen[l.id] = true; return true; });

      const totalMin = lessons.reduce((s, l) => s + (l.minutes || 15), 0) || 1;
      const target = totalMin / learningWeeks;
      const chunks = [];
      let cur = [], curMin = 0;
      lessons.forEach((l, idx) => {
        if (cur.length && curMin >= target && chunks.length < learningWeeks - 1) {
          chunks.push(cur); cur = []; curMin = 0;
        }
        cur.push(l);
        curMin += l.minutes || 15;
      });
      if (cur.length) chunks.push(cur);
      while (chunks.length > learningWeeks) {
        const last = chunks.pop();
        chunks[chunks.length - 1] = chunks[chunks.length - 1].concat(last);
      }
      while (chunks.length < learningWeeks) chunks.push([]);

      const basePractice = U.clamp(Math.round(hours * 6), 10, 60);
      const weak = Store ? Store.weakTasks(3) : [];

      const weeks = [];
      for (let i = 0; i < weeksCount; i++) {
        const start = U.addDays(today, i * 7);
        const end = U.addDays(start, 6);
        const final = i >= learningWeeks;
        const isLast = i === weeksCount - 1;
        const weekLessons = chunks[i] || [];
        let focus;
        if (final) {
          focus = isLast ? "Full mock + final review" : "Half mock + weak-area repair";
        } else if (weekLessons.length) {
          const doms = [];
          weekLessons.forEach((l) => {
            const d = Data.domain(l.domain);
            if (doms.indexOf(d.short) === -1) doms.push(d.short);
          });
          focus = "Learn: " + doms.join(" + ");
        } else {
          focus = "Practice & review";
        }
        weeks.push({
          n: i + 1,
          start: start,
          end: end,
          lessons: weekLessons.map((l) => l.id),
          focus: focus,
          final: final,
          mock: final ? (isLast ? "full" : "half") : null,
          practice: final ? (isLast ? Math.max(20, Math.round(hours * 6)) : Math.round(hours * 8)) : basePractice,
          cards: Math.max(10, Math.round(hours * 2)),
          hours: final && isLast ? hours + 4 : hours,
          review: final ? weak.map((w) => ({ id: w.id, title: w.title, domain: w.domain })) : [],
          examDate: isLast ? examDate : ""
        });
      }

      return {
        weeks: weeks,
        examMode: examMode,
        examDate: examDate,
        hours: hours,
        weeksCount: weeksCount,
        learningWeeks: learningWeeks,
        totalLessons: lessons.length,
        current: this.currentIndex(weeks, today)
      };
    },

    currentIndex: function (weeks, today) {
      today = today || U.today();
      for (let i = 0; i < weeks.length; i++) {
        if (today >= weeks[i].start && today <= weeks[i].end) return i;
      }
      return today < weeks[0].start ? 0 : weeks.length - 1;
    },

    weekProgress: function (w) {
      const total = w.lessons.length;
      let done = 0;
      w.lessons.forEach((id) => { if (Store.lesson(id).read) done++; });
      let sessions = 0;
      Store.state.sessions.forEach((s) => {
        const d = String(s.at || "").slice(0, 10);
        if (d >= w.start && d <= w.end) sessions++;
      });
      let mock = null;
      Store.state.exams.forEach((e) => {
        const d = String(e.at || "").slice(0, 10);
        if (d >= w.start && d <= w.end && (!mock || e.pct > mock.pct)) mock = e;
      });
      return {
        lessonsDone: done,
        lessonsTotal: total,
        lessonPct: total ? done / total : 0,
        sessions: sessions,
        mock: mock
      };
    }
  };

  window.Planner = Planner;
})();
