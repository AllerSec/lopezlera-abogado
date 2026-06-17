/* forms.js — accessible client-side validation for the contact form.
   No backend required on GitHub Pages: on success it composes a mailto
   so the message reaches the inbox. Swap the handler for a form endpoint
   (Formspree/Web3Forms) later by changing submit() only. */
(function () {
  'use strict';
  var form = document.getElementById('contact-form');
  if (!form) return;

  var EMAIL_TO = 'info@lopezleraabogado.es';
  var status = form.querySelector('[data-form-status]');

  function msgEl(name) { return form.querySelector('[data-msg-for="' + name + '"]'); }
  function setError(field, name, text) {
    field.classList.add('field--error');
    var m = msgEl(name); if (m) m.textContent = text;
    var input = form.elements[name];
    if (input) input.setAttribute('aria-invalid', 'true');
  }
  function clearError(field, name) {
    field.classList.remove('field--error');
    var m = msgEl(name); if (m) m.textContent = '';
    var input = form.elements[name];
    if (input) input.removeAttribute('aria-invalid');
  }

  var rules = {
    name: function (v) { return v.trim().length >= 2 || 'Indica tu nombre y apellidos.'; },
    phone: function (v) { return /^[+\d][\d\s().-]{6,}$/.test(v.trim()) || 'Introduce un teléfono válido.'; },
    email: function (v) { return v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'El email no parece válido.'; },
    message: function (v) { return v.trim().length >= 10 || 'Cuéntame un poco más sobre tu caso.'; },
    privacy: function (v, el) { return el.checked || 'Debes aceptar la política de privacidad.'; }
  };

  function field(name) {
    var el = form.elements[name];
    return el ? el.closest('.field') || el.closest('.checkbox') || el.parentNode : null;
  }

  function validateField(name) {
    var el = form.elements[name];
    if (!el || !rules[name]) return true;
    var res = rules[name](el.value || '', el);
    var f = field(name);
    if (res === true) { clearError(f, name); return true; }
    setError(f, name, res); return false;
  }

  // live-clear errors as the user fixes them
  ['name', 'phone', 'email', 'message'].forEach(function (n) {
    var el = form.elements[n];
    if (el) el.addEventListener('input', function () { if (field(n).classList.contains('field--error')) validateField(n); });
  });
  var pv = form.elements.privacy;
  if (pv) pv.addEventListener('change', function () { validateField('privacy'); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var names = ['name', 'phone', 'email', 'message', 'privacy'];
    var ok = true, firstBad = null;
    names.forEach(function (n) { if (!validateField(n)) { ok = false; if (!firstBad) firstBad = n; } });

    if (!ok) {
      if (status) { status.style.color = 'var(--oxblood-ink)'; status.textContent = 'Revisa los campos marcados.'; }
      if (firstBad && form.elements[firstBad]) form.elements[firstBad].focus();
      return;
    }

    var data = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      area: form.elements.area ? form.elements.area.value : '',
      message: form.elements.message.value.trim()
    };

    var subject = 'Consulta web' + (data.area ? ' · ' + data.area : '') + ' — ' + data.name;
    var bodyLines = [
      'Nombre: ' + data.name,
      'Teléfono: ' + data.phone,
      'Email: ' + (data.email || '—'),
      'Área: ' + (data.area || '—'),
      '',
      data.message
    ];
    var href = 'mailto:' + EMAIL_TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(bodyLines.join('\n'));

    if (status) {
      status.style.color = 'var(--ink-2)';
      status.textContent = 'Abriendo tu correo para enviar la consulta… Si no se abre, escríbeme a ' + EMAIL_TO + '.';
    }
    window.location.href = href;
  });
})();
