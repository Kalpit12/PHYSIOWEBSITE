/* Imara Physio — site interactions (no dependencies) */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Knee range-of-motion animation in the hero */
  var shin = document.querySelector('[data-shin]');
  if (shin) {
    var arc = document.querySelector('[data-arc]');
    var ankle = document.querySelector('[data-ankle]');
    var degEl = document.querySelector('[data-deg]');
    var pctEl = document.querySelector('[data-pct]');
    var t0 = performance.now();
    var KX = 250, KY = 170, R = 78, L = 170;
    var frame = function (now) {
      var t = (now - t0) / 1000;
      var e = reduce ? 0.6 : (1 - Math.cos(t * 1.15)) / 2;
      var deg = Math.round(e * 82);
      var r = -deg * Math.PI / 180;
      shin.setAttribute('transform', 'translate(' + KX + ' ' + KY + ') rotate(' + (-deg) + ')');
      if (arc) arc.setAttribute('d', 'M ' + KX + ' ' + (KY + R) + ' A ' + R + ' ' + R + ' 0 0 0 ' + (KX - R * Math.sin(r)).toFixed(1) + ' ' + (KY + R * Math.cos(r)).toFixed(1));
      if (ankle) { ankle.setAttribute('cx', (KX - L * Math.sin(r)).toFixed(1)); ankle.setAttribute('cy', (KY + L * Math.cos(r)).toFixed(1)); }
      if (degEl) degEl.textContent = deg;
      if (pctEl) pctEl.style.width = Math.min(100, Math.round(deg / 85 * 100)) + '%';
      if (!reduce) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* Mouse parallax on the hero photo and glass card */
  var hero = document.querySelector('[data-parallax]');
  if (hero && !reduce) {
    var par = hero.querySelector('[data-par]');
    var card = hero.querySelector('[data-card]');
    hero.addEventListener('mousemove', function (e) {
      var b = hero.getBoundingClientRect();
      var mx = (e.clientX - b.left) / b.width - 0.5, my = (e.clientY - b.top) / b.height - 0.5;
      if (par) par.style.transform = 'translate3d(' + (mx * -18).toFixed(1) + 'px,' + (my * -18).toFixed(1) + 'px,0) scale(1.08)';
      if (card) card.style.transform = 'translate3d(' + (mx * 16).toFixed(1) + 'px,' + (my * 16).toFixed(1) + 'px,0)';
    });
  }

  /* Booking form: time slots + submit confirmation (front-end only) */
  document.querySelectorAll('form[data-booking]').forEach(function (form) {
    form.querySelectorAll('.slot').forEach(function (btn) {
      btn.addEventListener('click', function () {
        form.querySelectorAll('.slot').forEach(function (b) { b.classList.remove('on'); });
        btn.classList.add('on');
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // TODO: connect to the clinic's booking backend, email service or WhatsApp API.
      var sent = form.querySelector('[data-sent]'), notSent = form.querySelector('[data-notsent]');
      if (sent) sent.style.display = 'block';
      if (notSent) notSent.style.display = 'none';
    });
  });

  /* Treatments filter */
  var chips = document.querySelectorAll('.chip[data-cat]');
  if (chips.length) {
    var cards = document.querySelectorAll('.card[data-cat]');
    var countEl = document.querySelector('[data-count-items]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cat = chip.getAttribute('data-cat'), n = 0;
        chips.forEach(function (c) { c.classList.toggle('on', c === chip); });
        cards.forEach(function (card) {
          var show = cat === 'All' || card.getAttribute('data-cat') === cat;
          card.hidden = !show;
          if (show) n++;
        });
        if (countEl) countEl.textContent = n;
      });
    });
  }

  /* FAQ accordions */
  document.querySelectorAll('[data-faq]').forEach(function (item, _, all) {
    var btn = item.querySelector('[data-faq-toggle]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      all.forEach(function (other) {
        var b = other.querySelector('[data-faq-toggle]'), body = other.querySelector('[data-faq-body]');
        if (!b || !body) return;
        b.setAttribute('aria-expanded', 'false');
        body.style.display = 'none';
        b.lastElementChild.textContent = '+';
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        item.querySelector('[data-faq-body]').style.display = 'block';
        btn.lastElementChild.textContent = '−';
      }
    });
  });

  /* Count-up numbers (About page) */
  var counters = document.querySelectorAll('[data-countup]');
  if (counters.length) {
    var run = function (el) {
      var target = parseFloat(el.getAttribute('data-countup'));
      var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
      var start = performance.now();
      var tick = function (now) {
        var p = reduce ? 1 : Math.min(1, (now - start) / 2200);
        var v = target * (1 - Math.pow(1 - p, 3));
        el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
      }, { threshold: 0.4 });
      counters.forEach(function (c) { io.observe(c); });
    } else {
      counters.forEach(run);
    }
  }

  /* Mobile menu */
  var mbtn = document.querySelector('.mnav-btn'), mnav = document.getElementById('mnav');
  if (mbtn && mnav) {
    var setMenu = function (open) {
      document.body.classList.toggle('menu-open', open);
      mbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mbtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mnav.setAttribute('aria-hidden', open ? 'false' : 'true');
    };
    mbtn.addEventListener('click', function () { setMenu(true); if (mclose) mclose.focus(); });
    var mclose = mnav.querySelector('.mnav-close');
    if (mclose) mclose.addEventListener('click', function () { setMenu(false); mbtn.focus(); });
    mnav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });
  }
})();
