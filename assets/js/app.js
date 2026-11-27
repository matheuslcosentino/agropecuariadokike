/* AGROPECUÁRIA DO KIKE — renderização, status, patinhas no scroll e animações */
(function () {
  'use strict';
  var C = window.SITE_CONFIG;
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var ext = ' target="_blank" rel="noopener"';
  var A = C.address, K = C.contact;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches && !root.classList.contains('force-motion');
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  var motion = hasGSAP && root.classList.contains('motion-ok') && !reduce;

  var wa = function (msg) { return 'https://wa.me/' + K.whatsapp.number + '?text=' + encodeURIComponent(msg); };
  var route = 'https://www.google.com/maps/dir/?api=1&destination=' + A.geo.lat + ',' + A.geo.lng;
  var embed = 'https://maps.google.com/maps?q=' + encodeURIComponent(A.mapsQuery) + '&z=17&hl=pt-BR&output=embed';

  /* Horários */
  var DAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var toMin = function (t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; };
  var fmt = function (m) { var h = Math.floor(m / 60), mm = m % 60; return h + 'h' + (mm ? pad(mm) : ''); };
  function now() {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var v = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
    var h = +v('hour'); if (h === 24) h = 0;
    return { day: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[v('weekday')], min: h * 60 + +v('minute') };
  }
  function ranges(d) { var r = C.hours.find(function (h) { return h.days.indexOf(d) >= 0; }); return r ? r.ranges.map(function (x) { return [toMin(x[0]), toMin(x[1])]; }) : []; }
  function status() {
    var n = now(), today = ranges(n.day);
    for (var i = 0; i < today.length; i++) {
      if (n.min >= today[i][0] && n.min < today[i][1]) return { open: true, text: 'Aberto agora · até ' + fmt(today[i][1]) };
      if (n.min < today[i][0]) return { open: false, text: 'Fechado · abre hoje às ' + fmt(today[i][0]) };
    }
    for (var k = 1; k <= 7; k++) { var d = (n.day + k) % 7, r = ranges(d); if (r.length) return { open: false, text: 'Fechado · abre ' + (k === 1 ? 'amanhã' : DAYS[d]) + ' às ' + fmt(r[0][0]) }; }
    return null;
  }
  function updateStatus() {
    var s = status();
    $$('[data-status]').forEach(function (el) {
      if (!s) { el.hidden = true; return; }
      el.classList.toggle('is-open', s.open); el.classList.toggle('is-closed', !s.open);
      $('[data-status-text]', el).textContent = s.text;
    });
  }
  function hoursHtml(day) {
    return C.hours.map(function (h) {
      var t = h.ranges.length ? h.ranges.map(function (r) { return fmt(toMin(r[0])) + ' às ' + fmt(toMin(r[1])); }).join(' e ') : 'Fechado';
      return day == null ? h.label + ': ' + t : '<div class="hours__row' + (h.days.indexOf(day) >= 0 ? ' is-today' : '') + '"><span>' + esc(h.label) + '</span><span>' + t + '</span></div>';
    }).join(day == null ? '; ' : '') + (day == null ? '' : '<small>' + esc(C.hoursNote || '') + '</small>');
  }

  /* Render */
  var cats = $('[data-render="categories"]');
  if (cats) cats.innerHTML = C.categories.map(function (c) {
    return '<li class="cat" data-anim><a href="' + wa(C.messages.category.replace('{categoria}', c.topic)) + '"' + ext + ' aria-label="' + esc(c.name) + ': perguntar pelo WhatsApp (abre em nova aba)"><span class="cat__icon" aria-hidden="true">' + c.icon + '</span>' + esc(c.name) + '<small>perguntar →</small></a></li>';
  }).join('');
  var D = C.delivery;
  $$('[data-render="delivery-title"]').forEach(function (el) { el.textContent = D.title; });
  $$('[data-render="delivery-when"]').forEach(function (el) { el.textContent = D.when; });
  $$('[data-render="delivery-points"]').forEach(function (el) { el.innerHTML = D.points.map(function (p) { return '<li data-anim>' + esc(p) + '</li>'; }).join(''); });
  $$('[data-render="about"]').forEach(function (el) { el.textContent = C.business.about; });
  var gal = $('[data-render="gallery"]');
  if (gal) gal.innerHTML = C.gallery.map(function (g) {
    return '<li data-anim><picture><source srcset="' + esc(g.src) + '.webp" type="image/webp"><img src="' + esc(g.src) + '.jpg" alt="' + esc(g.alt) + '" loading="lazy" decoding="async"></picture><span class="gallery__tag">' + esc(g.tag) + '</span></li>';
  }).join('');
  var rv = $('[data-render="reviews"]');
  if (rv) rv.innerHTML = C.reviews.items.map(function (r) { return '<li class="review" data-anim><blockquote><p>“' + esc(r.text) + '”</p><footer>★★★★★ · ' + esc(r.author) + ' · Google</footer></blockquote></li>'; }).join('');
  var full = A.street + ' – ' + A.district + ', ' + A.city + ' – ' + A.state;
  $$('[data-render="address"]').forEach(function (el) { el.innerHTML = esc(A.street) + '<br>' + esc(A.district + ', ' + A.city + ' – ' + A.state) + '<small>' + esc(A.landmark) + '</small>'; });
  $$('[data-render="footer-address"]').forEach(function (el) { el.textContent = full; });
  $$('[data-render="hours"]').forEach(function (el) { el.innerHTML = hoursHtml(now().day); });
  $$('[data-render="channels"]').forEach(function (el) {
    el.innerHTML = '<li><a href="' + wa(C.messages.general) + '"' + ext + '>WhatsApp ' + esc(K.whatsapp.display) + '</a> (pedidos e entregas)</li><li><a href="' + esc(K.instagram.url) + '"' + ext + '>Instagram ' + esc(K.instagram.handle) + '</a></li>';
  });
  var faq = $('[data-render="faq"]');
  if (faq) {
    var answer = function (t) {
      return esc(t).replace('{whatsapp}', '<a href="' + wa(C.messages.delivery) + '"' + ext + '>' + esc(K.whatsapp.display) + '</a>')
        .replace('{horarios}', esc(hoursHtml()) + '. ' + esc(C.hoursNote || '')).replace('{endereco}', esc(full))
        .replace('{referencia}', esc(A.landmark)).replace('{instagram}', '<a href="' + esc(K.instagram.url) + '"' + ext + '>' + esc(K.instagram.handle) + '</a>');
    };
    faq.innerHTML = C.faq.map(function (f, i) {
      return '<div class="faq-item"><h3><button type="button" id="fb' + i + '" aria-expanded="false" aria-controls="fp' + i + '">' + esc(f.q) + '</button></h3><div class="faq-item__panel" id="fp' + i + '" role="region" aria-labelledby="fb' + i + '"><div><p>' + answer(f.a) + '</p></div></div></div>';
    }).join('');
    $$('.faq-item', faq).forEach(function (it) {
      var b = it.querySelector('button');
      b.addEventListener('click', function () { var o = !it.classList.contains('is-open'); it.classList.toggle('is-open', o); b.setAttribute('aria-expanded', String(o)); setTimeout(function () { if (hasGSAP) ScrollTrigger.refresh(); }, 450); });
    });
    var tmp = document.createElement('div'), ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: C.faq.map(function (f) { tmp.innerHTML = answer(f.a); return { '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: tmp.textContent } }; }) });
    document.head.appendChild(ld);
  }
  $$('[data-wa]').forEach(function (a) { a.href = wa(a.getAttribute('data-wa') === 'delivery' ? C.messages.delivery : C.messages.general); });
  $$('[data-maps]').forEach(function (a) { a.href = route; });
  $$('[data-instagram]').forEach(function (a) { a.href = K.instagram.url; });
  $$('[data-rating-value]').forEach(function (el) { el.textContent = C.rating.value; });
  $$('[data-rating-count]').forEach(function (el) { el.textContent = C.rating.count; });
  $$('[data-rating-checked]').forEach(function (el) { el.textContent = 'consultado em ' + C.rating.checkedAt; });
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  updateStatus(); setInterval(updateStatus, 60000);

  /* Navbar e botão flutuante */
  var nav = $('[data-nav]'), fab = $('[data-fab]');
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 20);
    fab.classList.toggle('is-visible', y > innerHeight * 0.7 && $('#contato').getBoundingClientRect().top > innerHeight * 0.7);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Mapa sob demanda */
  var map = $('[data-map]');
  var mio = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return; mio.disconnect();
    var f = document.createElement('iframe'); f.src = embed; f.title = 'Mapa da Agropecuária do Kike'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    map.innerHTML = ''; map.appendChild(f);
  }, { rootMargin: '600px 0px' });
  mio.observe(map);

  if (!motion) { root.classList.remove('motion-ok'); return; }
  root.classList.add('motion-ready');

  /* Patinhas: a cada trecho rolado, uma pegada aparece andando pela lateral */
  var paws = $('[data-paws]'), lastY = window.scrollY, acc = 0, step = 0;
  var pawSvg = '<svg viewBox="0 0 24 24"><use href="#i-paw"></use></svg>';
  function spawnPaw(dir) {
    var p = document.createElement('span');
    p.className = 'paw';
    p.innerHTML = pawSvg;
    var side = step % 2 === 0 ? 0 : 1;
    var x = innerWidth - (innerWidth < 720 ? 34 : 56) + (side ? 14 : 0);
    var y = innerHeight * 0.5 + (dir > 0 ? 40 : -40) * (side ? 1 : 0.4);
    p.style.left = x + 'px'; p.style.top = y + 'px';
    p.style.transform = 'rotate(' + (dir > 0 ? 180 : 0) + 'deg)';
    paws.appendChild(p);
    window.gsap.fromTo(p, { opacity: 0, scale: 0.4 }, { opacity: 0.55, scale: 1, duration: 0.25, ease: 'back.out(2)', onComplete: function () {
      window.gsap.to(p, { opacity: 0, y: dir > 0 ? -140 : 140, duration: 1.4, ease: 'power1.in', onComplete: function () { p.remove(); } });
    } });
    step++;
  }
  window.addEventListener('scroll', function () {
    var y = window.scrollY, d = y - lastY; lastY = y; acc += d;
    if (Math.abs(acc) > 110) { spawnPaw(acc > 0 ? 1 : -1); acc = 0; }
  }, { passive: true });

  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  if (window.Lenis) {
    var lenis = new window.Lenis({ lerp: 0.1 });
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
      var t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.3 });
    });
  }

  gsap.timeline({ delay: 0.1 })
    .to('[data-hero]', { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1 })
    .from('.hero__photo', { opacity: 0, y: 60, rotate: -8, duration: 1.3, ease: 'expo.out' }, 0.2)
    .to('[data-pop]', { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2.2)', stagger: 0.1 }, 0.7)
    .from('.hero__logo', { scale: 0, rotate: -180, duration: 1, ease: 'back.out(1.6)' }, 0.6);
  gsap.to('.sticker', { y: function (i) { return [-14, 10, -8][i]; }, duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 0.3, delay: 1.6 });
  gsap.to('.hero__photo', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__logo', { rotate: 200, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  ST.batch('[data-anim]', { start: 'top 90%', once: true, onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'back.out(1.4)', stagger: 0.06, overwrite: true }); } });
  window.addEventListener('load', function () { ST.refresh(); });
})();
