EMM.ready(function () {
  if (!document.body.classList.contains("collection-6ad51227786ca512845c2d71") || !document.body.classList.contains("view-item")) return;
  // Price: "$85.00" -> "$85"; terms like "every month for 3 months" on their own line.
  var price = document.querySelector(".product-meta .product-price");
  if (price) {
    var m = EMM.text(price).match(/^(\$[\d,]+)(?:\.00)?(\.\d\d)?\s*(.*)$/);
    if (m) {
      price.textContent = m[1] + (m[2] || "");
      if (m[3]) price.appendChild(EMM.h("span", { class: "emm-price-terms", text: m[3] }));
    }
  }
  // Photo: every service has two images, a picture of its text first and a real photo second.
  var gallery = document.querySelector(".product-gallery");
  if (!gallery) return;
  var imgs = gallery.querySelectorAll(".product-gallery-slides img");
  if (imgs.length < 2) return;
  var photo = imgs[imgs.length - 1];
  var src = (photo.getAttribute("data-src") || photo.getAttribute("data-image") || photo.currentSrc || photo.src || "").split("?")[0];
  if (!src) return;
  var title = EMM.text(document.querySelector(".product-meta .product-title"));
  var fig = EMM.h("figure", { class: "emm-service-photo" }, [
    EMM.h("img", { src: src + "?format=1000w", alt: title, decoding: "async" })
  ]);
  gallery.parentNode.insertBefore(fig, gallery);
  gallery.classList.add("emm-replaced");
});
