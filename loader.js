/*
 * Emmaus Connection Co: site code loader.
 * Squarespace's Code Injection loads this file on every page.
 *
 * Everyone gets live/.  Your browser gets preview/ instead when you turn preview on:
 *   turn ON:  open any page with ?preview   e.g. https://www.emmausconnectionco.com/?preview
 *   turn OFF: open any page with ?live, or tap the PREVIEW badge
 * Preview stays on in that browser as you click around, and nobody else sees it.
 *
 * Changes to this file reach every visitor at once (there is no preview of the loader),
 * so keep it small and change it rarely.
 */
(function () {
  var BASE = "https://debdn2.github.io/emmaus-site/";
  var KEY = "emmausPreview";
  var preview = false;

  try {
    var q = new URLSearchParams(window.location.search);
    if (q.has("preview")) window.localStorage.setItem(KEY, "1");
    if (q.has("live")) window.localStorage.removeItem(KEY);
    preview = window.localStorage.getItem(KEY) === "1";
  } catch (e) {
    // Storage blocked (private mode, etc.): preview only for this one page view.
    try { preview = new URLSearchParams(window.location.search).has("preview"); } catch (e2) {}
  }

  var channel = preview ? "preview" : "live";
  var bust = preview ? "?t=" + Date.now() : ""; // preview always fetches the newest push
  window.EMMAUS_CHANNEL = channel;

  if (preview) {
    // Swap the live stylesheet for the preview one; drop live only once preview has loaded.
    var liveCss = document.querySelector('link[href^="' + BASE + 'live/site.css"]');
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = BASE + "preview/site.css" + bust;
    css.onload = function () {
      if (liveCss && liveCss.parentNode) liveCss.parentNode.removeChild(liveCss);
    };
    document.head.appendChild(css);
  }

  var js = document.createElement("script");
  js.src = BASE + channel + "/site.js" + bust;
  document.head.appendChild(js);

  if (preview) {
    var badge = function () {
      var a = document.createElement("a");
      a.href = window.location.pathname + "?live";
      a.textContent = "PREVIEW · tap to exit";
      a.setAttribute("style",
        "position:fixed;left:12px;bottom:12px;z-index:2147483647;" +
        "background:#2f3a35;color:#fff;font:600 12px/1 system-ui,sans-serif;" +
        "letter-spacing:.06em;padding:10px 14px;border-radius:999px;" +
        "text-decoration:none;box-shadow:0 2px 10px rgba(0,0,0,.25)");
      document.body.appendChild(a);
    };
    if (document.body) badge();
    else document.addEventListener("DOMContentLoaded", badge);
  }
})();
