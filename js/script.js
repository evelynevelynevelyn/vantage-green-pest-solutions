/* Generated site interactivity */
(function () {
  'use strict';
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
    document.addEventListener('click', function (e) {
      if (!navLinks.classList.contains('open')) return;
      if (navLinks.contains(e.target) || navToggle.contains(e.target)) return;
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  }

  var nav = document.getElementById('nav');
  var toTop = document.getElementById('toTop');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 20);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var siblings = Array.prototype.slice.call(el.parentElement ? el.parentElement.children : []);
          var idx = siblings.indexOf(el);
          setTimeout(function () { el.classList.add('visible'); }, Math.min(idx, 6) * 90);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  var track = document.getElementById('reviewsTrack');
  var prev = document.getElementById('reviewPrev');
  var next = document.getElementById('reviewNext');
  if (track && prev && next) {
    function step() {
      var card = track.querySelector('.review-card');
      if (!card) return 320;
      var gap = parseInt(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '22', 10) || 22;
      return card.offsetWidth + gap;
    }
    next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    var isDown = false, startX = 0, startScroll = 0;
    track.addEventListener('pointerdown', function (e) { isDown = true; startX = e.clientX; startScroll = track.scrollLeft; track.style.cursor = 'grabbing'; });
    track.addEventListener('pointermove', function (e) { if (!isDown) return; track.scrollLeft = startScroll - (e.clientX - startX); });
    function endDrag() { isDown = false; track.style.cursor = ''; }
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointerleave', endDrag);
  }

  var stats = document.querySelectorAll('.stat__num');
  if ('IntersectionObserver' in window && stats.length) {
    var seen = new WeakSet();
    var statIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || seen.has(entry.target)) return;
        seen.add(entry.target);
        animateStat(entry.target);
        statIO.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    stats.forEach(function (s) { statIO.observe(s); });
  }
  function animateStat(el) {
    var raw = el.getAttribute('data-count') || el.textContent;
    var target = parseFloat(String(raw).replace(/[^0-9.]/g, ''));
    if (isNaN(target)) return;
    var hasDecimal = el.getAttribute('data-decimal') === '1' || raw.indexOf('.') > -1;
    var suffix = String(raw).replace(/[0-9.]/g, '') || '';
    if (/[+]/.test(raw)) suffix = '+';
    if (/%/.test(raw)) suffix = '%';
    var dur = 1400, start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = (hasDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = (hasDecimal ? target.toFixed(1) : target) + suffix;
    }
    requestAnimationFrame(tick);
  }

  var sections = document.querySelectorAll('section[id]');
  var navAnchors = navLinks ? navLinks.querySelectorAll('a[href^="#"]') : [];
  if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.getAttribute('id');
        navAnchors.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); });
      });
    }, { threshold: 0.4, rootMargin: '-80px 0px -50% 0px' });
    sections.forEach(function (s) { navIO.observe(s); });
  }
})();