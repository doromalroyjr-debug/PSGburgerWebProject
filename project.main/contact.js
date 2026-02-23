(function () {
  var form = document.getElementById('contactForm');
  var sentEl = document.getElementById('sentMessage');

  if (!form || !sentEl) return;

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();

    // Optional: basic validation
    var email = form.querySelector('[name="email"]');
    var message = form.querySelector('[name="message"]');
    if (!email || !email.value.trim()) {
      email && email.focus();
      return;
    }
    if (!message || !message.value.trim()) {
      message && message.focus();
      return;
    }

    // Hide form, show success message
    form.style.display = 'none';
    sentEl.hidden = false;
    sentEl.setAttribute('aria-live', 'polite');

    // Optional: scroll success into view
    sentEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();