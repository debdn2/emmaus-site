// Add a wave at the bottom of each section whose next section has a different background colour.
// Skips sections that already have Squarespace's own divider, hidden sections, and same-colour pairs.
EMM.ready(function () {
  var main = document.querySelector("main") || document.body;
  var sections = Array.prototype.filter.call(main.querySelectorAll("section.page-section"), function (s) {
    return !s.closest("footer") && !s.parentElement.closest("section.page-section") && getComputedStyle(s).display !== "none";
  });
  var bgOf = function (s) {
    var bg = s.querySelector(".section-background");
    var c = bg ? getComputedStyle(bg).backgroundColor : "";
    if (!c || c === "transparent" || c === "rgba(0, 0, 0, 0)") c = getComputedStyle(s).backgroundColor;
    return c && c !== "rgba(0, 0, 0, 0)" ? c : null;
  };
  var hasImage = function (s) {
    var bg = s.querySelector(".section-background");
    return !!(bg && bg.querySelector("img, video"));
  };
  var line = getComputedStyle(document.documentElement).getPropertyValue("--black-hsl").trim();
  var stroke = line ? "hsl(" + line + ")" : "#333a35";
  var path = "M0,22 C180,6 360,6 540,22 S900,38 1080,22 S1260,6 1440,22";
  for (var i = 0; i < sections.length - 1; i++) {
    var s = sections[i], next = sections[i + 1];
    if (s.classList.contains("has-section-divider") || s.querySelector(":scope > .emm-wave")) continue;
    var fill = bgOf(next);
    if (!fill || hasImage(next)) continue;
    if (!hasImage(s) && bgOf(s) === fill) continue;
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 1440 40");
    svg.setAttribute("preserveAspectRatio", "none");
    var shape = document.createElementNS(ns, "path");
    shape.setAttribute("d", path + " L1440,40 L0,40 Z");
    shape.setAttribute("fill", fill);
    var edge = document.createElementNS(ns, "path");
    edge.setAttribute("d", path);
    edge.setAttribute("fill", "none");
    edge.setAttribute("stroke", stroke);
    edge.setAttribute("stroke-width", "2");
    edge.setAttribute("vector-effect", "non-scaling-stroke");
    svg.appendChild(shape);
    svg.appendChild(edge);
    var wrap = document.createElement("div");
    wrap.className = "emm-wave";
    wrap.setAttribute("aria-hidden", "true");
    wrap.appendChild(svg);
    s.classList.add("emm-wave-host");
    next.classList.add("emm-wave-next");
    s.appendChild(wrap);
  }
});
