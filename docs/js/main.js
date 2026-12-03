/* KhaoPio Mast Raho — shared script (deferred) */
(function () {
  'use strict';

  /* [[EDIT: WhatsApp number]] — digits only, with country code, e.g. '919876543210'.
     While empty, WhatsApp links open WhatsApp with the message ready and let the
     visitor pick the chat. */
  var WA_NUMBER = '';

  function waLink(msg) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  // WhatsApp links: <a data-wa="message text">
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waLink(a.getAttribute('data-wa'));
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var focusables = function () { return [toggle].concat(Array.prototype.slice.call(nav.querySelectorAll('a'))); };
    var close = function (returnFocus) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
      if (returnFocus) toggle.focus();
    };
    var open = function () {
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      document.body.style.overflow = 'hidden';
      var first = nav.querySelector('a');
      if (first) first.focus();
    };
    toggle.addEventListener('click', function () {
      toggle.getAttribute('aria-expanded') === 'true' ? close(false) : open();
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(false); });
    document.addEventListener('keydown', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (e.key === 'Escape') { close(true); return; }
      if (e.key === 'Tab') {
        var f = focusables(), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 920) close(false); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Menu filters ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var status = document.getElementById('filter-status');
  if (filterBtns.length) {
    var groups = document.querySelectorAll('.menu-group');
    var applyFilter = function (key) {
      var dishes = 0, shown = 0;
      groups.forEach(function (g) {
        var show = key === 'all' || g.dataset.group === key || (key === 'veg' && g.querySelector('.diet--veg'));
        var visibleInGroup = 0;
        g.querySelectorAll('.dish').forEach(function (d) {
          var ok = key !== 'veg' || d.dataset.diet === 'veg';
          d.hidden = !ok;
          if (ok) visibleInGroup++;
        });
        g.hidden = !show || visibleInGroup === 0;
        if (!g.hidden) { shown++; dishes += visibleInGroup; }
      });
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === key)); });
      if (status) status.textContent = 'Showing ' + dishes + ' dishes in ' + shown + (shown === 1 ? ' section.' : ' sections.');
    };
    filterBtns.forEach(function (b) { b.addEventListener('click', function () { applyFilter(b.dataset.filter); }); });
    applyFilter('all');
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById('enquiry-form');
  if (!form) return;

  var params = new URLSearchParams(window.location.search);
  var alertBox = document.getElementById('form-alert');
  var STORE = 'kpmr-form';

  // Pre-fill the enquiry type from links like contact.html?type=Catering
  var typeParam = params.get('type');
  if (typeParam && form.type) {
    Array.prototype.forEach.call(form.type.options, function (o) { if (o.value === typeParam) form.type.value = typeParam; });
  }

  // Time-to-submit check for spam bots
  if (form.form_ts) form.form_ts.value = Math.floor(Date.now() / 1000);

  // Returned from contact.php with an error: restore input and show the honest message
  var errMap = {
    validation: 'Some details were missing or not valid. Please check the highlighted fields and try again.',
    send: 'Sorry — your message could not be sent because of a server problem. Please try again, or WhatsApp us directly.',
    rate: 'Too many messages were sent from this connection in the last hour. Please WhatsApp us instead.',
    spam: 'Your message could not be accepted. Please wait a few seconds and try again.'
  };
  if (params.get('status') === 'error') {
    try {
      var saved = JSON.parse(sessionStorage.getItem(STORE) || '{}');
      Object.keys(saved).forEach(function (k) {
        var el = form.elements[k];
        if (!el) return;
        if (el.type === 'checkbox') el.checked = !!saved[k]; else el.value = saved[k];
      });
    } catch (e) { /* storage unavailable: fields stay empty */ }
    var msg = errMap[params.get('reason')] || errMap.send;
    showAlert('error', msg);
  }

  function showAlert(kind, text) {
    alertBox.className = 'form-alert form-alert--' + kind;
    alertBox.textContent = text;
    alertBox.hidden = false;
  }

  var rules = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your name.'; },
    phone: function (v) { return /^[+\d][\d\s-]{8,15}$/.test(v.trim()) ? '' : 'Please enter a valid phone number, e.g. +91 98765 43210.'; },
    email: function (v) { return !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address, or leave it empty.'; },
    type: function (v) { return v ? '' : 'Please choose what you need.'; },
    guests: function (v) { return !v || (+v >= 1 && +v <= 200) ? '' : 'Number of guests should be between 1 and 200.'; },
    message: function (v) { return v.trim().length >= 5 ? '' : 'Please add a short message (at least 5 characters).'; },
    consent: function (v, el) { return el.checked ? '' : 'Please agree so we can reply to you.'; }
  };

  function validateField(name) {
    var el = form.elements[name];
    var err = rules[name](el.value, el);
    var out = document.getElementById(name + '-error');
    el.setAttribute('aria-invalid', err ? 'true' : 'false');
    if (out) out.textContent = err;
    return !err;
  }

  Object.keys(rules).forEach(function (name) {
    var el = form.elements[name];
    if (el) el.addEventListener('blur', function () { if (el.value || el.type === 'checkbox') validateField(name); });
  });

  form.addEventListener('submit', function (e) {
    var ok = true, firstBad = null;
    Object.keys(rules).forEach(function (name) {
      if (!validateField(name)) { ok = false; if (!firstBad) firstBad = form.elements[name]; }
    });
    if (!ok) { e.preventDefault(); firstBad.focus(); return; }

    // Static hosting (e.g. GitHub Pages demo) cannot run PHP — say so honestly.
    if (/github\.io$/.test(location.hostname) || location.protocol === 'file:') {
      e.preventDefault();
      showAlert('info', 'This is a static demo on GitHub Pages, which cannot run PHP, so this form cannot send messages here. Nothing was sent. On PHP hosting, contact.php emails the enquiry. To reach the restaurant now, use the WhatsApp button.');
      alertBox.focus();
      return;
    }

    try {
      var data = {};
      ['name', 'phone', 'email', 'type', 'date', 'guests', 'message'].forEach(function (k) { if (form.elements[k]) data[k] = form.elements[k].value; });
      data.consent = form.elements.consent.checked;
      sessionStorage.setItem(STORE, JSON.stringify(data));
    } catch (err) { /* ignore */ }
  });
})();
