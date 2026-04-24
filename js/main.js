/* ==========================================================================
   Ansh Chandpara — Portfolio
   ========================================================================== */
(function () {
  'use strict';

  // Current year in footer
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // ---- Nav scroll state ----
  var nav = document.getElementById('nav');
  var setNav = function () {
    if (!nav) return;
    if (window.scrollY > 60) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', setNav, { passive: true });
  setNav();

  // ---- Mobile menu ----
  var menuBtn = document.querySelector('.nav__menu');
  var mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn && mobileMenu) {
    mobileMenu.hidden = false;
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menuBtn.classList.remove('is-open');
        mobileMenu.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Reveal on scroll ----
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Stagger a little if multiple children of same parent enter together
          var delay = parseInt(entry.target.dataset.revealDelay || '0', 10);
          setTimeout(function () {
            entry.target.classList.add('in');
          }, delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el, i) {
      // Gently stagger cards
      if (el.classList.contains('card')) {
        el.dataset.revealDelay = String((i % 4) * 80);
      }
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Work filters ----
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('#grid .card');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      var f = btn.dataset.filter;
      cards.forEach(function (c) {
        if (f === 'all' || c.dataset.cat === f) c.classList.remove('hide');
        else c.classList.add('hide');
      });
    });
  });

  // ---- Subtle parallax on hero video ----
  var heroVideo = document.querySelector('.hero__video');
  if (heroVideo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', function () {
      var y = Math.min(window.scrollY, 600);
      heroVideo.style.transform = 'translate3d(0,' + (y * 0.12) + 'px,0) scale(1.02)';
    }, { passive: true });
  }
})();
