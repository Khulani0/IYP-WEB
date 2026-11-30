(function () {
  var d = document;
  var mast = d.getElementById('masthead'), bar = d.getElementById('bar'), ov = d.getElementById('overlay'), closeBtn = d.getElementById('menu-close');

  // Compact bar slides in once the masthead has scrolled out of view.
  // Watched with an observer, so nothing reads the page layout while it loads.
  if (bar && mast && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { bar.classList.toggle('show', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); }).observe(mast);
  }

  // Contents overlay: above everything, own Close button, focus kept inside while open.
  var openers = d.querySelectorAll('[data-menu-open]'), opener = null;
  // Keyboard users land on Close; mouse and touch users get focus on the panel itself, so no focus ring flashes.
  function setMenu(open, restore, byKeyboard) {
    ov.classList.toggle('open', open);
    openers.forEach(function (b) { b.setAttribute('aria-expanded', open); });
    d.body.classList.toggle('menu-open', open);
    if (open) setTimeout(function () { (byKeyboard && closeBtn ? closeBtn : ov).focus({ preventScroll: true }); }, 60);
    else if (restore !== false && opener) opener.focus({ preventScroll: true });
  }
  if (ov) {
    openers.forEach(function (b) { b.addEventListener('click', function (e) { opener = b; setMenu(true, true, e.detail === 0); }); });
    if (closeBtn) closeBtn.addEventListener('click', function (e) { setMenu(false, e.detail === 0); });
    d.addEventListener('keydown', function (e) {
      if (!ov.classList.contains('open')) return;
      if (e.key === 'Escape') { setMenu(false); return; }
      if (e.key === 'Tab') {
        var f = ov.querySelectorAll('a[href], button, input'), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    ov.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false, false); });
  }

  // Pause controls for everything that moves by itself (the headline ticker and the drifting stories).
  d.querySelectorAll('[data-pause]').forEach(function (btn) {
    var box = d.getElementById(btn.getAttribute('data-pause')), label = btn.getAttribute('aria-label') || '';
    var state = btn.querySelector('.drift-state');
    btn.addEventListener('click', function () {
      var p = box.classList.toggle('paused');
      btn.setAttribute('aria-pressed', p);
      btn.setAttribute('aria-label', p ? label.replace('Pause', 'Play') : label.replace('Play', 'Pause'));
      if (state) state.textContent = p ? 'Play' : 'Pause';
    });
  });
  // Touch pauses the drifting stories, and they resume a moment after the finger lifts.
  var drift = d.getElementById('drift'), resume;
  if (drift) {
    drift.addEventListener('touchstart', function () { clearTimeout(resume); drift.classList.add('touching'); }, { passive: true });
    drift.addEventListener('touchend', function () { resume = setTimeout(function () { drift.classList.remove('touching'); }, 2500); }, { passive: true });
  }

  // Horizontal rails: arrows and edge fade follow the scroll position.
  d.querySelectorAll('[data-rail]').forEach(function (sc) {
    var btns = d.querySelectorAll('[aria-controls="' + sc.id + '"]');
    function upd() {
      var max = sc.scrollWidth - sc.clientWidth - 2, atStart = sc.scrollLeft <= 2, atEnd = sc.scrollLeft >= max;
      sc.classList.toggle('not-start', !atStart); sc.classList.toggle('at-end', atEnd);
      btns.forEach(function (b) { b.disabled = b.getAttribute('data-dir') === '-1' ? atStart : atEnd; });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var c = sc.firstElementChild, step = c ? c.getBoundingClientRect().width + 22 : sc.clientWidth;
        sc.scrollBy({ left: Number(b.getAttribute('data-dir')) * step * Math.max(1, Math.floor(sc.clientWidth / step)), behavior: 'smooth' });
      });
    });
    sc.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd);
    // Measure only once the rail is near the screen, not while the page is loading.
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); requestAnimationFrame(upd); } }, { rootMargin: '200px' }); io.observe(sc); } else upd();
  });

  // Reading progress fallback where CSS scroll timelines are not supported.
  var pb = d.getElementById('progress');
  if (pb && !(window.CSS && CSS.supports('animation-timeline: scroll()'))) {
    var prog = function () { var h = d.documentElement.scrollHeight - innerHeight; pb.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')'; };
    requestAnimationFrame(prog); window.addEventListener('scroll', prog, { passive: true });
  }

  d.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var u = b.getAttribute('data-copy');
      (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { b.textContent = 'Link copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 2200); }).catch(function () { window.prompt('Copy this link', u); });
    });
  });
})();
