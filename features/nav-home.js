// Add "Home" to the desktop and phone menus by copying an existing menu item.
EMM.ready(function () {
  var onHome = window.location.pathname === "/" || window.location.pathname === "";
  var add = function (list, itemSel, activeClass) {
    if (!list || list.querySelector(':scope > * a[href="/"]')) return;
    var first = list.querySelector(":scope > " + itemSel);
    if (!first) return;
    var item = first.cloneNode(true);
    item.classList.remove(activeClass);
    var a = item.querySelector("a");
    if (!a) return;
    a.setAttribute("href", "/");
    a.removeAttribute("aria-current");
    // Replace the label text, wherever it sits inside the link.
    var walker = document.createTreeWalker(a, NodeFilter.SHOW_TEXT, null);
    var n, done = false;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue.trim()) continue;
      n.nodeValue = done ? "" : n.nodeValue.replace(n.nodeValue.trim(), "Home");
      done = true;
    }
    if (onHome) { item.classList.add(activeClass); a.setAttribute("aria-current", "page"); }
    list.insertBefore(item, list.firstChild);
  };
  Array.prototype.forEach.call(document.querySelectorAll(".header-nav-list"), function (list) {
    add(list, ".header-nav-item", "header-nav-item--active");
  });
  Array.prototype.forEach.call(document.querySelectorAll(".header-menu-nav-wrapper"), function (list) {
    add(list, ".header-menu-nav-item", "header-menu-nav-item--active");
  });
  document.documentElement.classList.add("emm-nav-ready");
});
