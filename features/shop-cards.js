// Shop page: the same whole-card links as the homepage, with a line saying what each collection is.
// (The descriptions are her own words from the homepage. Photos swapped from her original layout at her
// request, 12-01: the care-community photo with EngAGE, the at-home photo with At Home.)
EMM.ready(function () {
  var s = EMM.section("6b01eaef3e952c2d3d146413");
  if (!s) return;
  var b = function (id) { return EMM.block(s, id); };
  EMM.cards(s, "Shop", [
    { img: b("f9362667627602bc269e"), title: b("yui_3_17_2_1_1795551215944_2183"),
      text: "Meaningful engagement for Assisted Living and Memory Care. Activities that inspire connection and purpose.",
      href: "/emmaus-engage", cta: "Shop activity kits" },
    { img: b("2e9dd64452ad507f6272"), title: b("83e82bde0813bdd560b3"),
      text: "Practical resources and guidance for families navigating aging, dementia, and the challenges of caregiving.",
      href: "/emmaus-at-home", cta: "Shop family resources" }
  ]);
});
