/* Certificates: 3D tilt cards + lightbox, for the main site and the Scrapbook edition.
   Data and rendering live here so the rest of the site stays untouched. */
(function () {
  "use strict";
  var IMG = window.CERT_IMG || {};
  var LI = "https://linkedin.com/in/gamal-emad-619768299";
  var ITEMS = [
    { id: "depi", mark: "DEPI", tone: "#0E7A44", img: IMG.dep, href: LI,
      name: { en: "Flutter Development Track", ar: "مسار تطوير Flutter" },
      issuer: { en: "Digital Egypt Pioneers Initiative (DEPI)", ar: "مبادرة رواد مصر الرقمية (DEPI)" },
      meta: { en: "Completed · Nov 2025 – Jul 2026", ar: "مكتمل · نوفمبر 2025 – يوليو 2026" } },
    { id: "nti", mark: "NTI", tone: "#1D4E89", img: IMG.nti,
      name: { en: "Mobile App Development", ar: "تطوير تطبيقات الموبايل" },
      issuer: { en: "National Telecommunication Institute (NTI) · Digital Egypt Youth", ar: "المعهد القومي للاتصالات (NTI) · شباب مصر الرقمية" },
      meta: { en: "Sep – Nov 2025 · Score 100% · 120 hrs", ar: "سبتمبر – نوفمبر 2025 · الدرجة 100% · 120 ساعة" } },
    { id: "spr", mark: "SPR", tone: "#2B2BE0", img: IMG.spr,
      name: { en: "SprintUp: Mobile Development by Flutter", ar: "SprintUp: تطوير الموبايل بـ Flutter" },
      issuer: { en: "Sprints", ar: "Sprints" },
      meta: { en: "ID SPR-7O9ZC7", ar: "رقم الشهادة SPR-7O9ZC7" } },
    { id: "dig", mark: "DGT", tone: "#0A8FD8", img: IMG.dig,
      name: { en: "Digitopia 2025 · Cyber Security", ar: "ديجيتوبيا 2025 · الأمن السيبراني" },
      issuer: { en: "Ministry of Communications and Information Technology", ar: "وزارة الاتصالات وتكنولوجيا المعلومات" },
      meta: { en: "Passed phase 2 · 1st edition · 2025", ar: "اجتاز المرحلة الثانية · النسخة الأولى · 2025" } }
  ];
  var UI = {
    sub: { en: "Programs and certificates. Tap one to see the original.", ar: "برامج وشهادات. اضغط على أي شهادة تشوف الأصل." },
    view: { en: "View certificate", ar: "شوف الشهادة" },
    li: { en: "On LinkedIn", ar: "على LinkedIn" },
    close: { en: "Close", ar: "إغلاق" }, prev: { en: "Previous", ar: "السابق" }, next: { en: "Next", ar: "التالي" }
  };
  var root = document.documentElement;
  var lang = function () { return root.lang === "ar" ? "ar" : "en"; };
  var T = function (o) { return o[lang()] || o.en; };
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var withImg = ITEMS.filter(function (c) { return c.img; });

  function card(c, cls) {
    var media = c.img
      ? '<span class="cx__paper"><img src="' + c.img + '" alt="' + esc(T(c.name)) + '" loading="lazy" decoding="async"><i class="cx__glare"></i></span>'
      : '<span class="cx__paper cx__paper--seal" style="--c:' + c.tone + '"><b>' + esc(c.mark) + '</b><em>' + esc(T(UI_DONE)) + '</em></span>';
    var tag = c.img ? "button" : "a";
    var attrs = c.img ? ' type="button" data-cx="' + c.id + '"' : ' href="' + esc(c.href) + '" target="_blank" rel="noopener"';
    return '<' + tag + ' class="cx ' + cls + '"' + attrs + ' style="--c:' + c.tone + '">' + media +
      '<span class="cx__body"><b>' + esc(T(c.name)) + '</b><span>' + esc(T(c.issuer)) + '</span><em>' + esc(T(c.meta)) + '</em>' +
      '<span class="cx__go">' + esc(T(c.img ? UI.view : UI.li)) + ' ' + (c.img ? "⤢" : "↗") + '</span></span></' + tag + '>';
  }
  var UI_DONE = { en: "Completed", ar: "مكتمل" };

  var busy = false;
  function fill(el, cls) {
    if (!el) return;
    busy = true;
    el.classList.add("cx-grid");
    el.innerHTML = ITEMS.map(function (c, i) { return card(c, cls); }).join("");
    el.querySelectorAll(".cx").forEach(function (n, i) { n.style.setProperty("--i", i); n.style.setProperty("--r", [-1.6, 1.2, -0.8, 1.8][i % 4] + "deg"); });
    tilt(el);
    busy = false;
  }

  function tilt(scope) {
    if (reduced) return;
    scope.querySelectorAll(".cx").forEach(function (n) {
      n.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var r = n.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        n.style.setProperty("--rx", ((.5 - y) * 14).toFixed(2) + "deg");
        n.style.setProperty("--ry", ((x - .5) * 18).toFixed(2) + "deg");
        n.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
        n.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
        n.classList.add("is-tilt");
      });
      n.addEventListener("pointerleave", function () {
        n.classList.remove("is-tilt");
        n.style.removeProperty("--rx"); n.style.removeProperty("--ry");
      });
    });
  }

  /* lightbox */
  var lb, idx = 0, lastFocus;
  function buildLb() {
    lb = document.createElement("div");
    lb.className = "cxlb"; lb.hidden = true; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    lb.innerHTML = '<div class="cxlb__bg" data-x></div><figure class="cxlb__fig"><img alt=""><figcaption></figcaption></figure>' +
      '<button class="cxlb__btn cxlb__x" type="button" data-x></button><button class="cxlb__btn cxlb__p" type="button" data-d="-1">‹</button><button class="cxlb__btn cxlb__n" type="button" data-d="1">›</button>';
    document.body.appendChild(lb);
    lb.addEventListener("click", function (e) {
      var t = e.target.closest("[data-x],[data-d]"); if (!t) return;
      if (t.hasAttribute("data-x")) closeLb(); else show(idx + Number(t.getAttribute("data-d")));
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx == null) return; var d = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1)); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb(); else if (e.key === "ArrowRight") show(idx + (lang() === "ar" ? -1 : 1)); else if (e.key === "ArrowLeft") show(idx + (lang() === "ar" ? 1 : -1));
    });
  }
  function show(i) {
    idx = (i + withImg.length) % withImg.length;
    var c = withImg[idx], im = lb.querySelector("img");
    im.src = c.img; im.alt = T(c.name);
    lb.querySelector("figcaption").textContent = T(c.name) + " · " + T(c.issuer);
    lb.querySelector(".cxlb__x").setAttribute("aria-label", T(UI.close));
    lb.querySelector(".cxlb__p").setAttribute("aria-label", T(UI.prev));
    lb.querySelector(".cxlb__n").setAttribute("aria-label", T(UI.next));
    lb.querySelector(".cxlb__x").textContent = "✕";
  }
  function openLb(id) {
    if (!lb) buildLb();
    lastFocus = document.activeElement;
    show(withImg.findIndex(function (c) { return c.id === id; }));
    lb.hidden = false; root.classList.add("cxlb-open");
    requestAnimationFrame(function () { lb.classList.add("is-on"); });
    lb.querySelector(".cxlb__x").focus();
  }
  function closeLb() {
    lb.classList.remove("is-on"); root.classList.remove("cxlb-open");
    setTimeout(function () { lb.hidden = true; }, 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cx]"); if (b) { e.preventDefault(); openLb(b.getAttribute("data-cx")); }
  });

  /* main site */
  function renderMain() {
    var el = document.getElementById("certList"); if (!el) return;
    fill(el, "cx--main");
    var sub = document.querySelector("#certs .sec-sub"); if (sub) sub.textContent = T(UI.sub);
    reveal(el);
  }
  function reveal(el) {
    if (reduced || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: .12 });
    el.querySelectorAll(".cx").forEach(function (n) { n.classList.add("cx--rev"); io.observe(n); });
  }
  /* scrapbook edition */
  function renderScrap(host) {
    var box = host.querySelector(".sb-certs"); if (!box) return;
    fill(box, "cx--scrap");
    var p = host.querySelector("#sb-certs .sb-head p"); if (p) p.textContent = T(UI.sub);
    reveal(box);
  }

  var mainEl = document.getElementById("certList");
  if (mainEl) {
    new MutationObserver(function () { if (!busy && !mainEl.querySelector(".cx")) renderMain(); }).observe(mainEl, { childList: true });
    renderMain();
  }
  new MutationObserver(function (list) {
    list.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.id === "mood") renderScrap(n); }); });
  }).observe(document.body, { childList: true });
  new MutationObserver(function () {
    renderMain();
    var mood = document.getElementById("mood"); if (mood) renderScrap(mood);
  }).observe(root, { attributes: true, attributeFilter: ["lang"] });
})();
