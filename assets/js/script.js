/*
 * Bright Future School — Website #16 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, classes, fees,
 * admissions, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: admissions show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Classes filter by level (classes page) -------------------------- */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var levels = (card.getAttribute('data-levels') || '').split(' ');
          var show = f === 'all' || levels.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all classes — from Playgroup to Class 10.'
            : 'Showing ' + shown + ' class group' + (shown === 1 ? '' : 's') +
              ' — monthly fees are listed on the Fees page.';
        }
      });
    });
  }

  /* --- Fee tables tabs (fees page) ------------------------------------- */
  var tabMonthly = $('tabMonthly'), tabOnetime = $('tabOnetime');
  var feesMonthly = $('feesMonthly'), feesOnetime = $('feesOnetime');
  if (tabMonthly && tabOnetime && feesMonthly && feesOnetime) {
    function showTab(which) {
      var isMonthly = which === 'monthly';
      tabMonthly.classList.toggle('active', isMonthly);
      tabOnetime.classList.toggle('active', !isMonthly);
      tabMonthly.setAttribute('aria-selected', isMonthly);
      tabOnetime.setAttribute('aria-selected', !isMonthly);
      feesMonthly.hidden = !isMonthly;
      feesOnetime.hidden = isMonthly;
    }
    on(tabMonthly, 'click', function () { showTab('monthly'); });
    on(tabOnetime, 'click', function () { showTab('onetime'); });
  }

  /* --- Admissions form + live fee estimate + reference + WhatsApp ------ */
  // Monthly fees by class group (see fees.html).
  var FEES = { 'playgroup': 4500, 'prep': 5000, 'primary': 6500, 'middle': 8000, 'matric': 10000 };
  var ADMISSION_FEE = 10000, SECURITY = 5000, ANNUAL = 6000, TRANSPORT = 3500, FORM_FEE = 1000;
  var classSel = $('classGroup'), transport = $('transport'), sibling = $('sibling');
  var studentName = $('studentName'), parentName = $('parentName'), phone = $('phone');
  var sumClass = $('sumClass'), sumMonthly = $('sumMonthly'), sumAdmission = $('sumAdmission');
  var sumSecurity = $('sumSecurity'), sumAnnual = $('sumAnnual'), sumTransport = $('sumTransport');
  var sumDiscount = $('sumDiscount'), sumTotal = $('sumTotal');
  if (classSel) {
    function fmt(n) { return 'Rs. ' + n.toLocaleString('en-PK'); }
    function totals() {
      var monthly = FEES[classSel.value] || 0;
      var discount = sibling && sibling.checked ? Math.round(monthly * 0.10) : 0;
      var trans = transport && transport.checked ? TRANSPORT : 0;
      var total = FORM_FEE + ADMISSION_FEE + SECURITY + ANNUAL + (monthly - discount) + trans;
      return { monthly: monthly, discount: discount, trans: trans, total: total };
    }
    function update() {
      var t = totals();
      var opt = classSel.options[classSel.selectedIndex];
      if (sumClass) sumClass.textContent = opt.getAttribute('data-label');
      if (sumMonthly) sumMonthly.textContent = fmt(t.monthly);
      if (sumAdmission) sumAdmission.textContent = fmt(ADMISSION_FEE);
      if (sumSecurity) sumSecurity.textContent = fmt(SECURITY);
      if (sumAnnual) sumAnnual.textContent = fmt(ANNUAL);
      if (sumTransport) sumTransport.textContent = t.trans ? fmt(t.trans) : 'Not selected';
      if (sumDiscount) sumDiscount.textContent = t.discount ? '− ' + fmt(t.discount) : '—';
      if (sumTotal) sumTotal.textContent = fmt(t.total);
    }
    [classSel, transport, sibling].forEach(function (el) {
      if (el) { el.addEventListener('change', update); el.addEventListener('input', update); }
    });
    update();

    // Confirmation messages are built with DOM nodes + textContent only,
    // so anything the visitor types is shown as plain text and can never
    // inject markup into the page.
    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var admForm = $('admForm');
    if (admForm) admForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!studentName.value.trim() || !parentName.value.trim() || !phone.value.trim()) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in the student\u2019s name, parent\u2019s name and mobile number, then submit again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Admission reference, e.g. BFS-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'BFS-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      var t = totals();
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Admission application received!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + parentName.value.trim() + '! '));
      box.appendChild(msgEl('b', studentName.value.trim()));
      box.appendChild(msgText(' has applied for '));
      box.appendChild(msgEl('b', sumClass.textContent));
      box.appendChild(msgText(' at Bright Future School. First payment estimate: '));
      box.appendChild(msgEl('b', sumTotal.textContent));
      box.appendChild(msgText(' (includes admission fee, security, annual charges and first month\u2019s fee'));
      if (t.trans) box.appendChild(msgText(' plus school transport'));
      if (t.discount) box.appendChild(msgText(', with 10% sibling discount applied'));
      box.appendChild(msgText('). Your admission reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Our admissions office will call '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' within 2 working days to arrange the entry test and campus visit.'));
      // WhatsApp confirmation: opens a pre-filled message to the school.
      if (waWrap && waLink) {
        var msg = 'Hello Bright Future School! I would like to confirm admission application ' + ref + ': ' +
          studentName.value.trim() + ' for ' + sumClass.textContent +
          '. First payment estimate: ' + sumTotal.textContent + '. Parent: ' + parentName.value.trim() + '.';
        waLink.href = 'https://wa.me/923007654321?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Message received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('We will reply to ' + ph + ' during school hours. For admissions, call 0300 765 4321.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "School Open Now" only during the school's own ----- */
  /* hours (see the hours table); otherwise closed. Times are minutes     */
  /* after midnight: 8:00=480, 15:00=900, Sat 9:00=540 to 12:00=720.      */
  function schoolOpenAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return false;                              // Sunday closed
    if (dow === 6) return within(540, 720);                   // Saturday 9:00 AM – 12:00 PM
    return within(480, 900);                                  // Mon–Fri 8:00 AM – 3:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = schoolOpenAt(new Date());
      statusTitle.textContent = open ? 'School Open Now' : 'School Closed — Admissions Office Mon–Fri';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();
