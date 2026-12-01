// Broken link: the About page's "Browse The Kits" button pointed to /shop, which did not exist.
// Send it straight to the activity kits.
EMM.ready(function () {
  var kits = document.querySelector('.fe-block-yui_3_17_2_1_1794943218993_3617 a[href="/shop"], .fe-block-yui_3_17_2_1_1794943218993_3617 a[href="/shop-1"]');
  if (kits) kits.setAttribute("href", "/emmaus-engage");
});
