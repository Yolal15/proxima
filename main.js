/* ============================================================
   Proxima Life Science — JavaScript
   ============================================================ */

/* --- Sticky header shadow on scroll --- */
(function () {
  var header = document.getElementById('header');
  if (!header) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
})();

/* --- Mobile nav toggle --- */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  /* Close menu when a nav link is clicked */
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* --- Contact form --- */
(function () {
  var form = document.getElementById('contactForm');
  var successMsg = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    /* Basic validation */
    var name = form.querySelector('#name').value.trim();
    var email = form.querySelector('#email').value.trim();
    var message = form.querySelector('#message').value.trim();

    if (!name || !email || !message) {
      successMsg.style.color = '#e74c3c';
      successMsg.textContent = 'Please fill in all required fields.';
      return;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      successMsg.style.color = '#e74c3c';
      successMsg.textContent = 'Please enter a valid email address.';
      return;
    }

    /* Simulate form submission */
    successMsg.style.color = '';
    successMsg.textContent = 'Thank you! Your message has been sent. We will get back to you shortly.';
    form.reset();
  });
})();
