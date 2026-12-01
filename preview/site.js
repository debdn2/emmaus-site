/*
 * Emmaus Connection Co. Built by scripts/build.py from features.txt; do not edit by hand.
 * Edit features/, run the build, check with ?preview, then scripts/promote.sh.
 * On:  base, nav, nav-home, header, links, home-hero, home-paths, home-story, shop-cards, services, services-nav, service-pages, companion-plans, faq, store-head, store-grid, store-categories, store-hover, about-intro, product-page, digital-label, clean-prices, readable-text, blog-grid, contact-layout, form-sections, compact-forms, waves, motion, headings, footer, titles, alt-text, focus
 * Off: (none)
 */
window.EMM_BUILD = "e4cfd7548c";
window.EMM_STOP = false;
window.EMM_FEATURES = ["base", "nav", "nav-home", "header", "links", "home-hero", "home-paths", "home-story", "shop-cards", "services", "services-nav", "service-pages", "companion-plans", "faq", "store-head", "store-grid", "store-categories", "store-hover", "about-intro", "product-page", "digital-label", "clean-prices", "readable-text", "blog-grid", "contact-layout", "form-sections", "compact-forms", "waves", "motion", "headings", "footer", "titles", "alt-text", "focus"];

/* ===== feature: base ===== */
if (!window.EMM_STOP) try { (function () {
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
})(); } catch (e) { console.warn("[emmaus] feature 'base' failed", e); }

/* ===== feature: nav-home ===== */
if (!window.EMM_STOP) try { (function () {
// Add "Home" to the desktop and phone menus by copying an existing menu item.
EMM.ready(function () {
  var onHome = window.location.pathname === "/" || window.location.pathname === "";
  var add = function (list, itemSel, activeClass) {
    if (!list || list.querySelector(':scope > * a[href="/"]')) return;
    var first = list.querySelector(":scope > " + itemSel);
    if (!first) return;
    var item = first.cloneNode(true);
    item.classList.remove(activeClass);
    var a = item.querySelector("a");
    if (!a) return;
    a.setAttribute("href", "/");
    a.removeAttribute("aria-current");
    // Replace the label text, wherever it sits inside the link.
    var walker = document.createTreeWalker(a, NodeFilter.SHOW_TEXT, null);
    var n, done = false;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue.trim()) continue;
      n.nodeValue = done ? "" : n.nodeValue.replace(n.nodeValue.trim(), "Home");
      done = true;
    }
    if (onHome) { item.classList.add(activeClass); a.setAttribute("aria-current", "page"); }
    list.insertBefore(item, list.firstChild);
  };
  Array.prototype.forEach.call(document.querySelectorAll(".header-nav-list"), function (list) {
    add(list, ".header-nav-item", "header-nav-item--active");
  });
  Array.prototype.forEach.call(document.querySelectorAll(".header-menu-nav-wrapper"), function (list) {
    add(list, ".header-menu-nav-item", "header-menu-nav-item--active");
  });
  document.documentElement.classList.add("emm-nav-ready");
});
})(); } catch (e) { console.warn("[emmaus] feature 'nav-home' failed", e); }

/* ===== feature: links ===== */
if (!window.EMM_STOP) try { (function () {
// Broken link: the About page's "Browse The Kits" button pointed to /shop, which did not exist.
// Send it straight to the activity kits.
EMM.ready(function () {
  var kits = document.querySelector('.fe-block-yui_3_17_2_1_1794943218993_3617 a[href="/shop"], .fe-block-yui_3_17_2_1_1794943218993_3617 a[href="/shop-1"]');
  if (kits) kits.setAttribute("href", "/emmaus-engage");
});
})(); } catch (e) { console.warn("[emmaus] feature 'links' failed", e); }

/* ===== feature: home-paths ===== */
if (!window.EMM_STOP) try { (function () {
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
})(); } catch (e) { console.warn("[emmaus] feature 'home-paths' failed", e); }

/* ===== feature: shop-cards ===== */
if (!window.EMM_STOP) try { (function () {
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
})(); } catch (e) { console.warn("[emmaus] feature 'shop-cards' failed", e); }

/* ===== feature: services ===== */
if (!window.EMM_STOP) try { (function () {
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
})(); } catch (e) { console.warn("[emmaus] feature 'services' failed", e); }

