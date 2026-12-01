// Same heading on both store pages (and their category pages): name + one line, above the products.
EMM.ready(function () {
  var stores = {
    "collection-6ad51226786ca512845c2d1e": { // Emmaus EngAGE
      title: function () { return "Emmaus EngAGE"; },
      sub: function () { return "Meaningful engagement for Assisted Living and Memory Care."; }
    },
    "collection-6b01e5e537440f14da8d2ba2": { // Emmaus At Home: her own title and line
      title: function () { return EMM.text(document.querySelector(".fe-block-999fad2236a4fbddf240")) || "Emmaus At Home"; },
      sub: function () { return EMM.text(document.querySelector(".fe-block-b4da9ee79f62e9e88759")) || "Gentle activities and resources for your loved one at home."; }
    }
  };
  var key = Object.keys(stores).filter(function (k) { return document.body.classList.contains(k); })[0];
  if (!key || !document.body.classList.contains("view-list")) return;
  var list = document.querySelector(".product-list-section .product-list");
  if (!list || document.querySelector(".emm-store-head")) return;
  var s = stores[key];
  list.parentNode.insertBefore(EMM.h("header", { class: "emm-store-head" }, [
    EMM.h("h1", { class: "emm-store-head__title", text: s.title() }),
    EMM.h("p", { class: "emm-store-head__sub", text: s.sub() })
  ]), list);
  // Keep the space under the menu bar equal to the menu bar's real height (it differs on phones).
  var header = document.querySelector("header#header, header");
  var setH = function () {
    if (header) document.documentElement.style.setProperty("--emm-header-h", header.offsetHeight + "px");
  };
  setH();
  window.addEventListener("resize", setH);
  document.documentElement.classList.add("emm-has-store-head");
});
