// Reading pages: small progressive enhancements. Every page works without this script.
(function () {
  'use strict';

  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  // Arrows are small drawn icons, not text characters, and are hidden from screen readers.
  var ARROWS = { left: 'M13 8H3M7 4 3 8l4 4', right: 'M3 8h10M9 4l4 4-4 4', up: 'M8 13V3M4 7l4-4 4 4' };
  function arrow(dir) { return '<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="' + ARROWS[dir] + '"/></svg>'; }
  function label(el, dir, text, after) {
    el.textContent = text;
    el.insertAdjacentHTML(after ? 'beforeend' : 'afterbegin', arrow(dir));
  }

  // Tables wider than the screen say so.
  function tableHints() {
    each(document.querySelectorAll('.table-wrap'), function (wrap) {
      var hint = null;
      var check = function () {
        var wide = wrap.scrollWidth > wrap.clientWidth + 1;
        if (wide && !hint) {
          hint = document.createElement('p'); hint.className = 'scroll-hint'; hint.textContent = 'This table scrolls sideways.';
          wrap.insertAdjacentElement('afterend', hint);
        } else if (!wide && hint) { hint.remove(); hint = null; }
      };
      check(); addEventListener('resize', check);
    });
  }

  // A way back on long pages: the section list carries "back" links, and narrow screens get a floating Top button.
  function wayBack() {
    var sheet = document.querySelector('.sheet'); if (!sheet) return;
    var pills = document.querySelectorAll('.site-actions a.pill'), hub = pills[pills.length - 1];
    var rail = sheet.querySelector('.rail');
    if (!rail) {
      rail = document.createElement('nav'); rail.className = 'rail'; rail.setAttribute('aria-label', 'Page navigation');
      sheet.insertBefore(rail, sheet.firstChild);
    }
    var box = document.createElement('div'); box.className = 'rail-back';
    if (hub) { var a = document.createElement('a'); a.href = hub.getAttribute('href'); label(a, 'left', /hub/i.test(hub.textContent) ? 'Back to module hub' : hub.textContent.trim()); box.appendChild(a); }
    var up = document.createElement('a'); up.href = '#main'; label(up, 'up', 'Back to top');
    up.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0 }); var m = document.getElementById('main'); if (m) { m.setAttribute('tabindex', '-1'); m.focus({ preventScroll: true }); } });
    box.appendChild(up); rail.insertBefore(box, rail.firstChild);
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'to-top'; label(btn, 'up', 'Top'); btn.setAttribute('aria-label', 'Back to top');
    btn.addEventListener('click', function () { window.scrollTo({ top: 0 }); });
    document.body.appendChild(btn);
    var tick = function () { btn.classList.toggle('on', window.scrollY > 700); };
    addEventListener('scroll', tick, { passive: true }); tick();
  }

  // Modules menu: mark the module being read, and close the menu on Escape or a click elsewhere.
  function modulesMenu() {
    var menu = document.querySelector('.pill-menu'); if (!menu) return;
    each(menu.querySelectorAll('a'), function (a) {
      if (location.pathname.indexOf(new URL(a.href, location.href).pathname) === 0) a.setAttribute('aria-current', 'page');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
    document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  }

  // The header gains a hairline once the page has scrolled under it.
  function headerShadow() {
    var head = document.querySelector('.site-header'); if (!head) return;
    var tick = function () { head.classList.toggle('is-scrolled', window.scrollY > 8); };
    addEventListener('scroll', tick, { passive: true }); tick();
  }

  // Paged reading (opt-in: <body data-paged>). Each section shows on its own, turned with the section list,
  // the page controls or the arrow keys. Every section keeps its own address (#id), "Show everything on one page"
  // restores the long page, and printing always prints everything. Without this script the page is one long page.
  function paged() {
    if (!document.body.hasAttribute('data-paged')) return false;
    var chapters = Array.prototype.slice.call(document.querySelectorAll('.chapters > .chapter'));
    if (chapters.length < 3) return false;
    var root = document.documentElement, holder = chapters[0].parentNode;
    var links = Array.prototype.slice.call(document.querySelectorAll('.rail a[href^="#"]'));
    var current = -1, all = false;
    try { all = sessionStorage.getItem('paged-all') === '1'; } catch (_) {}

    var nav = document.createElement('nav'); nav.className = 'pager'; nav.setAttribute('aria-label', 'Pages of this entry');
    var mk = function (cls) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; return b; };
    var prev = mk('pager-turn pager-prev'), next = mk('pager-turn pager-next'), toggle = mk('pager-all');
    var count = document.createElement('p'); count.className = 'pager-count'; count.setAttribute('aria-live', 'polite');
    nav.appendChild(prev); nav.appendChild(count); nav.appendChild(next); nav.appendChild(toggle);
    holder.appendChild(nav);
    var bar = document.createElement('div'); bar.className = 'pager-progress'; bar.setAttribute('aria-hidden', 'true');
    var fill = document.createElement('span'); bar.appendChild(fill); holder.insertBefore(bar, holder.firstChild);

    var title = function (i) { var h = chapters[i].querySelector('h2'); return h ? h.textContent.trim() : ''; };
    var indexOf = function (id) {
      var el = id && document.getElementById(id); if (!el) return -1;
      for (var i = 0; i < chapters.length; i++) if (chapters[i] === el || chapters[i].contains(el)) return i;
      return -1;
    };
    var turnLabel = function (b, back, i) {
      b.hidden = i < 0 || i >= chapters.length; if (b.hidden) return;
      b.innerHTML = '<span class="dir"></span><span class="name"></span>';
      label(b.firstChild, back ? 'left' : 'right', back ? 'Previous page' : 'Next page', !back); b.lastChild.textContent = title(i);
    };
    var render = function () {
      root.classList.toggle('paged', !all);
      chapters.forEach(function (c, i) { c.classList.toggle('is-current', i === current); });
      links.forEach(function (a) {
        if (!all && indexOf(a.getAttribute('href').slice(1)) === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      prev.hidden = next.hidden = count.hidden = bar.hidden = all;
      fill.style.transform = 'scaleX(' + ((current + 1) / chapters.length) + ')';
      if (!all) {
        turnLabel(prev, true, current - 1); turnLabel(next, false, current + 1);
        count.textContent = 'Page ' + (current + 1) + ' of ' + chapters.length;
      }
      toggle.textContent = all ? 'Read one page at a time' : 'Show everything on one page';
    };
    var go = function (i, opts) {
      opts = opts || {};
      if (i < 0 || i >= chapters.length) return;
      current = i; render();
      chapters[i].setAttribute('data-turn', '');
      if (opts.hash !== false) { try { history.replaceState(null, '', '#' + chapters[i].id); } catch (_) {} }
      if (opts.focus) {
        var top = chapters[i].getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: top });
        var h = chapters[i].querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      }
    };
    var fromHash = function (focus) {
      var id = decodeURIComponent(location.hash.slice(1)), i = indexOf(id);
      if (i < 0) { if (current < 0) go(0, { hash: false }); return; }
      go(i, { hash: false, focus: false });
      var el = document.getElementById(id);
      if (focus && el) el.scrollIntoView();
    };

    prev.addEventListener('click', function () { go(current - 1, { focus: true }); });
    next.addEventListener('click', function () { go(current + 1, { focus: true }); });
    toggle.addEventListener('click', function () {
      all = !all; try { sessionStorage.setItem('paged-all', all ? '1' : '0'); } catch (_) {}
      render(); if (!all) go(current, { focus: true });
    });
    // any same-page link (section list, in-text cross-reference) turns to the page that holds its target
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || all) return;
      var id = a.getAttribute('href').slice(1), i = indexOf(id); if (i < 0) return;
      e.preventDefault(); go(i, { hash: false });
      try { history.pushState(null, '', '#' + id); } catch (_) {}
      var el = document.getElementById(id);
      if (el === chapters[i]) go(i, { focus: true, hash: false }); else el.scrollIntoView();
    });
    addEventListener('hashchange', function () { if (!all) fromHash(true); });
    document.addEventListener('keydown', function (e) {
      if (all || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      var t = e.target, tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'VIDEO' || tag === 'AUDIO' || (t && t.isContentEditable)) return;
      if (t && t.closest && t.closest('.table-wrap, .code-block')) return;   // arrows scroll these sideways
      if (e.key === 'ArrowRight') go(current + 1, { focus: true });
      else if (e.key === 'ArrowLeft') go(current - 1, { focus: true });
    });
    fromHash(true);
    return true;
  }

  // On a long page, the section list marks the section in view.
  function sectionSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = Array.prototype.slice.call(document.querySelectorAll('.rail a[href^="#"]'));
    if (!links.length) return;
    var visible = {};
    var mark = function () {
      var current = null;
      links.forEach(function (a) { if (current === null && visible[a.getAttribute('href').slice(1)]) current = a; });
      links.forEach(function (a) { if (a === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      mark();
    }, { rootMargin: '-20% 0px -55% 0px' });
    links.forEach(function (a) { var el = document.getElementById(a.getAttribute('href').slice(1)); if (el) spy.observe(el); });
  }

  function enhance() {
    tableHints();
    wayBack();
    modulesMenu();
    headerShadow();
    if (!paged()) sectionSpy();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance); else enhance();
})();
