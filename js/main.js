/* ═══════════════════════════════════════════════════════════════
   Haritha Vankayalapati — Portfolio 2025
   main.js — All interactivity
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── 1. LOADER ───────────────────────────────────────────────── */
(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;

  window.addEventListener('load', function () {
    setTimeout(function () {
      loader.classList.add('out');
      // Trigger hero fade-ins after loader done
      document.querySelectorAll('.fade-in').forEach(function (el) {
        setTimeout(function () { el.classList.add('go'); },
          parseInt(el.style.getPropertyValue('--d') || '0'));
      });
    }, 1800);
  });
})();


/* ─── 2. CUSTOM CURSOR ────────────────────────────────────────── */
(function () {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  var dot  = document.getElementById('dot');
  var ring = document.getElementById('ring');
  if (!dot || !ring) return;

  var mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function follow() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(follow);
  })();

  var hoverSel = 'a, button, input, textarea, .sg-card, .proj-card, .cc, .et';
  function addHover(el) {
    el.addEventListener('mouseenter', function () { document.body.classList.add('cur-hover'); });
    el.addEventListener('mouseleave', function () { document.body.classList.remove('cur-hover'); });
  }
  document.querySelectorAll(hoverSel).forEach(addHover);
})();


/* ─── 3. NAVBAR SCROLL ────────────────────────────────────────── */
(function () {
  var nb = document.getElementById('navbar');
  if (!nb) return;
  window.addEventListener('scroll', function () {
    nb.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
})();


/* ─── 4. MOBILE DRAWER ────────────────────────────────────────── */
(function () {
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var close  = document.getElementById('drawerClose');
  if (!burger || !drawer) return;

  function open()  { drawer.classList.add('open'); burger.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function shut()  { drawer.classList.remove('open'); burger.classList.remove('open'); document.body.style.overflow = ''; }

  burger.addEventListener('click', open);
  if (close) close.addEventListener('click', shut);
  drawer.querySelectorAll('.dl').forEach(function (a) { a.addEventListener('click', shut); });
})();


/* ─── 5. SMOOTH SCROLL ────────────────────────────────────────── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
    });
  });
})();


/* ─── 6. SCROLL REVEAL ────────────────────────────────────────── */
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  items.forEach(function (el) { io.observe(el); });
})();


/* ─── 7. ACTIVE NAV HIGHLIGHT ─────────────────────────────────── */
(function () {
  var sections = document.querySelectorAll('section[id]');
  var links    = document.querySelectorAll('.nl');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  }, { threshold: 0.35, rootMargin: '-70px 0px -40% 0px' });

  sections.forEach(function (s) { io.observe(s); });
})();


/* ─── 8. EXPERIENCE TABS ──────────────────────────────────────── */
(function () {
  var tabs   = document.querySelectorAll('.et');
  var panels = document.querySelectorAll('.ep');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var id = 'ep-' + tab.dataset.panel;

      tabs.forEach(function (t) { t.classList.remove('active'); });
      panels.forEach(function (p) { p.classList.remove('active'); });

      tab.classList.add('active');

      var panel = document.getElementById(id);
      if (!panel) return;

      panel.style.opacity = '0';
      panel.style.transform = 'translateY(10px)';
      panel.classList.add('active');

      requestAnimationFrame(function () {
        panel.style.transition = 'opacity .35s, transform .35s';
        panel.style.opacity = '1';
        panel.style.transform = 'translateY(0)';
      });
    });
  });
})();


/* ─── 9. CONTACT FORM — EmailJS ───────────────────────────────── */
/*
 *  HOW TO ACTIVATE (one-time 5-minute setup):
 *  ─────────────────────────────────────────────
 *  1. Go to https://www.emailjs.com and sign up FREE
 *  2. Dashboard → "Add New Service" → choose Gmail
 *     → Connect your harithavankayalapati09@gmail.com
 *     → Copy the SERVICE ID  (e.g. service_abc123)
 *  3. "Email Templates" → Create Template → paste this:
 *
 *       Subject:  {{subject}}
 *       From:     {{from_name}} <{{from_email}}>
 *       Message:  {{message}}
 *
 *     → Save → Copy the TEMPLATE ID (e.g. template_xyz789)
 *  4. "Account" tab → Copy your PUBLIC KEY (e.g. abcXYZ123)
 *  5. Replace the three values below:
 */

