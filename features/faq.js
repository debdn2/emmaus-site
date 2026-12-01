// Services FAQ: rebuild as <details> items (question -> answer). Text comes from her blocks.
EMM.ready(function () {
  var s = EMM.section("6b05ea3532316b388cfeca41");
  if (!s) return;
  var b = function (id) { return EMM.block(s, id); };
  var pairs = [
    ["89b33e6de7120ee0e426", "35bc6eb2cf8ad498590b"],
    ["b77f58d4779648e2f5a3", "8584b04eefc5dce47309"],
    ["887bd6473567ec1116f7", "de400e84cc988ac40481"],
    ["7fbb64f989ad0e6caaad", "bb26b1ceef97f8de7072"],
    ["ba1691bc7c047e80a866", "ae63c07096b6bc529ead"],
    ["4fe27284f96cbee6fadd", "4b9b4fb543b294e0ad6d"],
    ["5f6debaf2ab2e256b78c", "8199cf2698e3aa653518"]
  ];
  if (!pairs.every(function (p) { return b(p[0]) && b(p[1]); })) {
    console.warn("[emmaus] faq: blocks not found; leaving the original layout");
    return;
  }
  var items = pairs.map(function (p) {
    return EMM.h("details", { class: "emm-faq__item" }, [
      EMM.h("summary", { text: EMM.text(b(p[0])) }),
      EMM.h("div", { class: "emm-faq__answer", html: EMM.html(b(p[1])) })
    ]);
  });
  var note = b("yui_3_17_2_1_1795549688414_9312");
  EMM.replaceGrid(s, EMM.h("div", { class: "emm-faq" }, [
    EMM.h("h2", { class: "emm-faq__heading", text: EMM.text(b("7ac12463e5c45e217180")) || "You have questions. That’s normal." }),
    EMM.h("div", { class: "emm-faq__list" }, items),
    note ? EMM.h("div", { class: "emm-faq__note", html: EMM.html(note) }) : null
  ]));
});
