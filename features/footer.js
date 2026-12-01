// Footer: name + tagline (her words from the homepage), three link columns, copyright and "Back to top".
EMM.ready(function () {
  var s = EMM.section("6ad51228786ca512845c2e2b");
  if (!s) return;
  var name = EMM.text(EMM.block(s, "2a848c0dcc0389f3d2e9")) || "Emmaus Connection Co";
  var col = function (title, links) {
    return EMM.h("div", { class: "emm-footer__col" }, [
      EMM.h("p", { class: "emm-footer__heading", text: title }),
      EMM.h("ul", { class: "emm-footer__list" }, links.map(function (l) {
        return EMM.h("li", {}, [EMM.h("a", { href: l[0], text: l[1] })]);
      }))
    ]);
  };
  EMM.replaceGrid(s, EMM.h("div", { class: "emm-footer" }, [
    EMM.h("div", { class: "emm-footer__top" }, [
      EMM.h("div", { class: "emm-footer__brand" }, [
        EMM.h("p", { class: "emm-footer__name", text: name }),
        EMM.h("p", { class: "emm-footer__tagline", text: "Thoughtful activities and compassionate resources that inspire connection at every stage of aging." })
      ]),
      col("Shop", [["/emmaus-engage", "Activity kits"], ["/emmaus-at-home", "Family resources"], [EMM.navHref("Shop", "/shop-1"), "Shop all"]]),
      col("Support", [["/services-store", "Services for families"], ["/contact", "Contact"]]),
      col("Learn", [[EMM.navHref("Resources", "/blogsinglecolumnre"), "Resources"], ["/about", "About"]])
    ]),
    EMM.h("div", { class: "emm-footer__bottom" }, [
      EMM.h("p", { class: "emm-footer__legal", text: "© " + new Date().getFullYear() + " Emmaus Connection Co. All rights reserved." }),
      EMM.h("a", { href: "#", class: "emm-footer__totop" }, ["Back to top ", EMM.h("span", { "aria-hidden": "true", text: "↑" })])
    ])
  ]));
});
