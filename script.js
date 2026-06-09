/* Ibrahim Elorch · Supply Chain × Data
   1. Révélation des sections au défilement
   2. Mise en évidence de la section active dans la navigation
   3. Compteurs animés des KPI
   4. Année du pied de page
*/

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* ---------- 1. Révélation au défilement ---------- */

  var revealEls = document.querySelectorAll(".reveal");

  if (hasIO && !reducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- 2. Scroll-spy navigation ---------- */

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav-links a")
  );

  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "true");

        if (window.matchMedia("(max-width: 760px)").matches) {
          link.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "nearest",
            inline: "center"
          });
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (hasIO) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* ---------- 3. Compteurs KPI ---------- */
  /* Les valeurs finales sont déjà dans le HTML : sans JavaScript ou en
     mouvement réduit, elles restent affichées telles quelles. */

  var counters = document.querySelectorAll(".kpi-num[data-target]");

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10);
    if (isNaN(target)) { return; }

    var duration = 1100;
    var start = null;

    function step(timestamp) {
      if (!start) { start = timestamp; }
      var progress = Math.min((timestamp - start) / duration, 1);
      el.textContent = Math.round(target * easeOutCubic(progress));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    window.requestAnimationFrame(step);
  }

  if (counters.length && hasIO && !reducedMotion) {
    var countObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            el.textContent = "0";
            animateCounter(el);
            countObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (el) {
      countObserver.observe(el);
    });
  }

  /* ---------- 4. Année ---------- */

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
