/* =========================================================
   main.js - shared by all pages
   1) Arabic / English language switch
   2) Mobile menu
   3) Animated counters, back-to-top button, footer year
   ========================================================= */
(function () {
  "use strict";

  // Attributes that can be translated (data-ar-ATTR / data-en-ATTR)
  var ATTRS = ["placeholder", "alt", "title", "aria-label"];
  var lang = "ar";

  try {
    lang = localStorage.getItem("lang") || "ar";
  } catch (e) {
    lang = "ar";
  }

  function applyLang(l) {
    lang = l === "en" ? "en" : "ar";
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    // Text content
    document.querySelectorAll("[data-ar]").forEach(function (el) {
      var value = el.getAttribute("data-" + lang);
      if (value !== null) {
        el.textContent = value;
      }
    });

    // Attributes (placeholder, alt, ...)
    ATTRS.forEach(function (attr) {
      document
        .querySelectorAll("[data-ar-" + attr + "]")
        .forEach(function (el) {
          el.setAttribute(attr, el.getAttribute("data-" + lang + "-" + attr));
        });
    });

    var btn = document.getElementById("langBtn");
    if (btn) {
      btn.textContent = lang === "ar" ? "English" : "عربي";
    }

    try {
      localStorage.setItem("lang", lang);
    } catch (e) {
      /* storage not available - ignore */
    }

    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  applyLang(lang);

  var langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      applyLang(lang === "ar" ? "en" : "ar");
    });
  }

  // ----- Mobile menu -----
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ----- Footer year -----
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // ----- Animated counters -----
  var counters = document.querySelectorAll(".count");
  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    var step = Math.max(1, Math.round(target / 60));
    var current = 0;
    var timer = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current;
    }, 25);
  }

  if (counters.length) {
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach(function (c) {
        observer.observe(c);
      });
    } else {
      counters.forEach(runCounter);
    }
  }

  // ----- Back to top button -----
  var toTop = document.createElement("button");
  toTop.id = "toTop";
  toTop.type = "button";
  toTop.textContent = "↑";
  toTop.setAttribute("aria-label", "Back to top");
  document.body.appendChild(toTop);

  window.addEventListener("scroll", function () {
    toTop.classList.toggle("show", window.scrollY > 400);
  });
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