(function () {
  // ── ✏️  PASTE YOUR EMAILJS CREDENTIALS HERE ──────────────────
  var EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';    // from Account tab
  var EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';    // e.g. service_abc123
  var EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';   // e.g. template_xyz789
  // ─────────────────────────────────────────────────────────────

  var sendBtn  = document.getElementById('cfSend');
  var resetBtn = document.getElementById('cfReset');
  var formEl   = document.getElementById('cfForm');
  var successEl= document.getElementById('cfSuccess');
  var btnText  = document.getElementById('cfBtnText');
  var btnIcon  = document.getElementById('cfIcon');

  if (!sendBtn || typeof emailjs === 'undefined') {
    // Fallback to mailto if EmailJS not loaded
    if (sendBtn) {
      sendBtn.addEventListener('click', function () {
        var n = document.getElementById('cf-name').value;
        var e = document.getElementById('cf-email').value;
        var s = document.getElementById('cf-subject').value;
        var m = document.getElementById('cf-msg').value;
        var body = 'Name: ' + n + '\nEmail: ' + e + '\n\n' + m;
        window.location.href = 'mailto:harithavankayalapati09@gmail.com?subject=' +
          encodeURIComponent(s || 'Portfolio Message') + '&body=' + encodeURIComponent(body);
      });
    }
    return;
  }

  // Init EmailJS
  emailjs.init(EMAILJS_PUBLIC_KEY);

  function getVal(id) { return (document.getElementById(id) || {}).value || ''; }
  function setErr(id, msg) {
    var el = document.getElementById(id);
    if (el) el.textContent = msg;
  }
  function clearErrs() {
    ['err-name','err-email','err-msg'].forEach(function(id) { setErr(id, ''); });
    ['cf-name','cf-email','cf-msg'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) { el.classList.remove('invalid','valid'); }
    });
  }
  function markValid(id)   { var el = document.getElementById(id); if (el) { el.classList.remove('invalid'); el.classList.add('valid'); } }
  function markInvalid(id) { var el = document.getElementById(id); if (el) { el.classList.remove('valid'); el.classList.add('invalid'); } }

  function validate() {
    var ok = true;
    var name  = getVal('cf-name').trim();
    var email = getVal('cf-email').trim();
    var msg   = getVal('cf-msg').trim();

    if (!name)  { setErr('err-name',  'Name is required'); markInvalid('cf-name');  ok = false; } else markValid('cf-name');
    if (!email) { setErr('err-email', 'Email is required'); markInvalid('cf-email'); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('err-email', 'Enter a valid email'); markInvalid('cf-email'); ok = false; }
    else markValid('cf-email');
    if (!msg)   { setErr('err-msg', 'Message is required'); markInvalid('cf-msg');   ok = false; } else markValid('cf-msg');

    return ok;
  }

  sendBtn.addEventListener('click', function () {
    clearErrs();
    if (!validate()) return;

    var name    = getVal('cf-name').trim();
    var email   = getVal('cf-email').trim();
    var subject = getVal('cf-subject').trim() || 'Portfolio Contact';
    var msg     = getVal('cf-msg').trim();

    // Loading state
    sendBtn.classList.add('sending');
    btnText.textContent = 'Sending…';

    var templateParams = {
      from_name:  name,
      from_email: email,
      subject:    subject,
      message:    msg,
      to_email:   'harithavankayalapati09@gmail.com'
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then(function () {
        // Success
        sendBtn.classList.remove('sending');
        btnText.textContent = 'Send Message';
        formEl.classList.add('hide');
        successEl.classList.add('show');
        // Clear fields
        ['cf-name','cf-email','cf-subject','cf-msg'].forEach(function(id) {
          var el = document.getElementById(id);
          if (el) el.value = '';
        });
      })
      .catch(function (err) {
        // Error — show friendly message + fallback to mailto
        sendBtn.classList.remove('sending');
        btnText.textContent = 'Send Message';
        console.error('EmailJS error:', err);

        // Credentials not set yet? Use mailto fallback
        if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
          var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + msg;
          window.location.href = 'mailto:harithavankayalapati09@gmail.com?subject=' +
            encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        } else {
          alert('Oops — message failed to send. Please email harithavankayalapati09@gmail.com directly.');
        }
      });
  });

  // Reset form
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      successEl.classList.remove('show');
      formEl.classList.remove('hide');
      clearErrs();
    });
  }
})();


/* ─── 10. BACK TO TOP VISIBILITY ──────────────────────────────── */
(function () {
  var btn = document.querySelector('.back-top');
  if (!btn) return;
  window.addEventListener('scroll', function () {
    btn.style.opacity = window.scrollY > 400 ? '1' : '0.35';
  }, { passive: true });
})();


/* ─── 11. CONSOLE EASTER EGG ──────────────────────────────────── */
console.log('%c Haritha Vankayalapati ', 'background:#d4a853;color:#0c0d11;font-size:16px;font-weight:bold;padding:6px 12px;border-radius:4px;');
console.log('%c Full Stack Software Engineer ', 'color:#d4a853;font-size:12px;');
console.log('%c 📧 harithavankayalapati09@gmail.com', 'color:#888;font-size:11px;');
console.log('%c 🔗 linkedin.com/in/harithaneha', 'color:#888;font-size:11px;');
console.log('%c 🐙 github.com/HarithaV99', 'color:#888;font-size:11px;');
