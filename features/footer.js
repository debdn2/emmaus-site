EMM.ready(function () {
  var s = EMM.section("6ad51228786ca512845c2e2b");
  if (!s) return;
  var name = EMM.text(EMM.block(s, "2a848c0dcc0389f3d2e9")) || "Emmaus Connection Co";
  var links = [
    ["/emmaus-engage", "Activity kits"],
    ["/emmaus-at-home", "Family resources"],
    ["/services-store", "Services"],
    ["/blogsinglecolumnre", "Resources"],
    ["/about", "About"],
    ["/contact", "Contact"]
  ];
  EMM.replaceGrid(s, EMM.h("div", { class: "emm-footer" }, [
    EMM.h("div", { class: "emm-footer__brand", text: name }),
    EMM.h("nav", { class: "emm-footer__nav", "aria-label": "Footer" },
      links.map(function (l) { return EMM.h("a", { href: l[0], text: l[1] }); })),
    EMM.h("p", { class: "emm-footer__legal", text: "© " + new Date().getFullYear() + " Emmaus Connection Co." })
  ]));
});
