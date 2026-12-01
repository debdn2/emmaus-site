// Shared helpers for the other features. Keep "base" first in features.txt.
var EMM = (window.EMM = window.EMM || {});

// Browsers cache site.css and site.js separately (up to 10 minutes), so right after a promote a
// visitor can hold a new copy of one and an old copy of the other. Both carry the same build number;
// if the stylesheet's doesn't match this script's, fetch both fresh and stop this copy.
(function () {
  if ((window.EMMAUS_CHANNEL || "live") !== "live" || window.EMM_REFETCHED) return;
  var cssBuild = getComputedStyle(document.documentElement).getPropertyValue("--emm-build").replace(/["'\s]/g, "");
  if (cssBuild === window.EMM_BUILD) return;
  var BASE = "https://debdn2.github.io/emmaus-site/live/";
  var v = Date.now();
  window.EMM_REFETCHED = true;
  window.EMM_STOP = true;
  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = BASE + "site.css?v=" + v;
  window.EMM_CSS_READY = new Promise(function (done) {
    link.onload = function () {
      Array.prototype.forEach.call(document.querySelectorAll('link[href="' + BASE + 'site.css"]'), function (old) {
        old.parentNode.removeChild(old);
      });
      done();
    };
    link.onerror = done;
    setTimeout(done, 4000);
  });
  document.head.appendChild(link);
  var js = document.createElement("script");
  js.src = BASE + "site.js?v=" + v;
  document.head.appendChild(js);
  console.info("[emmaus] cached files were out of step; fetched fresh copies");
})();

// Run fn once the page is parsed (and the stylesheet is current); an error in one feature never stops the others.
EMM.ready = function (fn) {
  var run = function () {
    try { fn(); } catch (e) { console.warn("[emmaus] feature step failed", e); }
  };
  var go = function () {
    if (window.EMM_CSS_READY) window.EMM_CSS_READY.then(run);
    else run();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
};

EMM.section = function (id) {
  return document.querySelector('section[data-section-id="' + id + '"]');
};

EMM.block = function (root, id) {
  return root ? root.querySelector(".fe-block-" + id) : null;
};

// Visible text of a block. Squarespace puts <style> tags inside blocks, so drop those first.
EMM.text = function (el) {
  if (!el) return "";
  var c = el.cloneNode(true);
  Array.prototype.forEach.call(c.querySelectorAll("style, script, noscript, svg"), function (x) {
    x.parentNode.removeChild(x);
  });
  return c.textContent.replace(/\s+/g, " ").trim();
};

// Inner HTML of a Squarespace text block, without its editor wrappers.
EMM.html = function (block) {
  var c = block && block.querySelector(".sqs-html-content");
  return c ? c.innerHTML : "";
};

// The address the header menu uses for a page, by its menu label (so links follow a renamed page).
EMM.navHref = function (label, fallback) {
  var links = document.querySelectorAll(".header-nav-item > a, .header-menu-nav-item a");
  for (var i = 0; i < links.length; i++) {
    if (EMM.text(links[i]) === label) return links[i].getAttribute("href");
  }
  return fallback;
};

// Small element builder: EMM.h("a", {href: "/x", class: "y"}, [child, "text"])
EMM.h = function (tag, attrs, kids) {
  var el = document.createElement(tag);
  Object.keys(attrs || {}).forEach(function (k) {
    if (k === "html") el.innerHTML = attrs[k];
    else if (k === "text") el.textContent = attrs[k];
    else el.setAttribute(k, attrs[k]);
  });
  (kids || []).forEach(function (k) {
    if (k == null) return;
    el.appendChild(typeof k === "string" ? document.createTextNode(k) : k);
  });
  return el;
};

// Image from a Squarespace image block, rebuilt as a responsive <img>.
EMM.image = function (block, alt) {
  var img = block && block.querySelector("img");
  if (!img) return null;
  var src = (img.getAttribute("data-src") || img.getAttribute("data-image") || img.currentSrc || img.src || "").split("?")[0];
  if (!src) return null;
  var focal = (img.getAttribute("data-image-focal-point") || "0.5,0.5").split(",");
  var pos = Math.round(parseFloat(focal[0]) * 100) + "% " + Math.round(parseFloat(focal[1]) * 100) + "%";
  return EMM.h("img", {
    src: src + "?format=1000w",
    srcset: [500, 750, 1000, 1500].map(function (w) { return src + "?format=" + w + "w " + w + "w"; }).join(", "),
    sizes: "(max-width: 767px) 92vw, 560px",
    alt: alt || "",
    loading: "lazy",
    decoding: "async",
    style: "object-position:" + pos
  });
};

// Put our own markup in place of a section's Fluid Engine grid (the grid is kept, just hidden).
EMM.replaceGrid = function (section, node) {
  var grid = section && section.querySelector(".fluid-engine");
  if (!grid) return false;
  grid.parentNode.insertBefore(node, grid);
  grid.classList.add("emm-replaced");
  section.classList.add("emm-built");
  return true;
};

// A heading plus a row of whole-card links, built from blocks already on the page.
// cards: [{img, title, text: [blocks] | "fallback text", href, cta}]
EMM.cards = function (section, heading, cards) {
  if (!section) return false;
  var ok = cards.every(function (c) { return c.img && c.title; });
  if (!ok) { console.warn("[emmaus] cards: blocks not found; leaving the original layout"); return false; }
  var grid = EMM.h("div", { class: "emm-cards__grid" }, cards.map(function (c) {
    var title = EMM.text(c.title);
    var text = typeof c.text === "string" ? c.text : (c.text || []).map(EMM.text).filter(Boolean).join(" ");
    return EMM.h("a", { class: "emm-card", href: c.href }, [
      EMM.h("span", { class: "emm-card__media" }, [EMM.image(c.img, title)]),
      EMM.h("span", { class: "emm-card__body" }, [
        EMM.h("h3", { class: "emm-card__title", text: title }),
        text ? EMM.h("span", { class: "emm-card__text", text: text }) : null,
        EMM.h("span", { class: "emm-card__cta" }, [c.cta + " ", EMM.h("span", { "aria-hidden": "true", text: "→" })])
      ])
    ]);
  }));
  var wrap = EMM.h("div", { class: "emm-cards" }, [
    heading ? EMM.h("h2", { class: "emm-cards__heading", text: heading }) : null,
    grid
  ]);
  return EMM.replaceGrid(section, wrap);
};