/* ===== feature: services-nav ===== */
if (!window.EMM_STOP) try { (function () {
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
})(); } catch (e) { console.warn("[emmaus] feature 'services-nav' failed", e); }

/* ===== feature: service-pages ===== */
if (!window.EMM_STOP) try { (function () {
EMM.ready(function () {
  if (!document.body.classList.contains("collection-6ad51227786ca512845c2d71") || !document.body.classList.contains("view-item")) return;
  // Price: "$85.00" -> "$85"; terms like "every month for 3 months" on their own line.
  var price = document.querySelector(".product-meta .product-price");
  if (price) {
    var m = EMM.text(price).match(/^(\$[\d,]+)(?:\.00)?(\.\d\d)?\s*(.*)$/);
    if (m) {
      price.textContent = m[1] + (m[2] || "");
      if (m[3]) price.appendChild(EMM.h("span", { class: "emm-price-terms", text: m[3] }));
    }
  }
  // Photo: every service has two images, a picture of its text first and a real photo second.
  var gallery = document.querySelector(".product-gallery");
  if (!gallery) return;
  var imgs = gallery.querySelectorAll(".product-gallery-slides img");
  if (imgs.length < 2) return;
  var photo = imgs[imgs.length - 1];
  var src = (photo.getAttribute("data-src") || photo.getAttribute("data-image") || photo.currentSrc || photo.src || "").split("?")[0];
  if (!src) return;
  var title = EMM.text(document.querySelector(".product-meta .product-title"));
  var fig = EMM.h("figure", { class: "emm-service-photo" }, [
    EMM.h("img", { src: src + "?format=1000w", alt: title, decoding: "async" })
  ]);
  gallery.parentNode.insertBefore(fig, gallery);
  gallery.classList.add("emm-replaced");
});
})(); } catch (e) { console.warn("[emmaus] feature 'service-pages' failed", e); }

