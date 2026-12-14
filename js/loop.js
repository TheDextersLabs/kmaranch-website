/* KMA RANCH — interactive closed-loop diagram.
   Station text lives in js/data.js (KMA.loop). */
(function () {
  "use strict";
  var KMA = window.KMA || {};
  var NS = "http://www.w3.org/2000/svg";

  var ICONS = {
    bee: "M12 8c-3 0-5 2.5-5 6s2 5 5 5 5-1.5 5-5-2-6-5-6z M7.5 13h9 M8 16h8 M12 8c-1.5-3-5.5-3.5-6-1 M12 8c1.5-3 5.5-3.5 6-1",
    soap: "M3 11h13v8H3z M3 11l3-3h13l-3 3 M16 19l3-3V8 M19 3.5a1.2 1.2 0 1 0 .01 0 M15 5a.8.8 0 1 0 .01 0",
    pig: "M4 12a8 6.5 0 1 0 16 0a8 6.5 0 1 0-16 0 M10 13h4v3h-4z M7 7 5 3.5 M17 7l2-3.5 M9 10.5h.01 M15 10.5h.01",
    sprout: "M12 20v-8 M12 12C12 8 9 6 5 6c0 4 3 6 7 6z M12 14c0-3 3-5 7-5 0 3-3 5-7 5z M4 20h16",
    sun: "M12 7a3.5 3.5 0 1 0 .01 0 M12 2v2 M5 5l1.5 1.5 M19 5l-1.5 1.5 M2.5 11h2 M19.5 11h2 M3 17h18 M6 20.5h12",
    grapes: "M12 2v3 M12 5l3-2 M9 8a2 2 0 1 0 .01 0 M15 8a2 2 0 1 0 .01 0 M12 11a2 2 0 1 0 .01 0 M8 12a2 2 0 1 0 .01 0 M16 12a2 2 0 1 0 .01 0 M10 15.5a2 2 0 1 0 .01 0 M14 15.5a2 2 0 1 0 .01 0 M12 19a2 2 0 1 0 .01 0",
    goat: "M8 6 5 2.5 M16 6l3-3.5 M7 9c0 6 2 10 5 10s5-4 5-10c0-2-2-3-5-3S7 7 7 9z M10 11.5h.01 M14 11.5h.01 M12 19v2.5",
    cow: "M5 8 2 5.5 M19 8l3-2.5 M6 8h12v6a6 5 0 0 1-12 0z M9 16.5h6 M10 11h.01 M14 11h.01",
    mushroom: "M3.5 12a8.5 6.5 0 0 1 17 0z M10 12v7h4v-7 M2.5 20.5h19"
  };

  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(n);
    return n;
  }

  function build(root) {
    var mode = root.getAttribute("data-loop");          // "full" or "short"
    var stations = (KMA.loop || {})[mode] || [];
    var n = stations.length;
    if (!n) return;

    var ringHost = root.querySelector(".loop__ring");
    var panel = root.querySelector("[data-loop-panel]");
    var caption = root.querySelector("[data-loop-caption]");
    var playBtn = root.querySelector("[data-loop-play]");

    var size = 600, c = size / 2, R = mode === "full" ? 215 : 190, r = mode === "full" ? 44 : 52;
    var svg = el("svg", { viewBox: "-110 -30 820 680", role: "group", "aria-label": "The KMA Ranch closed loop" }, ringHost);
    var defs = el("defs", {}, svg);
    var marker = el("marker", { id: "arrow-" + mode, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0 0 10 5 0 10z", fill: "#B5653A" }, marker);

    // center label
    var centerText = el("text", { x: c, y: c - 6, "text-anchor": "middle", "font-family": "Rye, serif", "font-size": "30", fill: "#8B2E1F" }, svg);
    centerText.textContent = "KMA";
    var centerSub = el("text", { x: c, y: c + 22, "text-anchor": "middle", "font-family": "Oswald, sans-serif", "font-size": "14", "letter-spacing": "2", fill: "#2B2622" }, svg);
    centerSub.textContent = "NOTHING BROUGHT IN";

    var angle = function (i) { return (-90 + (360 / n) * i) * Math.PI / 180; };
    var arcs = [], nodes = [];
    var gap = (r + 10) / R; // radians to leave around each station

    stations.forEach(function (s, i) {
      var a1 = angle(i) + gap, a2 = angle((i + 1) % n) - gap;
      if (a2 < a1) a2 += Math.PI * 2;
      var x1 = c + R * Math.cos(a1), y1 = c + R * Math.sin(a1);
      var x2 = c + R * Math.cos(a2), y2 = c + R * Math.sin(a2);
      arcs.push(el("path", { d: "M" + x1 + " " + y1 + " A" + R + " " + R + " 0 0 1 " + x2 + " " + y2, class: "loop__arc", "marker-end": "url(#arrow-" + mode + ")" }, svg));
    });

    stations.forEach(function (s, i) {
      var x = c + R * Math.cos(angle(i)), y = c + R * Math.sin(angle(i));
      var g = el("g", { class: "loop__station", tabindex: "0", role: "button", "aria-label": s.label }, svg);
      el("circle", { cx: x, cy: y, r: r }, g);
      var scale = mode === "full" ? 1.6 : 1.9;
      el("path", { d: ICONS[s.icon] || ICONS.sprout, class: "loop__icon", transform: "translate(" + (x - 12 * scale) + " " + (y - 12 * scale) + ") scale(" + scale + ")", "stroke-width": 2 / scale * 1.3 }, g);
      // label outside the ring
      var lx = c + (R + r + 26) * Math.cos(angle(i));
      var ly = c + (R + r + 26) * Math.sin(angle(i)) + 5;
      var anchor = Math.abs(Math.cos(angle(i))) < 0.3 ? "middle" : (Math.cos(angle(i)) > 0 ? "start" : "end");
      var t = el("text", { x: lx, y: ly, "text-anchor": anchor }, g);
      t.textContent = s.label.toUpperCase();
      nodes.push(g);
      g.addEventListener("click", function () { stop(); select(i); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); stop(); select(i); }
      });
    });

    var current = 0, timer = null;
    function select(i) {
      current = i;
      nodes.forEach(function (g, j) { g.classList.toggle("is-active", i === j); g.setAttribute("aria-pressed", i === j ? "true" : "false"); });
      arcs.forEach(function (p, j) { p.classList.toggle("is-active", i === j); });
      var s = stations[i];
      if (panel) {
        panel.innerHTML = '<span class="label" style="color:#B5653A">Step ' + (i + 1) + " of " + n + "</span><h3>" + s.label + "</h3>" +
          "<dl><dt>Takes in</dt><dd>" + s.takes + "</dd><dt>Gives out</dt><dd>" + s.gives + "</dd><dt>What you can buy</dt><dd>" + s.buy + "</dd></dl>" +
          '<p style="margin-top:16px"><a class="text-link" href="store.html#' + s.store + '">Shop this part of the farm</a></p>';
      }
      if (caption) caption.innerHTML = "<strong>" + s.label + ":</strong> " + s.caption;
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      if (playBtn) playBtn.textContent = "Play the loop";
    }
    function play() {
      stop();
      timer = setInterval(function () { select((current + 1) % n); }, 4000);
      if (playBtn) playBtn.textContent = "Pause";
    }
    if (playBtn) playBtn.addEventListener("click", function () { timer ? stop() : play(); });

    select(0);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) play();
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-loop]"), build);
})();
