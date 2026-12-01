// Services page: rebuild the banner picture as real text (same words), and give the second group
// of services its proper name ("Weekly Companion" was the name of one of its services).
EMM.ready(function () {
  var hero = EMM.section("6ad51228786ca512845c2dd3");
  if (hero && EMM.block(hero, "9c3687b065db6ccfbb65")) {
    EMM.replaceGrid(hero, EMM.h("div", { class: "emm-hero" }, [
      EMM.h("h1", { class: "emm-hero__title", text: "Support for the families who care." }),
      EMM.h("span", { class: "emm-hero__rule", "aria-hidden": "true" }),
      EMM.h("p", { class: "emm-hero__sub", text: "Guidance for families by video or phone, and companionship in the home." }),
      EMM.h("div", { class: "emm-hero__intro", html: EMM.html(EMM.block(hero, "98fc42f4b06235fc945a")) })
    ]));
  }
  // Prices: "$85.00" -> "$85", and terms like "every month for 3 months" on their own smaller line.
  ["6b0605b728e10263e2aa32d5", "6b0606e4f5f06f768b312686"].forEach(function (id) {
    var sec = EMM.section(id);
    Array.prototype.forEach.call(sec ? sec.querySelectorAll(".product-price") : [], function (el) {
      var m = EMM.text(el).match(/^(\$[\d,]+)(?:\.00)?(\.\d\d)?\s*(.*)$/);
      if (!m) return;
      el.textContent = m[1] + (m[2] || "");
      if (m[3]) el.appendChild(EMM.h("span", { class: "emm-price-terms", text: m[3] }));
    });
  });

  var group = EMM.section("6b0606e4f5f06f768b312686");
  var h = group && group.querySelector(".fe-block-82c155c358ed412e4e0f h2");
  if (h && EMM.text(h) === "Weekly Companion") h.textContent = "Companionship at Home";
});
