EMM.ready(function () {
  var b = document.body.classList;
  if (!b.contains("view-item")) return;
  if (!b.contains("collection-6ad51226786ca512845c2d1e") && !b.contains("collection-6b01e5e537440f14da8d2ba2")) return; // EngAGE, At Home
  var price = document.querySelector(".product-meta .product-price");
  if (!price || document.querySelector(".emm-digital")) return;
  price.insertAdjacentElement("afterend", EMM.h("p", { class: "emm-digital", text: "Instant PDF download · nothing ships" }));
});
