// Prices as "$12" instead of "$12.00" in store grids and on product pages (cents kept when not zero).
EMM.ready(function () {
  Array.prototype.forEach.call(document.querySelectorAll(".product-list-item-price, .view-item .product-meta .product-price"), function (el) {
    Array.prototype.forEach.call(el.childNodes, function (n) {
      if (n.nodeType === 3 && /\$[\d,]+\.00\b/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/(\$[\d,]+)\.00\b/g, "$1");
    });
    Array.prototype.forEach.call(el.querySelectorAll("*"), function (c) {
      if (c.children.length === 0 && /\$[\d,]+\.00\b/.test(c.textContent)) c.textContent = c.textContent.replace(/(\$[\d,]+)\.00\b/g, "$1");
    });
  });
});
