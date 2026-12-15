// Landing page motion and navigation. Everything is readable without this script.
//  - the header becomes a floating bar once the page scrolls
//  - on phones, the site links fold behind a menu button
//  - the scene in view is marked active (it comes into focus) and the hero trail marks it too
//  - demonstrations and figures are marked as they arrive, for browsers without scroll-driven animation
(function () {
  'use strict';
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
  var header = document.querySelector('.q-header');

  // Header: a floating bar after the first bit of scrolling
  if (header) {
    var tick = function () { header.classList.toggle('is-scrolled', window.scrollY > 40); };
    addEventListener('scroll', tick, { passive: true }); tick();
  }

  // Phones: a menu button that shows and hides the site links
  var nav = document.getElementById('q-nav');
  if (header && nav) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'q-menu';
    btn.setAttribute('aria-controls', 'q-nav'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Menu');
    btn.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 6h14M3 14h14"/></svg>';
    nav.parentNode.insertBefore(btn, nav);
    var setOpen = function (open) { header.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    btn.addEventListener('click', function () { setOpen(!header.classList.contains('is-open')); });
    each(nav.querySelectorAll('a'), function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && header.classList.contains('is-open')) { setOpen(false); btn.focus(); } });
  }

  if (!('IntersectionObserver' in window)) {
    each(document.querySelectorAll('.scene'), function (s) { s.classList.add('is-active'); });
    each(document.querySelectorAll('.scene-figure, .demo'), function (el) { el.classList.add('is-in'); });
    return;
  }

  // The scene in the middle of the screen is active; the trail in the hero follows it (and clears back at the hero)
  var trail = document.querySelectorAll('.q-trail a');
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.target.classList.contains('scene')) e.target.classList.toggle('is-active', e.isIntersecting);
      if (!e.isIntersecting) return;
      each(trail, function (a) { if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    });
  }, { rootMargin: '-35% 0px -35% 0px' });
  each(document.querySelectorAll('.q-hero, .scene'), function (s) { spy.observe(s); });
  // a scene reached by its link is active straight away, so its words are never dim when they are read
  each(document.querySelectorAll('a[href^="#scene-"]'), function (a) {
    a.addEventListener('click', function () { var s = document.getElementById(a.getAttribute('href').slice(1)); if (s) s.classList.add('is-active'); });
  });

  // Demonstrations and figures: once in, they stay in
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  each(document.querySelectorAll('.scene-figure, .demo'), function (el) { seen.observe(el); });
})();
