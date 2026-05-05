//  IMPORTANT 
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
// ─────────────────────────────────────────────────────────────
// All interactivity. Runs AFTER loader.js fires 'partialsReady'
// ─────────────────────────────────────────────────────────────

document.addEventListener('partialsReady', function () {

  /* ── LOADER hide ───────────────────────────────────────── */
  window.addEventListener('load', function () {
    setTimeout(function () {
      var l = document.getElementById('loader');
      if (l) l.classList.add('hide');
    }, 1800);
  });

  setTimeout(function () {
    var l = document.getElementById('loader');
    if (l) l.classList.add('hide');
  }, 2000);

  /* ── CUSTOM CURSOR ─────────────────────────────────────── */
  var cursor = document.getElementById('cursor');
  var ring   = document.getElementById('cursorRing');

  if (cursor && ring) {
    document.addEventListener('mousemove', function (e) {
      cursor.style.left = (e.clientX - 9)  + 'px';
      cursor.style.top  = (e.clientY - 9)  + 'px';
      ring.style.left   = (e.clientX - 19) + 'px';
      ring.style.top    = (e.clientY - 19) + 'px';
    });

    document.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        cursor.style.transform = 'scale(2.5)';
      });
      el.addEventListener('mouseleave', function () {
        cursor.style.transform = 'scale(1)';
      });
    });
  }

  /* ── NAV SCROLL STYLE ──────────────────────────────────── */
  window.addEventListener('scroll', function () {
    var nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ── MOBILE NAV ────────────────────────────────────────── */
  window.openMob  = function () {
    document.getElementById('mobNav').classList.add('open');
  };

  window.closeMob = function () {
    document.getElementById('mobNav').classList.remove('open');
  };

  /* ── SMOOTH SCROLL ─────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ── SCROLL REVEAL ─────────────────────────────────────── */
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.why-card, .t-card, .p-step, .reveal, .htype-block, .process-step, .product-card, .testimonial-card'
  ).forEach(function (el) {
    revealObs.observe(el);
  });

  /* ── COUNTER ───────────────────────────────────────────── */
  var cObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        animateCounter(en.target);
        cObs.unobserve(en.target);
      }
    });
  });

  document.querySelectorAll('.counter').forEach(function (el) {
    cObs.observe(el);
  });

  function animateCounter(el) {
    var target = parseInt(el.dataset.target, 10);
    var step   = target / (2000 / 16);
    var current = 0;

    var timer = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 16);
  }

  /* ── SIZE PICKER ───────────────────────────────────────── */
  window.pickVar = function (gridId, card) {
    document.querySelectorAll('#' + gridId + ' .var-card').forEach(function (c) {
      c.classList.remove('active');
    });
    card.classList.add('active');
  };

}); // end partialsReady

// ─────────────────────────────────────────────────────────────
// SAVE SCROLL BEFORE NAVIGATION
// ─────────────────────────────────────────────────────────────


document.addEventListener("click", function(e) {

  const block = e.target.closest(".htype-block");
  if (!block) return;

  if (
    e.target.closest(".order-btn") ||
    e.target.closest(".var-card") ||
    e.target.closest(".prod-card")
  ) return;

  const type = block.dataset.type;
  if (!type) return;

  sessionStorage.setItem("scrollPos", window.scrollY);

  window.location.href = "product.html?type=" + type;

});



// ─────────────────────────────────────────────
// BACK BUTTON SCROLL 
// ─────────────────────────────────────────────

window.addEventListener("pageshow", function (event) {

  const navEntry = performance.getEntriesByType("navigation")[0];
  const navType = navEntry ? navEntry.type : "navigate";

  const scrollPos = sessionStorage.getItem("scrollPos");

  // ✅ ONLY restore on BACK
  if (navType === "back_forward" && scrollPos) {

    let attempts = 0;

    const interval = setInterval(() => {
      window.scrollTo(0, parseInt(scrollPos));

      attempts++;

      // Stop after layout stabilizes
      if (attempts > 15) {
        clearInterval(interval);
      }
    }, 100);

  }

  // ✅ CLEAR on refresh / normal load
  if (navType === "reload" || navType === "navigate") {
    sessionStorage.removeItem("scrollPos");
  }

});

