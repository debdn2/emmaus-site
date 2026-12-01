EMM.ready(function () {
  var hero = document.querySelector(".emm-hero");
  if (!hero) return;
  var targets = [
    ["6b0605b728e10263e2aa32d5", "guidance", "Guidance for families"],
    ["6b0606e4f5f06f768b312686", "companionship", "Companionship at home"],
    ["6b05ea3532316b388cfeca41", "questions", "Questions"],
    ["6ad51228786ca512845c2dda", "get-in-touch", "Get in touch"]
  ];
  var links = [];
  targets.forEach(function (t) {
    var s = EMM.section(t[0]);
    if (!s) return;
    s.id = t[1];
    links.push(EMM.h("a", { href: "#" + t[1], text: t[2] }));
  });
  if (links.length) hero.appendChild(EMM.h("nav", { class: "emm-jump", "aria-label": "On this page" }, links));
});
