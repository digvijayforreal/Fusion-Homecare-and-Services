(function () {
  var WA_NUMBER = '919920484282';

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // Header shadow on scroll
  var header = document.querySelector('.header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Booking form -> WhatsApp message
  var form = document.getElementById('bookForm');
  var errorBox = document.getElementById('formError');
  if (!form) return;

  var dateInput = form.elements.date;
  if (dateInput) {
    var t = new Date();
    dateInput.min = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var required = [f.name, f.service, f.area];
    var ok = true;

    required.forEach(function (el) {
      var empty = !el.value.trim();
      el.classList.toggle('invalid', empty);
      if (empty) ok = false;
    });

    errorBox.hidden = ok;
    if (!ok) {
      required.filter(function (el) { return !el.value.trim(); })[0].focus();
      return;
    }

    var lines = [
      'Hello Fusion Homecare, I want to book a service.',
      '',
      'Name: ' + f.name.value.trim(),
      'Service: ' + f.service.value,
      'Area / Address: ' + f.area.value.trim()
    ];
    if (f.date.value) {
      var d = f.date.value.split('-');
      lines.push('Preferred Date: ' + d[2] + '/' + d[1] + '/' + d[0]);
    }
    if (f.details.value.trim()) lines.push('Details: ' + f.details.value.trim());

    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
  });

  form.addEventListener('input', function (e) {
    if (e.target.classList.contains('invalid') && e.target.value.trim()) {
      e.target.classList.remove('invalid');
    }
  });
})();
