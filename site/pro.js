/* ArchRay /pro/ self-serve API key recovery handler (zero inline script, CSP-safe). */
(function () {
  'use strict';
  function initResendKeyForm() {
    var form = document.querySelector('[data-resend-key-form]');
    if (!form) return;
    var input = form.querySelector('input[name="email"]');
    var btn = form.querySelector('button[type="submit"]');
    var status = form.querySelector('[data-resend-status]');
    if (!input || !btn || !status) return;

    var okMsg = form.getAttribute('data-ok-msg')
      || 'If an active Pro or Team subscription exists for this email, a fresh API key and billing portal link have been sent from alerts@archray.dev.';
    var errMsg = form.getAttribute('data-err-msg')
      || 'Unable to reach mcp.archray.dev right now. Please try again or email pro@archray.dev.';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (input.value || '').trim();
      if (!email) {
        input.focus();
        return;
      }
      btn.disabled = true;
      status.className = 'key-recover-status';
      status.textContent = '...';

      fetch('https://mcp.archray.dev/v1/billing/resend-key', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: email }),
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function () {
          status.className = 'key-recover-status is-ok';
          status.textContent = okMsg;
        })
        .catch(function () {
          status.className = 'key-recover-status is-err';
          status.textContent = errMsg;
        })
        .finally(function () {
          btn.disabled = false;
        });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initResendKeyForm);
  else initResendKeyForm();
})();
