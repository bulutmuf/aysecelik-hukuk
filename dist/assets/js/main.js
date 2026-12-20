(function () {
  "use strict";

  /* Page loading bar */
  var loader = document.querySelector(".page-loader");
  if (loader) {
    var bar = loader.querySelector("span");
    var progress = 0;
    var raf = null;
    var finished = false;

    function tick() {
      progress += (88 - progress) * 0.045;
      bar.style.width = progress.toFixed(1) + "%";
      raf = requestAnimationFrame(tick);
    }

    function reveal() {
      bar.style.width = "100%";
      document.documentElement.classList.add("is-ready");
      setTimeout(function () {
        loader.style.opacity = "0";
        document.documentElement.classList.remove("js-loading");
      }, 420);
    }

    function finish() {
      if (finished) return;
      finished = true;
      if (raf) cancelAnimationFrame(raf);
      /* reveal only once the webfonts are ready, so no visible font swap */
      var fonts = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      var timeout = new Promise(function (resolve) { setTimeout(resolve, 1500); });
      Promise.race([fonts, timeout]).then(reveal);
    }

    raf = requestAnimationFrame(tick);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    setTimeout(finish, 3200);
  }

  /* Hero slider */
  var hero = document.querySelector("[data-hero]");
  if (hero) {
    var slides = Array.prototype.slice.call(hero.querySelectorAll(".hero-slide"));
    var dots = Array.prototype.slice.call(hero.querySelectorAll(".hero-dots button"));
    var current = 0;
    var timer = null;

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) {
        s.classList.toggle("is-active", n === current);
        s.setAttribute("aria-hidden", n === current ? "false" : "true");
      });
      dots.forEach(function (d, n) {
        d.classList.toggle("is-active", n === current);
        d.setAttribute("aria-selected", n === current ? "true" : "false");
      });
    }

    function start() {
      stop();
      if (slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        timer = setInterval(function () { show(current + 1); }, 7000);
      }
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d, n) {
      d.addEventListener("click", function () { show(n); start(); });
    });
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", start);
    show(0);
    start();
  }

  /* Mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".mobile-menu");
  var mask = document.querySelector(".menu-mask");
  var closeBtn = document.querySelector(".menu-close");

  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    if (mask) mask.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && closeBtn) closeBtn.focus();
  }
  if (toggle) toggle.addEventListener("click", function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); if (toggle) toggle.focus(); });
  if (mask) mask.addEventListener("click", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }
})();
