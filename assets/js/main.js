/* ==========================================================================
   Valentino X Salon — site behaviour
   Vanilla JS, no dependencies. Every feature degrades without JS.
   ========================================================================== */
(function () {
  "use strict";

  var doc = document;
  var body = doc.body;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- utils */
  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts); }

  /* ------------------------------------------------------------ preloader */
  var preloader = $("#preloader");
  if (preloader) {
    var hidePreloader = function () {
      preloader.classList.add("is-done");
      window.setTimeout(function () { preloader.remove(); }, 800);
    };
    if (doc.readyState === "complete") {
      window.setTimeout(hidePreloader, 320);
    } else {
      window.addEventListener("load", function () { window.setTimeout(hidePreloader, 320); });
      // safety net: never keep the page covered for more than 3s
      window.setTimeout(hidePreloader, 3000);
    }
  }

  /* -------------------------------------------------- header + progress */
  var header = $(".header");
  var toTop = $(".float__top");
  var progress = $(".scroll-progress");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-solid", y > 40);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
    if (progress) {
      var max = doc.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  on(toTop, "click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* --------------------------------------------------------- mobile menu */
  var burger = $(".burger");
  var drawer = $(".drawer");

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    if (burger) {
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
    body.classList.remove("is-locked");
  }

  on(burger, "click", function () {
    var open = drawer.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    body.classList.toggle("is-locked", open);
  });
  $$(".drawer a").forEach(function (a) { on(a, "click", closeDrawer); });
  on(doc, "keydown", function (e) { if (e.key === "Escape") closeDrawer(); });

  /* ----------------------------------------------------------- hero slider */
  var hero = $(".hero");
  if (hero) {
    var slides = $$(".hero__slide", hero);
    var dots = $$(".hero__dot", hero);
    var index = 0;
    var timer = null;

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle("is-active", n === index); });
      dots.forEach(function (d, n) {
        d.classList.toggle("is-active", n === index);
        d.setAttribute("aria-selected", n === index ? "true" : "false");
      });
    }
    function start() {
      stop();
      if (slides.length > 1 && !reduceMotion) timer = window.setInterval(function () { goTo(index + 1); }, 6500);
    }
    function stop() { if (timer) window.clearInterval(timer); timer = null; }

    dots.forEach(function (d, n) {
      on(d, "click", function () { goTo(n); start(); });
    });
    document.addEventListener("visibilitychange", function () {
      doc.hidden ? stop() : start();
    });
    goTo(0);
    start();
  }

  /* --------------------------------------------------- scroll reveal */
  var revealables = $$(".reveal, .reveal-img");
  if ("IntersectionObserver" in window && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ------------------------------------------------------- stat counters */
  var counters = $$("[data-count]");
  function runCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion || !target) {
      el.textContent = (target || 0) + suffix;
      return;
    }
    var startTime = null;
    var duration = 1500;
    function step(ts) {
      if (!startTime) startTime = ts;
      var p = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  if (counters.length && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    counters.forEach(runCounter);
  }

  /* ------------------------------------------------------------ lightbox */
  var lightbox = $(".lightbox");
  if (lightbox) {
    var lbImg = $("img", lightbox);
    var lbCount = $(".lightbox__count", lightbox);
    var triggers = $$("[data-lightbox]");
    var current = 0;

    function show(i) {
      current = (i + triggers.length) % triggers.length;
      var link = triggers[current];
      var full = link.getAttribute("data-lightbox") || link.getAttribute("href");
      lbImg.src = full;
      lbImg.alt = (link.querySelector("img") || {}).alt || "";
      if (lbCount) lbCount.textContent = current + 1 + " / " + triggers.length;
    }
    function open(i) {
      show(i);
      lightbox.classList.add("is-open");
      body.classList.add("is-locked");
      var close = $(".lightbox__close", lightbox);
      if (close) close.focus();
    }
    function close() {
      lightbox.classList.remove("is-open");
      body.classList.remove("is-locked");
    }

    triggers.forEach(function (t, i) {
      on(t, "click", function (e) {
        e.preventDefault();
        open(i);
      });
    });
    on($(".lightbox__close", lightbox), "click", close);
    on($(".lightbox__prev", lightbox), "click", function () { show(current - 1); });
    on($(".lightbox__next", lightbox), "click", function () { show(current + 1); });
    on(lightbox, "click", function (e) { if (e.target === lightbox) close(); });
    on(doc, "keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(current + 1);
      if (e.key === "ArrowLeft") show(current - 1);
    });
  }

  /* ------------------------------------------------ services page: tabs */
  var tabs = $$(".tab[data-gender]");
  if (tabs.length) {
    var panels = $$("[data-menu]");
    tabs.forEach(function (tab) {
      on(tab, "click", function () {
        var gender = tab.getAttribute("data-gender");
        tabs.forEach(function (t) {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute("data-menu") !== gender;
        });
        applyFilter();
      });
    });
  }

  /* ---------------------------------------------- services page: search */
  var searchInput = $("[data-price-search]");
  var menus = $$("[data-menu]");
  var emptyState = $(".no-results");

  function applyFilter() {
    if (!searchInput) return;
    var q = searchInput.value.trim().toLowerCase();
    var anyVisible = false;

    menus.forEach(function (menu) {
      var menuMatches = 0;
      $$(".price-row", menu).forEach(function (row) {
        var text = row.textContent.toLowerCase();
        var match = !q || text.indexOf(q) !== -1;
        row.style.display = match ? "" : "none";
        if (match) menuMatches++;
      });
      $$(".menu__group", menu).forEach(function (group) {
        var rows = $$(".price-row", group);
        var groupHas = rows.some(function (r) { return r.style.display !== "none"; });
        group.style.display = groupHas ? "" : "none";
        if (groupHas && !menu.hidden) anyVisible = true;
      });
      $$(".price-sub", menu).forEach(function (sub) {
        var list = sub.nextElementSibling;
        if (!list) return;
        var rows = $$(".price-row", list);
        var has = rows.some(function (r) { return r.style.display !== "none"; });
        sub.style.display = has ? "" : "none";
      });
      if (menuMatches === 0 && emptyState) menu.classList.add("is-empty");
    });

    if (emptyState) emptyState.classList.toggle("is-visible", q.length > 0 && !anyVisible);
  }

  if (searchInput) {
    on(searchInput, "input", applyFilter);
    on(doc, "keydown", function (e) {
      if (e.key === "/" && doc.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  /* --------------------------------------------------- contact form (WA) */
  var contactForm = $("[data-contact-form]");
  if (contactForm) {
    on(contactForm, "submit", function (e) {
      e.preventDefault();
      var data = new FormData(contactForm);
      var lines = [
        "Hi Valentino X Salon, I'd like to book an appointment.",
        "",
        "Name: " + (data.get("name") || "-"),
        "Phone: " + (data.get("phone") || "-"),
        "Service: " + (data.get("service") || "-"),
        "Message: " + (data.get("message") || "-")
      ];
      var number = contactForm.getAttribute("data-wa") || "919006445333";
      var url = "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
      var note = $(".form__note", contactForm);
      if (note) note.textContent = "Opening WhatsApp with your message — press send there and we'll reply shortly.";
    });
  }

  /* -------------------------------------------------- open / closed pill */
  var statusPills = $$("[data-open-status]");
  if (statusPills.length) {
    // Salon hours: 10:00 – 20:00 daily, Asia/Kolkata (UTC+5:30)
    var now = new Date();
    var utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    var istMinutes = (utcMinutes + 330) % 1440;
    var open = istMinutes >= 600 && istMinutes < 1200;
    statusPills.forEach(function (pill) {
      pill.classList.toggle("is-closed", !open);
      var label = $("span:last-child", pill);
      if (label) {
        label.textContent = open ? "Open now · until 8 PM" : "Closed · opens 10 AM";
      }
    });
  }

  /* ------------------------------------------------------------- footer yr */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