/* ===== feature: companion-plans ===== */
if (!window.EMM_STOP) try { (function () {
// Companionship plans: monthly payments, locked in for 3 or 6 months (6 months = 10% off).
// Squarespace can't offer two plan lengths on one product, so each 6-month plan is its own product.
var PLANS = [
  { block: "0d2f9758899fd356861c", three: "weekly-companion", six: "weekly-companion-6-months" },
  { block: "432165edef321d1a901e", three: "twice-weekly-companion", six: "twice-weekly-companion-6-months" }
];
var BASE = "/services-store/p/";
var money = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
var monthlyOf = function (j) {
  var v = j && j.item && j.item.structuredContent && j.item.structuredContent.variants && j.item.structuredContent.variants[0];
  return v && v.price ? v.price / 100 : null;
};
var fetchMonthly = function (slug) {
  return fetch(BASE + slug + "?format=json", { credentials: "same-origin" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(monthlyOf)
    .catch(function () { return null; });
};
var LOCK = "Monthly payments. Plans can't be cancelled partway through.";

EMM.ready(function () {
  // 1) Services page cards
  var sec = EMM.section("6b0606e4f5f06f768b312686");
  if (sec) {
    PLANS.forEach(function (p) {
      var b = EMM.block(sec, p.block);
      var price = b && b.querySelector(".product-price");
      var details = b && b.querySelector(".productDetails");
      if (!price || !details) return;
      var m = EMM.text(price).match(/\$([\d,]+)/);
      if (!m) return;
      var monthly = parseInt(m[1].replace(/,/g, ""), 10);
      price.textContent = money(monthly);
      price.appendChild(EMM.h("span", { class: "emm-price-per", text: " a month" }));
      price.appendChild(EMM.h("span", { class: "emm-price-terms", text: "3-month minimum · billed monthly" }));
      // Her description lists the plan prices; the plan box below says it, so drop those two lines.
      Array.prototype.forEach.call(b.querySelectorAll(".product-excerpt li"), function (li) {
        if (/^\s*[36]-month plan/i.test(EMM.text(li))) li.parentNode.removeChild(li);
      });
      Array.prototype.forEach.call(b.querySelectorAll(".product-excerpt ul"), function (ul) {
        if (!ul.querySelector("li")) ul.parentNode.removeChild(ul);
      });
      var option = function (href, name, monthlyPrice, months, save) {
        return EMM.h("a", { class: "emm-plan", href: href }, [
          EMM.h("span", { class: "emm-plan__name", text: name }),
          EMM.h("span", { class: "emm-plan__price" }, [
            money(monthlyPrice) + "/month · " + months + " payments (" + money(monthlyPrice * months) + ")",
            save ? EMM.h("span", { class: "emm-plan__save", text: "save " + save + "%" }) : null
          ])
        ]);
      };
      var box = EMM.h("div", { class: "emm-plans" }, [
        EMM.h("p", { class: "emm-plans__title", text: "Choose a plan" }),
        option(BASE + p.three, "3 months", monthly, 3),
        EMM.h("p", { class: "emm-plans__note", text: LOCK })
      ]);
      var controls = details.querySelector(".product-purchase-controls-wrapper");
      details.insertBefore(box, controls || null);
      fetchMonthly(p.six).then(function (six) {
        if (!six) return;
        var save = Math.round((1 - six / monthly) * 100);
        box.insertBefore(option(BASE + p.six, "6 months", six, 6, save > 0 ? save : 0), box.lastChild);
      });
    });
    // Meet and Match: make the one-time price explicit beside the monthly plans.
    var mm = EMM.block(sec, "7964c178de7b075d9e6b");
    var mmPrice = mm && mm.querySelector(".product-price");
    if (mmPrice && !mmPrice.querySelector(".emm-price-per")) mmPrice.appendChild(EMM.h("span", { class: "emm-price-per", text: " one time" }));
  }

  // 2) The plan pages themselves: say how billing works and link to the other length.
  if (document.body.classList.contains("view-item") && document.body.classList.contains("collection-6ad51227786ca512845c2d71")) {
    var slug = window.location.pathname.replace(/\/+$/, "").split("/").pop();
    PLANS.forEach(function (p) {
      var isThree = slug === p.three, isSix = slug === p.six;
      if (!isThree && !isSix) return;
      var priceEl = document.querySelector(".product-meta .product-price");
      if (!priceEl) return;
      var months = isSix ? 6 : 3;
      var note = EMM.h("p", { class: "emm-plan-note", text: "Billed monthly for " + months + " months. Plans can't be cancelled partway through. " });
      priceEl.insertAdjacentElement("afterend", note);
      fetchMonthly(isSix ? p.three : p.six).then(function (other) {
        if (!other) return;
        note.appendChild(EMM.h("a", { href: BASE + (isSix ? p.three : p.six),
          text: isSix ? "See the 3-month plan (" + money(other) + "/month)" : "Or 6 months at " + money(other) + "/month (save 10%)" }));
      });
    });
  }
});
})(); } catch (e) { console.warn("[emmaus] feature 'companion-plans' failed", e); }

/* ===== feature: faq ===== */
if (!window.EMM_STOP) try { (function () {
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
})(); } catch (e) { console.warn("[emmaus] feature 'faq' failed", e); }

/* ===== feature: store-head ===== */
if (!window.EMM_STOP) try { (function () {
// Same heading on both store pages (and their category pages): name + one line, above the products.
EMM.ready(function () {
  var stores = {
    "collection-6ad51226786ca512845c2d1e": { // Emmaus EngAGE
      title: function () { return "Emmaus EngAGE"; },
      sub: function () { return "Meaningful engagement for Assisted Living and Memory Care."; }
    },
    "collection-6b01e5e537440f14da8d2ba2": { // Emmaus At Home: her own title and line
      title: function () { return EMM.text(document.querySelector(".fe-block-999fad2236a4fbddf240")) || "Emmaus At Home"; },
      sub: function () { return EMM.text(document.querySelector(".fe-block-b4da9ee79f62e9e88759")) || "Gentle activities and resources for your loved one at home."; }
    }
  };
  var key = Object.keys(stores).filter(function (k) { return document.body.classList.contains(k); })[0];
  if (!key || !document.body.classList.contains("view-list")) return;
  var list = document.querySelector(".product-list-section .product-list");
  if (!list || document.querySelector(".emm-store-head")) return;
  var s = stores[key];
  list.parentNode.insertBefore(EMM.h("header", { class: "emm-store-head" }, [
    EMM.h("h1", { class: "emm-store-head__title", text: s.title() }),
    EMM.h("p", { class: "emm-store-head__sub", text: s.sub() })
  ]), list);
  // Keep the space under the menu bar equal to the menu bar's real height (it differs on phones).
  var header = document.querySelector("header#header, header");
  var setH = function () {
    if (header) document.documentElement.style.setProperty("--emm-header-h", header.offsetHeight + "px");
  };
  setH();
  window.addEventListener("resize", setH);
  document.documentElement.classList.add("emm-has-store-head");
});
})(); } catch (e) { console.warn("[emmaus] feature 'store-head' failed", e); }

/* ===== feature: about-intro ===== */
if (!window.EMM_STOP) try { (function () {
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
})(); } catch (e) { console.warn("[emmaus] feature 'about-intro' failed", e); }

/* ===== feature: digital-label ===== */
if (!window.EMM_STOP) try { (function () {
EMM.ready(function () {
  var b = document.body.classList;
  if (!b.contains("view-item")) return;
  if (!b.contains("collection-6ad51226786ca512845c2d1e") && !b.contains("collection-6b01e5e537440f14da8d2ba2")) return; // EngAGE, At Home
  var price = document.querySelector(".product-meta .product-price");
  if (!price || document.querySelector(".emm-digital")) return;
  price.insertAdjacentElement("afterend", EMM.h("p", { class: "emm-digital", text: "Instant PDF download · nothing ships" }));
});
})(); } catch (e) { console.warn("[emmaus] feature 'digital-label' failed", e); }

/* ===== feature: clean-prices ===== */
if (!window.EMM_STOP) try { (function () {
// Prices as "$12" instead of "$12.00" in store grids and on product pages (cents kept when not zero).
EMM.ready(function () {
  Array.prototype.forEach.call(document.querySelectorAll(".product-list-item-price, .view-item .product-meta .product-price"), function (el) {
    Array.prototype.forEach.call(el.childNodes, function (n) {
      if (n.nodeType === 3 && /\$[\d,]+\.00\b/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/(\$[\d,]+)\.00\b/g, "$1");
    });
    Array.prototype.forEach.call(el.querySelectorAll("*"), function (c) {
      if (c.children.length === 0 && /\$[\d,]+\.00\b/.test(c.textContent)) c.textContent = c.textContent.replace(/(\$[\d,]+)\.00\b/g, "$1");
    });
  });
});
})(); } catch (e) { console.warn("[emmaus] feature 'clean-prices' failed", e); }

/* ===== feature: waves ===== */
if (!window.EMM_STOP) try { (function () {
// Add a wave at the bottom of each section whose next section has a different background colour.
// Skips sections that already have Squarespace's own divider, hidden sections, and same-colour pairs.
EMM.ready(function () {
  var main = document.querySelector("main") || document.body;
  var sections = Array.prototype.filter.call(main.querySelectorAll("section.page-section"), function (s) {
    return !s.closest("footer") && !s.parentElement.closest("section.page-section") && getComputedStyle(s).display !== "none";
  });
  var bgOf = function (s) {
    var bg = s.querySelector(".section-background");
    var c = bg ? getComputedStyle(bg).backgroundColor : "";
    if (!c || c === "transparent" || c === "rgba(0, 0, 0, 0)") c = getComputedStyle(s).backgroundColor;
    return c && c !== "rgba(0, 0, 0, 0)" ? c : null;
  };
  var hasImage = function (s) {
    var bg = s.querySelector(".section-background");
    return !!(bg && bg.querySelector("img, video"));
  };
  var line = getComputedStyle(document.documentElement).getPropertyValue("--black-hsl").trim();
  var stroke = line ? "hsl(" + line + ")" : "#333a35";
  var path = "M0,22 C180,6 360,6 540,22 S900,38 1080,22 S1260,6 1440,22";
  for (var i = 0; i < sections.length - 1; i++) {
    var s = sections[i], next = sections[i + 1];
    if (s.classList.contains("has-section-divider") || s.querySelector(":scope > .emm-wave")) continue;
    var fill = bgOf(next);
    if (!fill || hasImage(next)) continue;
    if (!hasImage(s) && bgOf(s) === fill) continue;
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 1440 40");
    svg.setAttribute("preserveAspectRatio", "none");
    var shape = document.createElementNS(ns, "path");
    shape.setAttribute("d", path + " L1440,40 L0,40 Z");
    shape.setAttribute("fill", fill);
    var edge = document.createElementNS(ns, "path");
    edge.setAttribute("d", path);
    edge.setAttribute("fill", "none");
    edge.setAttribute("stroke", stroke);
    edge.setAttribute("stroke-width", "2");
    edge.setAttribute("vector-effect", "non-scaling-stroke");
    svg.appendChild(shape);
    svg.appendChild(edge);
    var wrap = document.createElement("div");
    wrap.className = "emm-wave";
    wrap.setAttribute("aria-hidden", "true");
    wrap.appendChild(svg);
    s.classList.add("emm-wave-host");
    next.classList.add("emm-wave-next");
    s.appendChild(wrap);
  }
});
})(); } catch (e) { console.warn("[emmaus] feature 'waves' failed", e); }

/* ===== feature: motion ===== */
if (!window.EMM_STOP) try { (function () {
// Ease content in as it scrolls into view. Only things below the first screen are animated, so nothing
// visible on arrival disappears and comes back. Nothing happens for reduced-motion users.
EMM.ready(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Placeholders: mark our own photos as loaded so the shimmer stops.
  Array.prototype.forEach.call(document.querySelectorAll(".emm-card__media img, .emm-about__photo img"), function (img) {
    var box = img.parentNode;
    var done = function () { box.classList.add("emm-loaded"); };
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener("load", done); img.addEventListener("error", done); }
  });

  if (reduce || !("IntersectionObserver" in window)) return;
  var sel = [
    ".emm-card", ".emm-store-head", ".product-list-item", "article.blog-item", ".emm-faq",
    ".emm-about__aside", ".emm-about__text", ".emm-footer__top > *",
    "main section.page-section .fluid-engine:not(.emm-replaced) > .fe-block"
  ].join(",");
  var limit = window.innerHeight * 0.92;
  var items = Array.prototype.filter.call(document.querySelectorAll(sel), function (el) {
    var r = el.getBoundingClientRect();
    return r.height > 0 && r.top > limit;
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("emm-in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
  items.forEach(function (el) {
    var i = Array.prototype.indexOf.call(el.parentNode.children, el) % 4;
    el.style.setProperty("--emm-delay", (i * 0.08).toFixed(2) + "s");
    el.classList.add("emm-reveal");
    io.observe(el);
  });
});
})(); } catch (e) { console.warn("[emmaus] feature 'motion' failed", e); }

/* ===== feature: footer ===== */
if (!window.EMM_STOP) try { (function () {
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
})(); } catch (e) { console.warn("[emmaus] feature 'footer' failed", e); }

/* ===== feature: titles ===== */
if (!window.EMM_STOP) try { (function () {
// Browser-tab titles: two pages were both called "Store 2", one "Services2",
// and one blog post showed a literal "<br/>". (Fixing the page names in Squarespace too is better for Google.)
EMM.ready(function () {
  var fixes = { "/emmaus-at-home": "Emmaus At Home", "/services-store": "Services", "/services2": "Services" };
  var path = window.location.pathname.replace(/\/+$/, "");
  if (fixes[path]) document.title = fixes[path] + " — Emmaus Connection Co";
  document.title = document.title.replace(/<br\s*\/?>/gi, "").replace(/\s+—/, " —").trim();
});
})(); } catch (e) { console.warn("[emmaus] feature 'titles' failed", e); }

/* ===== feature: alt-text ===== */
if (!window.EMM_STOP) try { (function () {
// Image descriptions for screen readers: product and blog photos without one get their product or post name.
EMM.ready(function () {
  var label = function (items, titleSel) {
    Array.prototype.forEach.call(document.querySelectorAll(items), function (item) {
      var title = EMM.text(item.querySelector(titleSel));
      var img = item.querySelector("img");
      if (title && img && !img.getAttribute("alt")) img.setAttribute("alt", title);
    });
  };
  label(".product-list-item", ".product-list-item-title");
  label("article.blog-single-column--container, .blog-item, article", "h1, h2, .blog-title");
});
})(); } catch (e) { console.warn("[emmaus] feature 'alt-text' failed", e); }
