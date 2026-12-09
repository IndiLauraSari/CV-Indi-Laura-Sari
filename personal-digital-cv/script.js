/* Personal Digital CV · Indi Laura Sari
   JavaScript murni, tanpa library. */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- Tema terang / gelap ---------- */
  var themeBtn = $('#themeToggle');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#150e1f' : '#fff7f9');
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
  }
  setTheme(root.getAttribute('data-theme') || 'light');
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next); store('theme', next);
  });

  /* ---------- Menu mobile ---------- */
  var burger = $('#burger'), links = $('#navLinks');
  function closeMenu() { burger.setAttribute('aria-expanded', 'false'); links.classList.remove('is-open'); }
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    links.classList.toggle('is-open', !open);
  });
  $$('a', links).forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Scroll: progress, nav, to-top ---------- */
  var nav = $('#nav'), bar = $('.progress span'), toTop = $('#toTop');
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0) + ')';
    nav.classList.toggle('is-stuck', y > 12);
    toTop.classList.toggle('is-show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

  /* ---------- Menu aktif (scrollspy) ---------- */
  var navLinks = $$('[data-link]');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.toggle('is-active', a.dataset.link === en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Muncul saat di-scroll + hitung angka ---------- */
  function countUp(el) {
    var target = parseInt(el.dataset.count, 10), start = null, dur = 1200;
    if (reduceMotion) { el.textContent = target; return; }
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var revealEls = $$('.reveal');
  revealEls.forEach(function (el, i) { el.style.setProperty('--d', (i % 4) * 90 + 'ms'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        $$('[data-count]', en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: .12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
    $$('[data-count]').forEach(countUp);
  }

  /* ---------- Teks mengetik di hero ---------- */
  var typed = $('#typed');
  if (typed && !reduceMotion) {
    var words = JSON.parse(typed.dataset.words), wi = 0, ci = words[0].length, del = true;
    function tick() {
      var w = words[wi], delay = del ? 38 : 85;
      typed.textContent = w.slice(0, ci);
      if (!del && ci === w.length) { del = true; delay = 1800; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; delay = 350; }
      else ci += del ? -1 : 1;
      setTimeout(tick, delay);
    }
    /* kata pertama tampil utuh 2 detik, lalu mulai mengetik bergantian */
    setTimeout(tick, 2000);
  }

  /* ---------- Tab pengalaman ---------- */
  var tabs = $$('.tabs [role="tab"]'), glow = $('.tabs__glow');
  function moveGlow(t) {
    glow.style.width = t.offsetWidth + 'px';
    glow.style.transform = 'translateX(' + (t.offsetLeft - 5) + 'px)';
  }
  function selectTab(t) {
    tabs.forEach(function (b) {
      var on = b === t;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      $('#' + b.getAttribute('aria-controls')).hidden = !on;
    });
    moveGlow(t);
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); n.focus(); selectTab(n); }
    });
  });
  window.addEventListener('resize', function () { moveGlow($('.tabs [aria-selected="true"]')); });
  window.addEventListener('load', function () { moveGlow($('.tabs [aria-selected="true"]')); });
  moveGlow($('.tabs [aria-selected="true"]'));

  /* ---------- Filter proyek ---------- */
  var filters = $$('.filter'), projs = $$('.proj');
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      filters.forEach(function (x) { x.classList.toggle('is-active', x === f); x.setAttribute('aria-pressed', String(x === f)); });
      var cat = f.dataset.filter;
      projs.forEach(function (p) {
        var show = cat === 'all' || p.dataset.cat.split(' ').indexOf(cat) > -1;
        p.classList.toggle('is-hidden', !show);
        if (show) { p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); }
      });
    });
  });

  /* ---------- Efek miring kartu proyek (desktop) ---------- */
  if (!reduceMotion && window.matchMedia('(hover: hover) and (min-width: 901px)').matches) {
    $$('.tilt').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg');
        c.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
      });
      c.addEventListener('pointerleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
  }

  /* ---------- Modal detail proyek ---------- */
  var dlg = $('#projectDialog');
  function fillList(ul, items) {
    ul.textContent = '';
    items.forEach(function (li) { ul.appendChild(li.cloneNode(true)); });
  }
  $$('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var c = btn.closest('.card');
      $('#dlgPeriod').textContent = $('time', c).textContent;
      $('#dlgTitle').textContent = $('.p-title', c).textContent;
      $('#dlgRole').textContent = $('.p-role', c).textContent;
      fillList($('#dlgDesc'), $$('.p-desc li', c));
      fillList($('#dlgTech'), $$('.p-tech li', c));
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    });
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- Toast ---------- */
  var toast = $('#toast'), toastTimer;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-show'); }, 2200);
  }

  /* ---------- Salin email ---------- */
  $('#copyEmail').addEventListener('click', function () {
    var mail = $('#emailText').textContent.trim();
    function ok() { showToast('Email disalin'); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(mail).then(ok, function () { showToast(mail); });
    } else {
      var ta = document.createElement('textarea');
      ta.value = mail; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { showToast(mail); }
      document.body.removeChild(ta);
    }
  });

  /* ---------- Form kontak (membuka aplikasi email) ---------- */
  var form = $('#mailForm'), err = $('#formError');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = form.name.value.trim(), s = form.subject.value.trim(), m = form.message.value.trim();
    if (!n || !s || !m) { err.hidden = false; return; }
    err.hidden = true;
    var body = m + '\n\nSalam,\n' + n;
    window.location.href = 'mailto:lauraaasari@gmail.com?subject=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(body);
    showToast('Membuka aplikasi email...');
  });

  /* ---------- Kelopak sakura jatuh (canvas) ---------- */
  var canvas = $('#petals'), ctx = canvas.getContext('2d');
  var petalBtn = $('#petalToggle');
  var petals = [], W = 0, H = 0, dpr = 1, running = false, raf = 0, last = 0, wind = 0, tWind = 0;
  var pointerX = -1;
  var enabled = store('petals') !== 'off' && !reduceMotion;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var want = Math.round(Math.min(46, Math.max(16, W / 34)));
    while (petals.length < want) petals.push(make(true));
    petals.length = want;
  }
  function make(anywhere) {
    return {
      x: Math.random() * W, y: anywhere ? Math.random() * H : -20 - Math.random() * 60,
      s: 7 + Math.random() * 9, vy: 22 + Math.random() * 38, sway: 14 + Math.random() * 26,
      ph: Math.random() * 6.28, sp: .5 + Math.random() * .9,
      r: Math.random() * 6.28, vr: (Math.random() - .5) * 1.8,
      t: Math.random() * 6.28, vt: .8 + Math.random() * 1.6,
      hue: Math.random()
    };
  }
  function colors() {
    return root.getAttribute('data-theme') === 'dark'
      ? ['rgba(255,196,214,.78)', 'rgba(255,160,194,.7)']
      : ['rgba(247,150,184,.85)', 'rgba(255,205,221,.9)'];
  }
  function draw(p, col) {
    var s = p.s, flip = Math.cos(p.t);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.r);
    ctx.scale(1, .45 + .55 * Math.abs(flip));
    ctx.fillStyle = col[p.hue > .5 ? 1 : 0];
    ctx.beginPath();
    ctx.moveTo(0, s * .8);
    ctx.bezierCurveTo(-s * .95, s * .35, -s * .75, -s * .65, -s * .2, -s * .85);
    ctx.lineTo(0, -s * .55);
    ctx.lineTo(s * .2, -s * .85);
    ctx.bezierCurveTo(s * .75, -s * .65, s * .95, s * .35, 0, s * .8);
    ctx.fill();
    ctx.restore();
  }
  function frame(now) {
    var dt = Math.min((now - last) / 1000 || .016, .05); last = now;
    ctx.clearRect(0, 0, W, H);
    wind += (tWind - wind) * Math.min(dt * 1.5, 1);
    var col = colors();
    for (var i = 0; i < petals.length; i++) {
      var p = petals[i];
      p.ph += p.sp * dt; p.r += p.vr * dt; p.t += p.vt * dt;
      p.y += p.vy * dt;
      p.x += Math.sin(p.ph) * p.sway * dt + (12 + wind) * dt;
      if (pointerX >= 0) { var d = p.x - pointerX; if (Math.abs(d) < 90) p.x += (d > 0 ? 1 : -1) * (90 - Math.abs(d)) * dt * .8; }
      if (p.y > H + 24 || p.x > W + 30) { petals[i] = make(false); petals[i].x = Math.random() * (W + 60) - 30; }
      draw(p, col);
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); }
  function syncPetalBtn() {
    petalBtn.setAttribute('aria-pressed', String(enabled));
    petalBtn.setAttribute('aria-label', enabled ? 'Matikan animasi kelopak' : 'Nyalakan animasi kelopak');
  }
  petalBtn.addEventListener('click', function () {
    enabled = !enabled; store('petals', enabled ? 'on' : 'off'); syncPetalBtn();
    if (enabled) start(); else stop();
  });
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', function (e) { pointerX = e.clientX; }, { passive: true });
  window.addEventListener('pointerleave', function () { pointerX = -1; });
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    tWind = Math.max(-60, Math.min(60, (window.scrollY - lastY) * 1.2)); lastY = window.scrollY;
    clearTimeout(window.__wt); window.__wt = setTimeout(function () { tWind = 0; }, 140);
  }, { passive: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else if (enabled) start(); });
  resize(); syncPetalBtn();
  if (enabled) start();

  /* ---------- Tahun footer ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
