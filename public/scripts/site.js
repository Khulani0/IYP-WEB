(function () {
  var d = document, root = d.documentElement;
  var mast = d.getElementById('masthead'), btn = d.getElementById('menu-btn'), ov = d.getElementById('overlay');
  function stick() { if (mast) mast.classList.toggle('is-stuck', window.scrollY > 60); }
  stick(); window.addEventListener('scroll', stick, { passive: true });
  function setMenu(o) { ov.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); d.body.classList.toggle('menu-open', o); if (o) { var i = d.getElementById('mq'); if (i) setTimeout(function () { i.focus(); }, 300); } }
  if (btn && ov) {
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    ov.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }
  var items = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }
  var bar = d.getElementById('progress');
  if (bar) {
    var art = d.querySelector('[data-article]');
    var upd = function () { var r = art.getBoundingClientRect(), t = r.height - window.innerHeight; var p = Math.min(1, Math.max(0, -r.top / (t > 0 ? t : 1))); bar.style.transform = 'scaleX(' + p + ')'; };
    upd(); window.addEventListener('scroll', upd, { passive: true });
  }
  d.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var u = b.getAttribute('data-copy');
      (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { b.textContent = 'Link copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 2200); }).catch(function () { window.prompt('Copy this link', u); });
    });
  });
})();
