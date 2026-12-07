/* global window, U */
(function () {
  "use strict";

  const Charts = {
    donut: function (pct, opts) {
      opts = opts || {};
      const size = opts.size || 150;
      const sw = opts.stroke || 12;
      const r = (size - sw) / 2;
      const c = 2 * Math.PI * r;
      const value = U.clamp(pct, 0, 100);
      const dash = (value / 100) * c;
      const color = opts.color || "var(--accent)";
      const label = opts.label != null ? opts.label : value + "%";
      const sub = opts.sub || "";
      return '' +
        '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + U.esc(label) + '">' +
        '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--panel-3)" stroke-width="' + sw + '"/>' +
        '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-dasharray="' + dash + ' ' + c + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' +
        '<text x="50%" y="' + (sub ? "47%" : "52%") + '" text-anchor="middle" dominant-baseline="middle" font-size="' + (size * 0.2) + '" font-weight="800" fill="var(--text)" font-family="Segoe UI,system-ui,sans-serif">' + U.esc(label) + "</text>" +
        (sub ? '<text x="50%" y="63%" text-anchor="middle" dominant-baseline="middle" font-size="' + (size * 0.075) + '" fill="var(--muted)" font-family="Segoe UI,system-ui,sans-serif">' + U.esc(sub) + "</text>" : "") +
        "</svg>";
    },

    radar: function (labels, values, opts) {
      opts = opts || {};
      const size = opts.size || 270;
      const cx = size / 2, cy = size / 2;
      const R = size * 0.33;
      const n = labels.length;
      const angle = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
      const point = (i, v) => {
        const rad = (U.clamp(v, 0, 100) / 100) * R;
        return [cx + Math.cos(angle(i)) * rad, cy + Math.sin(angle(i)) * rad];
      };
      let h = '<svg width="100%" viewBox="0 0 ' + size + " " + size + '" role="img" aria-label="Domain mastery radar">';
      [0.25, 0.5, 0.75, 1].forEach((ring) => {
        const pts = labels.map((_, i) => point(i, ring * 100).join(",")).join(" ");
        h += '<polygon points="' + pts + '" fill="none" stroke="var(--line)" stroke-width="1"' + (ring === 1 ? ' stroke-opacity=".9"' : ' stroke-opacity=".5"') + "/>";
      });
      labels.forEach((lab, i) => {
        const p = point(i, 100);
        h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0] + '" y2="' + p[1] + '" stroke="var(--line)" stroke-width="1" stroke-opacity=".55"/>';
        const lp = point(i, 118);
        const anchor = Math.abs(lp[0] - cx) < 12 ? "middle" : lp[0] > cx ? "start" : "end";
        h += '<text x="' + lp[0] + '" y="' + (lp[1] + 3) + '" text-anchor="' + anchor + '" class="radar-label">' + U.esc(lab) + "</text>";
      });
      const pts = labels.map((_, i) => point(i, values[i] || 0).join(",")).join(" ");
      h += '<polygon points="' + pts + '" fill="var(--accent)" fill-opacity=".20" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>';
      labels.forEach((_, i) => {
        const p = point(i, values[i] || 0);
        h += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.4" fill="var(--accent)"/>';
      });
      h += "</svg>";
      return h;
    },

    bars: function (items) {
      return items.map((it) => {
        const v = U.clamp(Math.round(it.value), 0, 100);
        return '<div class="bar-row"><span class="lab" title="' + U.esc(it.label) + '">' + U.esc(it.label) + '</span>' +
          '<span class="bar-track"><span class="bar-fill" style="width:' + v + "%;background:" + (it.color || "var(--accent)") + '"></span></span>' +
          '<span class="num">' + (it.text != null ? U.esc(it.text) : v + "%") + "</span></div>";
      }).join("");
    },

    spark: function (values, w, h, color) {
      w = w || 220; h = h || 52;
      if (!values.length) return '<div class="dim tiny">No data yet</div>';
      const max = Math.max.apply(null, values.concat([1]));
      const min = Math.min.apply(null, values.concat([0]));
      const span = Math.max(1, max - min);
      const pts = values.map((v, i) => {
        const x = (i / Math.max(1, values.length - 1)) * (w - 6) + 3;
        const y = h - 4 - ((v - min) / span) * (h - 10);
        return x.toFixed(1) + "," + y.toFixed(1);
      }).join(" ");
      return '<svg width="100%" viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" aria-hidden="true">' +
        '<polyline points="' + pts + '" fill="none" stroke="' + (color || "var(--accent)") + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>';
    },

    heat: function (activity, weeks) {
      weeks = weeks || 13;
      const total = weeks * 7;
      const end = U.today();
      let h = '<div class="heat">';
      for (let i = total - 1; i >= 0; i--) {
        const iso = U.addDays(end, -i);
        const n = activity[iso] || 0;
        const level = n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : 3;
        h += '<i data-v="' + level + '" title="' + iso + ": " + n + ' actions"></i>';
      }
      h += "</div>";
      h += '<div class="heat-legend"><span>Less</span><i style="width:9px;height:9px;border-radius:2px;background:var(--panel-3);display:inline-block"></i><i style="width:9px;height:9px;border-radius:2px;background:color-mix(in srgb,var(--accent) 30%,var(--panel-3));display:inline-block"></i><i style="width:9px;height:9px;border-radius:2px;background:color-mix(in srgb,var(--accent) 60%,var(--panel-3));display:inline-block"></i><i style="width:9px;height:9px;border-radius:2px;background:var(--accent);display:inline-block"></i><span>More</span></div>';
      return h;
    }
  };

  window.Charts = Charts;
})();
