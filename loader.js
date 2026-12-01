/*
 * Emmaus Connection Co: site code loader.
 * Squarespace's Code Injection loads this file on every page.
 *
 * Everyone gets live/. A browser can switch, and it stays switched as you click around:
 *   ?preview   the next version (preview/), to check changes before they go live
 *   ?original  the site with none of our changes, to compare
 *   ?live      back to what everyone sees
 * Tapping the badge in the corner also goes back to live. Nobody else is affected.
 *
 * Changes to this file reach every visitor at once (there is no preview of the loader),
 * so keep it small and change it rarely.
 */
(function () {
  var BASE = "https://debdn2.github.io/emmaus-site/";
  var KEY = "emmausMode";
  var mode = "live";

  try {
    var q = new URLSearchParams(window.location.search);
    if (q.has("live")) window.localStorage.removeItem(KEY);
    if (q.has("preview")) window.localStorage.setItem(KEY, "preview");
    if (q.has("original")) window.localStorage.setItem(KEY, "original");
    window.localStorage.removeItem("emmausPreview"); // older key
    var saved = window.localStorage.getItem(KEY);
    if (saved === "preview" || saved === "original") mode = saved;
  } catch (e) {
    // Storage blocked (private mode, etc.): honour the address for this page view only.
    try {
      var q2 = new URLSearchParams(window.location.search);
      if (q2.has("preview")) mode = "preview";
      if (q2.has("original")) mode = "original";
    } catch (e2) {}
  }

  window.EMMAUS_CHANNEL = mode;
  var liveCss = document.querySelector('link[href^="' + BASE + 'live/site.css"]');

  if (mode === "original") {
    if (liveCss && liveCss.parentNode) liveCss.parentNode.removeChild(liveCss);
  } else {
    var bust = mode === "preview" ? "?t=" + Date.now() : ""; // preview always fetches the newest push
    if (mode === "preview") {
      var css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = BASE + "preview/site.css" + bust;
      css.onload = function () {
        if (liveCss && liveCss.parentNode) liveCss.parentNode.removeChild(liveCss);
      };
      document.head.appendChild(css);
    }
    var js = document.createElement("script");
    js.src = BASE + mode + "/site.js" + bust;
    document.head.appendChild(js);
  }

  if (mode !== "live") {
    var badge = function () {
      var a = document.createElement("a");
      a.href = window.location.pathname + "?live";
      a.textContent = (mode === "preview" ? "PREVIEW" : "ORIGINAL SITE") + " · tap to exit";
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
