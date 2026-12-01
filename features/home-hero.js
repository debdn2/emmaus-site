// Homepage hero photo: Squarespace loads a small version (about 700px wide) and stretches it across the
// screen, which looks soft. Load the full-size original she uploaded instead.
EMM.ready(function () {
  var img = document.querySelector('section[data-section-id="6ad51228786ca512845c2dfe"] .section-background img');
  if (!img) return;
  var base = (img.getAttribute("data-src") || img.getAttribute("data-image") || img.currentSrc || img.src || "").split("?")[0];
  if (!base) return;
  var full = base + "?format=2500w&emm=full"; // own address, so an older cached small copy is not reused
  var pre = new Image();
  pre.onload = function () {
    img.setAttribute("data-load", "false"); // stop Squarespace swapping it back to a smaller size
    img.removeAttribute("srcset");
    img.removeAttribute("sizes");
    img.src = full;
  };
  pre.src = full;
});
