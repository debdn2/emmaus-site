// Broken links: the About page's "Browse The Kits" button (and anything else) pointed to /shop,
// which does not exist. Send the kits button to the kits, and any other /shop link to the Shop page.
EMM.ready(function () {
  var kits = document.querySelector('.fe-block-yui_3_17_2_1_1794943218993_3617 a[href="/shop"]');
  if (kits) kits.setAttribute("href", "/emmaus-engage");
  Array.prototype.forEach.call(document.querySelectorAll('a[href="/shop"]'), function (a) {
    a.setAttribute("href", "/shop-1");
  });
});
