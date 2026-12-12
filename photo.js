// Click the profile photo to see it full size. Without JavaScript the link simply opens the image.
document.addEventListener('DOMContentLoaded', function () {
  var link = document.querySelector('.photo');
  if (!link || typeof HTMLDialogElement !== 'function') return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML =
    '<img alt="Einar Bakke">' +
    '<button type="button">' +
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
    '</button>';
  document.body.appendChild(dialog);

  var big = dialog.querySelector('img');
  var close = dialog.querySelector('button');

  link.addEventListener('click', function (e) {
    e.preventDefault();
    if (!big.src) big.src = link.getAttribute('href');
    close.setAttribute('aria-label', document.documentElement.lang === 'nb' ? 'Lukk' : 'Close');
    dialog.showModal();
  });

  // Close on the button, the photo or the dark area around it. Esc closes by default.
  dialog.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('close', function () { link.focus(); });
});
