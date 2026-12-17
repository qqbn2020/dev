(function () {
  'use strict';

  // 复制联系方式
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      var status = btn.parentElement.querySelector('.copy-status');
      var done = function () {
        if (status) {
          status.textContent = '已复制 ' + value;
          window.setTimeout(function () { status.textContent = ''; }, 2200);
        }
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(done).catch(function () { fallbackCopy(value, done); });
      } else {
        fallbackCopy(value, done);
      }
    });
  });

  function fallbackCopy(text, done) {
    var input = document.createElement('textarea');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(input);
    done();
  }

  // 二维码大图
  var modal = document.getElementById('qrModal');
  var modalImg = modal.querySelector('img');
  var modalTitle = modal.querySelector('.modal-title');

  function openModal(src, title) {
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.qr-wrap').forEach(function (wrap) {
    var open = function () { openModal(wrap.getAttribute('data-qr'), wrap.getAttribute('data-title')); };
    wrap.addEventListener('click', open);
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  modal.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
