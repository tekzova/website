/* tekzova.com: app promotion videos. A video plays (muted) once most of it is on screen and pauses when it leaves.
   Nothing is downloaded until then. Without this file the videos still play from their own controls. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var save = navigator.connection && navigator.connection.saveData;
  var vids = document.querySelectorAll('video.pv-video');
  [].forEach.call(vids, function (v) {
    v.muted = true;
    v.addEventListener('pause', function () { if (!v._auto) v._user = true; v._auto = false; });
    v.addEventListener('play', function () { v._user = false; });
  });
  if (!reduce && !save && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v._user && !v.ended) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        } else if (!v.paused) { v._auto = true; v.pause(); }
      });
    }, { threshold: 0.6 });
    [].forEach.call(vids, function (v) { io.observe(v); });
  }

  // home page: "Watch the video" opens a player
  var btns = document.querySelectorAll('.pv-btn[data-video]');
  if (!btns.length) return;
  var m = document.createElement('div'); m.className = 'pv-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'App video');
  m.innerHTML = '<button type="button" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><video controls playsinline preload="none"></video>';
  document.body.appendChild(m);
  var mv = m.querySelector('video'), last = null;
  function close() { mv.pause(); m.classList.remove('open'); document.body.style.overflow = ''; if (last) last.focus(); }
  m.addEventListener('click', function (e) { if (e.target !== mv) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('open')) close(); });
  [].forEach.call(btns, function (b) {
    b.addEventListener('click', function () {
      last = b;
      if (mv.getAttribute('src') !== b.getAttribute('data-video')) { mv.poster = b.getAttribute('data-poster') || ''; mv.src = b.getAttribute('data-video'); }
      mv.setAttribute('aria-label', b.getAttribute('aria-label') || 'App video');
      m.classList.add('open'); document.body.style.overflow = 'hidden';
      mv.muted = false; var p = mv.play(); if (p && p.catch) p.catch(function () {});
      m.querySelector('button').focus();
    });
  });
})();
