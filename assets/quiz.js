/* Mark Mentorship quiz: pick a track, one question at a time, lock each answer, score per topic, name the weakest, hand off to the note builder. */
(function () {
  'use strict';

  // topics per track, in result order; a tie for weakest goes to the first
  var TRACKS = {
    da: ['sql', 'stats', 'dash', 'python'],
    ae: ['sql', 'dbt', 'model', 'git'],
    de: ['sql', 'python', 'spark', 'git']
  };
  var qs = document.querySelectorAll('fieldset.q');
  var result = document.getElementById('quiz-result');
  var noteLink = document.getElementById('quiz-note');
  var picks = document.querySelectorAll('.pick [data-track]');
  if (!qs.length || !result) return;
  var quiz = document.querySelector('.quiz');
  var picker = document.querySelectorAll('.quiz > h1 ~ p:not([class]), .pick-prompt, .pick');
  var head = document.querySelector('.q-head');
  var ticks = document.querySelectorAll('.q-ticks i');
  var nav = document.querySelector('.q-nav');
  var back = document.getElementById('quiz-back');
  var next = document.getElementById('quiz-next');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var KEY = 'quiz-';
  var run = [];     // the questions of this track, in page order
  var answers = []; // per question of run: the number of the picked choice
  var at = 0;       // the question on screen; run.length is the result
  var sent = false; // quiz_done goes out once per run, not again after a reload
  var track = '';
  var weakest = '';
  var worst = 0;

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  // one entry per track, so a change of track loses nothing. this tab only, so Back from a course link and a reload land where the visitor was; storage can be blocked
  function save() {
    try { sessionStorage.setItem(KEY + track, JSON.stringify({ answers: answers, at: at, sent: sent })); } catch (e) {}
  }
  function saved(t) {
    try { return JSON.parse(sessionStorage.getItem(KEY + t)) || {}; } catch (e) { return {}; }
  }

  function setNoteLink() {
    var aiming = document.querySelector('.pick [data-track="' + track + '"]').textContent;
    noteLink.href = './?aiming=' + encodeURIComponent(aiming);
    if (!weakest) { noteLink.href += '#note'; return; } // full marks: the visitor writes "stuck"
    var label = result.querySelector('[data-w="' + weakest + '"]').textContent;
    var suffix = document.getElementById('quiz-suffix').textContent;
    noteLink.href += '&stuck=' + encodeURIComponent(label + ' (' + worst + '/3 ' + suffix + ')') + '#note';
  }

  // one course per topic under 3/3, weakest first; two topics can share a course
  function showCourses(topics, scores) {
    var box = result.querySelector('.take-courses');
    var list = box.querySelector('ul');
    var weak = topics.filter(function (t) { return scores[t] < 3; }).sort(function (a, b) { return scores[a] - scores[b]; });
    Array.prototype.forEach.call(list.children, function (li) { li.hidden = true; });
    weak.forEach(function (t) {
      var li = list.querySelector('[data-for~="' + t + '"]');
      if (!li.hidden) return;
      li.hidden = false;
      list.appendChild(li);
    });
    box.querySelector('[data-note="stats"]').hidden = weak.indexOf('stats') < 0;
    box.hidden = !weak.length;
  }

  function fillResult() {
    var topics = TRACKS[track];
    var list = result.querySelector('.scores');
    var scores = {};
    Array.prototype.forEach.call(list.children, function (li) { li.hidden = topics.indexOf(li.getAttribute('data-topic')) < 0; });
    topics.forEach(function (t) {
      scores[t] = run.filter(function (q) { return q.getAttribute('data-topic') === t && q.querySelector('.right.picked'); }).length;
      var li = list.querySelector('[data-topic="' + t + '"]');
      li.querySelector('strong').textContent = scores[t] + '/3';
      list.appendChild(li); // track order
      li.style.setProperty('--i', topics.indexOf(t));
    });
    weakest = topics.reduce(function (a, b) { return scores[b] < scores[a] ? b : a; });
    worst = scores[weakest];
    var full = worst === 3;
    if (full) weakest = '';
    each(list.children, function (li) { li.classList.toggle('is-weakest', li.getAttribute('data-topic') === weakest); });
    result.querySelector('.weakest').hidden = result.querySelector('.read-next').hidden = full;
    result.querySelector('.full-marks').hidden = !full;
    Array.prototype.forEach.call(result.querySelectorAll('[data-w], [data-read]'), function (el) {
      el.hidden = (el.getAttribute('data-w') || el.getAttribute('data-read')) !== weakest;
    });
    showCourses(topics, scores);
    setNoteLink(); // before the link can be copied
    if (sent) return;
    sent = true;
    try { // only the track and topic, never the answers; gtag/clarity may be missing
      gtag('event', 'quiz_done', { track: track, weakest: weakest || 'none' });
      clarity('event', 'quiz_done');
    } catch (e) {}
  }

  // mark one question as answered; the pick is locked
  function lock(q, n) {
    var choices = q.querySelectorAll('.choice');
    each(choices, function (c) {
      c.disabled = true;
      if (c.hasAttribute('data-correct')) c.classList.add('right');
    });
    var ok = choices[n].hasAttribute('data-correct');
    choices[n].classList.add('picked');
    if (!ok) choices[n].classList.add('wrong');
    q.querySelector('.why').hidden = false;
    q.setAttribute('data-done', ok ? 'right' : 'wrong');
  }

  function reset() {
    each(qs, function (q) {
      q.removeAttribute('data-done');
      q.querySelector('.why').hidden = true;
      each(q.querySelectorAll('.choice'), function (c) {
        c.disabled = false;
        c.classList.remove('right', 'wrong', 'picked');
      });
    });
    answers = [];
    sent = false;
  }

  // the marks and the buttons around the question on screen
  function paint() {
    var done = at < run.length && run[at].hasAttribute('data-done');
    each(ticks, function (t, i) {
      t.className = i === at ? 'is-now' : i < answers.length ? 'is-done' : '';
    });
    back.hidden = !at;
    next.hidden = !done;
    next.querySelector('span').textContent = at === run.length - 1 ? 'see my result' : 'next';
    if (done) next.setAttribute('aria-describedby', run[at].querySelector('.why').id);
    window.dispatchEvent(new Event('resize')); // site.js redraws the sketch boxes that just appeared
  }

  // question n of the run, or the result after the last one
  function show(n) {
    quiz.classList.toggle('is-back', n < at);
    at = n;
    var end = at === run.length;
    each(picker, function (el) { el.hidden = true; });
    each(qs, function (q) { q.hidden = q !== run[at]; });
    head.hidden = false;
    nav.hidden = end;
    result.hidden = !end;
    document.getElementById('quiz-count').textContent = end ? 'all ' + run.length + ' answered' : 'question ' + (at + 1) + ' of ' + run.length;
    if (end) fillResult();
    paint();
    save();
  }

  // a step the visitor took: focus and view go to the top of the new one
  function go(n) {
    show(n);
    var to = at === run.length ? result.querySelector('h2') : run[at];
    to.focus({ preventScroll: true });
    head.scrollIntoView({ behavior: 'instant', block: 'start' });
  }

  function pick(t) {
    var old = saved(t);
    track = t;
    run = Array.prototype.filter.call(qs, function (q) { return q.getAttribute('data-tracks').split(' ').indexOf(t) >= 0; });
    reset();
    if (Array.isArray(old.answers)) {
      old.answers.slice(0, run.length).every(function (n, i) {
        if (!run[i].querySelectorAll('.choice')[n]) return false; // the page changed since: go on from here
        lock(run[i], n);
        return answers.push(n);
      });
      sent = !!old.sent;
    }
    each(picks, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-track') === t); });
    var params = new URLSearchParams(location.search);
    params.set('track', t);
    history.replaceState(null, '', location.pathname + '?' + params + location.hash);
    at = Math.max(0, Math.min(old.at || 0, answers.length));
  }

  each(picks, function (b) {
    b.addEventListener('click', function () {
      pick(b.getAttribute('data-track')); // a track already started goes on where it was
      go(at);
    });
  });

  each(qs, function (q, i) {
    q.hidden = true; // until a track is picked
    q.tabIndex = -1;
    q.setAttribute('aria-describedby', 'quiz-count');
    q.querySelector('.why').id = 'why-' + i;
    q.addEventListener('click', function (e) {
      var btn = e.target.closest('.choice');
      if (!btn || btn.disabled) return;
      var n = Array.prototype.indexOf.call(q.querySelectorAll('.choice'), btn);
      lock(q, n);
      answers.push(n);
      paint();
      save();
      next.focus({ preventScroll: true }); // the picked button is disabled now and would drop the focus
      nav.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'nearest' });
    });
  });

  next.addEventListener('click', function () { go(at + 1); });
  back.addEventListener('click', function () { go(at - 1); });
  document.getElementById('quiz-review').addEventListener('click', function () { go(0); });
  document.getElementById('quiz-retake').addEventListener('click', function () {
    reset();
    go(0);
  });
  document.getElementById('quiz-change').addEventListener('click', function () {
    head.hidden = nav.hidden = result.hidden = true;
    each(qs, function (q) { q.hidden = true; });
    each(picker, function (el) { el.hidden = false; });
    window.dispatchEvent(new Event('resize'));
    document.querySelector('.pick [aria-pressed="true"]').focus();
  });

  var start = new URLSearchParams(location.search).get('track');
  if (TRACKS[start]) { pick(start); show(at); }
})();
