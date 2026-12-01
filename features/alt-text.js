// Image descriptions for screen readers: product and blog photos without one get their product or post name.
EMM.ready(function () {
  var label = function (items, titleSel) {
    Array.prototype.forEach.call(document.querySelectorAll(items), function (item) {
      var title = EMM.text(item.querySelector(titleSel));
      var img = item.querySelector("img");
      if (title && img && !img.getAttribute("alt")) img.setAttribute("alt", title);
    });
  };
  label(".product-list-item", ".product-list-item-title");
  label("article.blog-single-column--container, .blog-item, article", "h1, h2, .blog-title");
});
