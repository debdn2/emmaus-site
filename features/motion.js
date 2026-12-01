// Ease content in as it scrolls into view. Only things below the first screen are animated, so nothing
// visible on arrival disappears and comes back. Nothing happens for reduced-motion users.
EMM.ready(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Placeholders: mark our own photos as loaded so the shimmer stops.
  Array.prototype.forEach.call(document.querySelectorAll(".emm-card__media img, .emm-about__photo img"), function (img) {
    var box = img.parentNode;
    var done = function () { box.classList.add("emm-loaded"); };
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener("load", done); img.addEventListener("error", done); }
  });

  if (reduce || !("IntersectionObserver" in window)) return;
  var sel = [
    ".emm-card", ".emm-store-head", ".product-list-item", "article.blog-item", ".emm-faq",
    ".emm-about__aside", ".emm-about__text", ".emm-footer__top > *",
    "main section.page-section .fluid-engine:not(.emm-replaced) > .fe-block"
  ].join(",");
  var limit = window.innerHeight * 0.92;
  var items = Array.prototype.filter.call(document.querySelectorAll(sel), function (el) {
    var r = el.getBoundingClientRect();
    return r.height > 0 && r.top > limit;
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("emm-in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
  items.forEach(function (el) {
    var i = Array.prototype.indexOf.call(el.parentNode.children, el) % 4;
    el.style.setProperty("--emm-delay", (i * 0.08).toFixed(2) + "s");
    el.classList.add("emm-reveal");
    io.observe(el);
  });
});
