/* Mark Mentorship: sketch layer, mentee wall, live data, note builder, motion. No dependencies beyond rough.js. */
(function () {
  'use strict';

  var VIOLET = '#7c3aed';
  var INK = '#111';
  var root = document.documentElement;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- worked-with rows: copy each row once so the slide loops without a gap ---- */
  if (!reducedMotion.matches) {
    document.querySelectorAll('.marquee .track').forEach(function (track) {
      Array.prototype.slice.call(track.children).forEach(function (q) {
        var copy = q.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
        track.appendChild(copy);
      });
      track.parentNode.classList.add('is-looping');
    });
  }

  /* ---- sketch layer ---- */
  function drawSketches() {
    if (typeof rough === 'undefined') return;
    var els = document.querySelectorAll('[data-sketch]');
    els.forEach(function (el, i) {
      var old = el.querySelector(':scope > svg.sketch');
      if (old) old.remove();
      var w = el.offsetWidth;
      var h = el.offsetHeight;
      if (!w || !h) return;
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'sketch');
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      svg.setAttribute('aria-hidden', 'true');
      var kind = el.getAttribute('data-sketch');
      // stretch with the element when its shape changes before a redraw (print layout never fires resize); the ring keeps its shape
      if (kind !== 'circle') svg.setAttribute('preserveAspectRatio', 'none');
      var rc = rough.svg(svg);
      var seed = i + 7; // fixed per element: no jitter on redraw
      var opts = { stroke: INK, strokeWidth: 2.2, roughness: 1.6, bowing: 1.2, seed: seed };
      try {
        if (kind === 'box') {
          svg.appendChild(rc.rectangle(3, 3, w - 6, h - 6, opts));
        } else if (kind === 'underline') {
          svg.appendChild(rc.line(0, h - 2, w, h - 4, opts));
        } else if (kind === 'circle') {
          svg.appendChild(rc.ellipse(32, 26, 36, 36, opts)); // ring around the step number
        } else if (kind === 'highlight') {
          var g = rc.rectangle(0, 2, w, h - 4, {
            stroke: 'none', fill: VIOLET, fillStyle: 'solid', roughness: 2.2, seed: seed
          });
          g.setAttribute('opacity', '0.28');
          svg.appendChild(g);
        }
      } catch (e) { return; }
      el.insertBefore(svg, el.firstChild);
      el.classList.add('sketched');
    });
  }

  var redrawTimer;
  window.addEventListener('resize', function () {
    clearTimeout(redrawTimer);
    redrawTimer = setTimeout(drawSketches, 150);
  });

  // the hero highlight, and each .pull highlight as it scrolls in, wipes in once. style.css keeps the svg clipped
  // until .is-wiped is set, and only transitions an svg that was already on the page, so later redraws show it without replaying
  var wiping = false;
  function wipeHighlights() {
    if (wiping || !root.classList.contains('js-reveal')) return; // without .js-reveal nothing is clipped
    wiping = true;
    // it runs from far above the page, as in initReveal: a jump past a highlight does not leave it blank
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        void entry.target.offsetWidth; // commit the clipped state first, or there is nothing to transition from
        entry.target.classList.add('is-wiped');
      });
    }, { rootMargin: '99999px 0px -15% 0px' });
    document.querySelectorAll('.hero .swipe, .pull [data-sketch="highlight"]').forEach(function (el) { io.observe(el); });
  }

  /* ---- mentee wall ---- */
  function renderMentees() {
    var wall = document.getElementById('mentee-wall');
    if (!wall || typeof MENTEES === 'undefined' || !MENTEES.length) return;
    MENTEES.forEach(function (m) {
      var card = document.createElement('div');
      card.className = 'card';
      card.setAttribute('data-sketch', 'box');
      var h = document.createElement('h3');
      h.className = 'hand';
      if (m.linkedin) {
        var a = document.createElement('a');
        a.href = m.linkedin;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = m.name;
        h.appendChild(a);
      } else {
        h.textContent = m.name;
      }
      card.appendChild(h);
      if (m.role) {
        var r = document.createElement('p');
        r.className = 'aside';
        r.textContent = m.role;
        card.appendChild(r);
      }
      if (m.quote) {
        var q = document.createElement('p');
        q.textContent = '“' + m.quote + '”';
        card.appendChild(q);
      }
      wall.appendChild(card);
    });
    wall.hidden = false;
  }

  /* ---- contribution graph ---- */
  // assets/contrib.json comes from scripts/fetch-contrib.sh: one level digit (0-4) per day, oldest first
  function renderContrib(data) {
    var fig = document.getElementById('contrib');
    if (!fig || typeof rough === 'undefined') return;
    var levels = data.levels;
    var offset = new Date(data.start).getUTCDay(); // the first week starts mid-column
    var step = 22; // 18px cell + 4px gap
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 ' + Math.ceil((offset + levels.length) / 7) * step + ' ' + 7 * step);
    svg.setAttribute('aria-hidden', 'true');
    var rc = rough.svg(svg);
    for (var i = 0; i < levels.length; i++) {
      var level = +levels[i];
      var cell = rc.rectangle(Math.floor((offset + i) / 7) * step + 2, (offset + i) % 7 * step + 2, 18, 18, level
        ? { stroke: 'none', fill: VIOLET, fillStyle: 'solid', roughness: 0.9, seed: i + 1 }
        : { stroke: INK, strokeWidth: 1, roughness: 1, seed: i + 1 });
      cell.setAttribute('opacity', level ? 0.1 + 0.225 * level : 0.3);
      svg.appendChild(cell);
    }
    // the calendar runs a few days past a year; the caption counts the last 365 only
    var year = levels.length > 365 ? levels.slice(-365) : levels;
    var numbers = { total: data.total.toLocaleString('en-US'), active: year.replace(/0/g, '').length };
    document.querySelectorAll('[data-contrib]').forEach(function (el) {
      el.textContent = numbers[el.getAttribute('data-contrib')];
    });
    var scroller = fig.querySelector('.contrib-scroll');
    scroller.appendChild(svg);
    fig.hidden = false;
    scroller.scrollLeft = scroller.scrollWidth; // narrow screens open on the most recent weeks
    arriveAtNote(); // the graph pushed the note section down
  }

  /* ---- note builder ---- */
  // one line per field, in the order of the drawing beside it
  var NOTE_LINES = ['who', 'aiming', 'built', 'stuck'];
  var NOTE_FREE_LIMIT = 200; // LinkedIn: 200 characters on a free account, 300 on Premium

  var arriveAtNote = function () {}; // initNoteBuilder sets it when the address ends in #note

  function initNoteBuilder() {
    var form = document.getElementById('note-builder');
    if (!form) return;
    var out = document.getElementById('note-out');
    var copy = document.getElementById('note-copy');
    var copied = document.getElementById('note-copied');
    var meta = form.querySelector('.note-meta');
    var wasOver = false;
    function linePrefix(input) {
      return input.getAttribute('data-prefix') || '';
    }
    function build() {
      var note = NOTE_LINES.map(function (name) {
        var input = form.elements[name];
        var value = input.value.trim();
        return value && linePrefix(input) + value;
      }).filter(Boolean).join('\n');
      var over = note.length > NOTE_FREE_LIMIT;
      out.textContent = note;
      document.getElementById('note-count').textContent = note.length;
      document.getElementById('note-limit').textContent = NOTE_FREE_LIMIT; // the page shows the same limit the warning uses
      document.getElementById('note-over').hidden = !over;
      if (over && !wasOver) { // shake the counter line once, at the moment the note crosses the limit
        meta.classList.remove('shake');
        void meta.offsetWidth; // restart the animation if it is still on from last time
        meta.classList.add('shake');
      }
      wasOver = over;
      copy.disabled = !note;
      copied.hidden = true;
    }
    function showCopied() {
      copied.hidden = true;
      void copied.offsetWidth; // a second click replays the pop
      copied.hidden = false;
      // the next step is in LinkedIn: show what to press there
      var paste = document.getElementById('note-paste');
      if (paste) paste.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
    }
    // no clipboard access (plain http, or the browser said no): select the note so it can be copied by hand
    function recordCopy() {
      // only after the text is actually on the clipboard
      gtag('event', 'note_copy');
      clarity('event', 'note_copy');
    }
    function selectNote() {
      var range = document.createRange();
      range.selectNodeContents(out);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try {
        if (document.execCommand('copy')) { // the old route still works in most of those cases
          selection.removeAllRanges();
          recordCopy();
          showCopied();
        }
      } catch (e) {}
    }
    function copyNote() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        var text = out.textContent;
        navigator.clipboard.writeText(text).then(function () {
          recordCopy();
          if (out.textContent === text) showCopied(); // edited while the write was pending: the clipboard holds the old draft
        }, selectNote);
      } else {
        selectNote();
      }
    }
    form.addEventListener('input', build);
    copy.addEventListener('click', copyNote);
    // the LinkedIn button copies a written note on the way out; the link itself still opens LinkedIn
    var go = document.getElementById('note-go');
    if (go) go.addEventListener('click', function () { if (out.textContent) copyNote(); });
    form.hidden = false;
    // the quiz (and track pages) hand off as ?aiming= and ?stuck=; fill the fields, then drop only those params
    var params = new URLSearchParams(location.search);
    var filled = false;
    ['aiming', 'stuck'].forEach(function (k) {
      if (!params.has(k)) return;
      form.elements[k].value = params.get(k).trim().slice(0, form.elements[k].maxLength);
      params.delete(k);
      filled = true;
    });
    var search = params.toString();
    history.replaceState(null, '', location.pathname + (search ? '?' + search : '') + location.hash);
    build();
    if (location.hash === '#note') {
      var busy = false; // the reader is already scrolling, clicking or typing: leave them there
      ['wheel', 'pointerdown', 'keydown'].forEach(function (type) {
        window.addEventListener(type, function () { busy = true; }, { once: true, passive: true });
      });
      arriveAtNote = function () {
        if (busy) return;
        document.getElementById('note').scrollIntoView({ behavior: 'instant', block: 'start' });
        if (filled) form.elements.stuck.focus({ preventScroll: true }); // from the quiz or a track page: the stuck line is next to edit
      };
      // the browser repeats its own hash jump until the page has loaded, so go there after that
      window.addEventListener('load', function () { setTimeout(arriveAtNote, 0); });
    }
  }

  /* ---- reveal on scroll ---- */
  // the script in <head> set .js-reveal before first paint; if it is gone, its failsafe already showed everything
  var REVEAL_DONE = 1100; // ms: the longest stagger (8 x 50) plus the 480 fade, with slack
  function initReveal() {
    if (!root.classList.contains('js-reveal')) return;
    document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (child, i) {
        child.setAttribute('data-reveal', '');
        child.style.setProperty('--i', Math.min(i, 8)); // cap the stagger so a long row does not lag
      });
      group.removeAttribute('data-reveal-group');
    });
    // the observed area runs from far above the page down to 8% short of the viewport's bottom edge, so
    // an element counts once it scrolls in, and also when a reload or a jump lands below it: nothing
    // stays blank behind the reader. a hidden element never counts, and waits here until it is unhidden
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el); // once only
        el.classList.add('is-visible');
        setTimeout(function () {
          // done: drop the hooks, so the reveal's transition and delay do not leak into hover
          el.removeAttribute('data-reveal');
          el.classList.remove('is-visible');
          el.style.removeProperty('--i');
        }, REVEAL_DONE);
      });
    }, { rootMargin: '99999px 0px -8% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
    window.revealReady = true; // tells the failsafe in <head> to stand down
  }

  /* ---- header: scrolled line, current section, mobile sections drawer ---- */
  function initHeader() {
    function onScroll() { root.classList.toggle('is-scrolled', window.scrollY > 8); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var nav = document.querySelector('.site-nav');
    var toggle = document.getElementById('nav-toggle');
    function setNavOpen(open) {
      if (!nav || !toggle) return;
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'close sections' : 'open sections');
    }
    function closeNav() { setNavOpen(false); }
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        setNavOpen(toggle.getAttribute('aria-expanded') !== 'true');
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', closeNav);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeNav();
      });
      document.addEventListener('click', function (e) {
        if (!nav.classList.contains('is-open')) return;
        if (nav.contains(e.target) || toggle.contains(e.target)) return;
        closeNav();
      });
      window.addEventListener('resize', function () {
        if (window.matchMedia('(min-width: 641px)').matches) closeNav();
      });
    }

    if (!nav || !('IntersectionObserver' in window)) return;
    var links = nav.querySelectorAll('a[href^="#"]');
    function mark(id) {
      links.forEach(function (a) {
        if (a.getAttribute('href') !== '#' + id) { a.removeAttribute('aria-current'); return; }
        a.setAttribute('aria-current', 'location');
      });
    }
    // the root is squeezed to a line 30% down the viewport: the section crossing it is the one being read.
    // sections without a nav link clear the mark
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) mark(entry.target.id); });
    }, { rootMargin: '-30% 0px -70% 0px' });
    document.querySelectorAll('main > section').forEach(function (section) { spy.observe(section); });
  }

  /* ---- print ---- */
  // closed answers would be missing from the paper: open them for the print, close them again after
  var openedForPrint = [];
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details:not([open])').forEach(function (d) {
      d.open = true;
      openedForPrint.push(d);
    });
  });
  window.addEventListener('afterprint', function () {
    openedForPrint.forEach(function (d) { d.open = false; });
    openedForPrint = [];
  });

  /* ---- clicks to the sister site ---- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="https://marklearndata.com"]');
    if (!a) return;
    gtag('event', 'course_click', { link_url: a.origin + a.pathname + a.hash });
    clarity('event', 'course_click');
  });

  /* ---- cookie choice ---- */
  // the <head> script already applied a stored choice; this asks once and lets the footer reopen it
  function initConsent() {
    var banner = document.getElementById('consent');
    if (!banner) return;
    var choice;
    try { choice = localStorage.getItem('consent'); } catch (e) {}
    banner.hidden = choice === 'yes' || choice === 'no';
    banner.addEventListener('click', function (e) {
      var answer = e.target.getAttribute('data-consent');
      if (!answer) return;
      var a = answer === 'yes' ? 'granted' : 'denied';
      gtag('consent', 'update', { analytics_storage: a });
      clarity('consentv2', { analytics_Storage: a, ad_Storage: 'denied' });
      try { localStorage.setItem('consent', answer); } catch (e) {}
      banner.hidden = true;
    });
    var reopen = document.getElementById('consent-open');
    if (reopen) reopen.addEventListener('click', function () { banner.hidden = false; });
  }

  /* ---- boot ---- */
  if (typeof rough === 'undefined') root.classList.add('no-rough'); // style.css: keep the flat highlight
  renderMentees();
  initReveal(); // after the mentee wall, so its cards are staggered too
  initHeader();
  initNoteBuilder();
  initConsent();
  // live data is optional: without a file its section stays hidden and stats keep their static numbers
  function load(file, render) {
    fetch(file)
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(render)
      .catch(function () {});
  }
  if (document.getElementById('contrib')) load('assets/contrib.json', renderContrib);
  if (document.getElementById('qdbd-month')) load('assets/qdbd.json', function (data) {
    // a string such as "unavailable" would render as NaN+; the refresh script rejects those, this is the backstop
    if (typeof data.last_month !== 'number' || !(data.last_month > 0)) return;
    document.getElementById('qdbd-month').textContent = (Math.floor(data.last_month / 100) * 100).toLocaleString('en-US') + '+';
  });
  // fonts shift element sizes; draw after they load, with a fallback
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      drawSketches();
      wipeHighlights(); // sizes are final now, so the wipe will not be cut off by another redraw
    });
  }
  drawSketches();
  setTimeout(wipeHighlights, 1500); // fonts that never settle must not leave a highlight hidden
})();
