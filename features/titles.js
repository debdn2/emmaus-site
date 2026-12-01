// Browser-tab titles: two pages were both called "Store 2", one "Services2",
// and one blog post showed a literal "<br/>". (Fixing the page names in Squarespace too is better for Google.)
EMM.ready(function () {
  var fixes = { "/emmaus-at-home": "Emmaus At Home", "/services-store": "Services", "/services2": "Services" };
  var path = window.location.pathname.replace(/\/+$/, "");
  if (fixes[path]) document.title = fixes[path] + " — Emmaus Connection Co";
  document.title = document.title.replace(/<br\s*\/?>/gi, "").replace(/\s+—/, " —").trim();
});
