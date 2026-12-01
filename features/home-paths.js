// Homepage "two paths. one purpose.": two whole-card links (photo, title, text, "Shop ..." link)
// in place of tall photos whose titles and text were not clickable and whose links were broken.
// Text comes from her blocks, so edits she makes in Squarespace still show up.
// Photos are swapped from her original layout at her request (12-01): the care-community photo goes with
// EngAGE, the at-home photo with At Home.
EMM.ready(function () {
  var s = EMM.section("6ad520781b1f274afeb5ffbe");
  if (!s) return;
  var b = function (id) { return EMM.block(s, id); };
  EMM.cards(s, EMM.text(b("c999bc98083c3b1433bc")) || "two paths. one purpose.", [
    { img: b("3d8c2e19ab57811041db"), title: b("9987bacaddbcaacf7602"),
      text: [b("c2034775406232d6a097"), b("ab6185ff31bde1693c7f")],
      href: "/emmaus-engage", cta: "Shop activity kits" },
    { img: b("b275114d6eb251791073"), title: b("b7496461eb92f59c6426"),
      text: [b("df197893506a880a4980"), b("cc2d4953b231d344f277")],
      href: "/emmaus-at-home", cta: "Shop family resources" }
  ]);
});
