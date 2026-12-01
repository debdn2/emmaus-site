// Companionship plans: monthly payments, locked in for 3 or 6 months (6 months = 10% off).
// Squarespace can't offer two plan lengths on one product, so each 6-month plan is its own product.
var PLANS = [
  { block: "0d2f9758899fd356861c", three: "weekly-companion", six: "weekly-companion-6-months" },
  { block: "432165edef321d1a901e", three: "twice-weekly-companion", six: "twice-weekly-companion-6-months" }
];
var BASE = "/services-store/p/";
var money = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
var monthlyOf = function (j) {
  var v = j && j.item && j.item.structuredContent && j.item.structuredContent.variants && j.item.structuredContent.variants[0];
  return v && v.price ? v.price / 100 : null;
};
var fetchMonthly = function (slug) {
  return fetch(BASE + slug + "?format=json", { credentials: "same-origin" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(monthlyOf)
    .catch(function () { return null; });
};
var LOCK = "Monthly payments. Plans can't be cancelled partway through.";

EMM.ready(function () {
  // 1) Services page cards
  var sec = EMM.section("6b0606e4f5f06f768b312686");
  if (sec) {
    PLANS.forEach(function (p) {
      var b = EMM.block(sec, p.block);
      var price = b && b.querySelector(".product-price");
      var details = b && b.querySelector(".productDetails");
      if (!price || !details) return;
      var m = EMM.text(price).match(/\$([\d,]+)/);
      if (!m) return;
      var monthly = parseInt(m[1].replace(/,/g, ""), 10);
      price.textContent = money(monthly);
      price.appendChild(EMM.h("span", { class: "emm-price-per", text: " a month" }));
      price.appendChild(EMM.h("span", { class: "emm-price-terms", text: "3-month minimum · billed monthly" }));
      // Her description lists the plan prices; the plan box below says it, so drop those two lines.
      Array.prototype.forEach.call(b.querySelectorAll(".product-excerpt li"), function (li) {
        if (/^\s*[36]-month plan/i.test(EMM.text(li))) li.parentNode.removeChild(li);
      });
      Array.prototype.forEach.call(b.querySelectorAll(".product-excerpt ul"), function (ul) {
        if (!ul.querySelector("li")) ul.parentNode.removeChild(ul);
      });
      var option = function (href, name, monthlyPrice, months, save) {
        return EMM.h("a", { class: "emm-plan", href: href }, [
          EMM.h("span", { class: "emm-plan__name", text: name }),
          EMM.h("span", { class: "emm-plan__price" }, [
            money(monthlyPrice) + "/month · " + months + " payments (" + money(monthlyPrice * months) + ")",
            save ? EMM.h("span", { class: "emm-plan__save", text: "save " + save + "%" }) : null
          ])
        ]);
      };
      var box = EMM.h("div", { class: "emm-plans" }, [
        EMM.h("p", { class: "emm-plans__title", text: "Choose a plan" }),
        option(BASE + p.three, "3 months", monthly, 3),
        EMM.h("p", { class: "emm-plans__note", text: LOCK })
      ]);
      var controls = details.querySelector(".product-purchase-controls-wrapper");
      details.insertBefore(box, controls || null);
      fetchMonthly(p.six).then(function (six) {
        if (!six) return;
        var save = Math.round((1 - six / monthly) * 100);
        box.insertBefore(option(BASE + p.six, "6 months", six, 6, save > 0 ? save : 0), box.lastChild);
      });
    });
    // Meet and Match: make the one-time price explicit beside the monthly plans.
    var mm = EMM.block(sec, "7964c178de7b075d9e6b");
    var mmPrice = mm && mm.querySelector(".product-price");
    if (mmPrice && !mmPrice.querySelector(".emm-price-per")) mmPrice.appendChild(EMM.h("span", { class: "emm-price-per", text: " one time" }));
  }

  // 2) The plan pages themselves: say how billing works and link to the other length.
  if (document.body.classList.contains("view-item") && document.body.classList.contains("collection-6ad51227786ca512845c2d71")) {
    var slug = window.location.pathname.replace(/\/+$/, "").split("/").pop();
    PLANS.forEach(function (p) {
      var isThree = slug === p.three, isSix = slug === p.six;
      if (!isThree && !isSix) return;
      var priceEl = document.querySelector(".product-meta .product-price");
      if (!priceEl) return;
      var months = isSix ? 6 : 3;
      var note = EMM.h("p", { class: "emm-plan-note", text: "Billed monthly for " + months + " months. Plans can't be cancelled partway through. " });
      priceEl.insertAdjacentElement("afterend", note);
      fetchMonthly(isSix ? p.three : p.six).then(function (other) {
        if (!other) return;
        note.appendChild(EMM.h("a", { href: BASE + (isSix ? p.three : p.six),
          text: isSix ? "See the 3-month plan (" + money(other) + "/month)" : "Or 6 months at " + money(other) + "/month (save 10%)" }));
      });
    });
  }
});
