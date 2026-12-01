// About page intro rebuilt from her blocks (photo, name, role, degree, heading, story), so her edits still show.
EMM.ready(function () {
  var s = EMM.section("6ad51228786ca512845c2dee");
  if (!s) return;
  var b = function (id) { return EMM.block(s, id); };
  var img = b("6292c88d7f2afeb8e4a9"), heading = b("a5be28a909512ee33dce"), story = b("5f7628c37d940757879d");
  if (!img || !heading || !story) { console.warn("[emmaus] about-intro: blocks not found; leaving the original layout"); return; }
  var name = EMM.text(b("yui_3_17_2_1_1794941995931_2702"));
  var role = EMM.text(b("yui_3_17_2_1_1794941995931_4601"));
  var degree = EMM.text(b("yui_3_17_2_1_1794941995931_5053"));
  EMM.replaceGrid(s, EMM.h("div", { class: "emm-about" }, [
    EMM.h("div", { class: "emm-about__aside" }, [
      EMM.h("figure", { class: "emm-about__photo" }, [EMM.image(img, name || "Laura Crawford")]),
      name ? EMM.h("p", { class: "emm-about__name", text: name }) : null,
      role ? EMM.h("p", { class: "emm-about__role", text: role }) : null,
      degree ? EMM.h("p", { class: "emm-about__role", text: degree }) : null
    ]),
    EMM.h("div", { class: "emm-about__text" }, [
      EMM.h("h2", { class: "emm-about__heading", text: EMM.text(heading) }),
      EMM.h("div", { class: "emm-about__story", html: EMM.html(story) })
    ])
  ]));
});
