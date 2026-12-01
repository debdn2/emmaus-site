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
  var group = EMM.section("6b0606e4f5f06f768b312686");
  var h = group && group.querySelector(".fe-block-82c155c358ed412e4e0f h2");
  if (h && EMM.text(h) === "Weekly Companion") h.textContent = "Companionship at Home";
});
