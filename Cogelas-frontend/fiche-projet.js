/* Lightbox simple et accessible (<dialog>) : clic sur une vignette, Échap pour fermer, flèches ← → pour naviguer */
(function () {
  var dlg = document.getElementById('fpLb');
  if (!dlg || !dlg.showModal) return;
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('.fp-thumb'));
  var img = dlg.querySelector('img'), cap = dlg.querySelector('figcaption'), i = 0, opener = null;
  function show(n) {
    i = (n + thumbs.length) % thumbs.length;
    img.src = thumbs[i].getAttribute('data-full');
    img.alt = thumbs[i].getAttribute('data-cap');
    cap.textContent = thumbs[i].getAttribute('data-cap');
  }
  thumbs.forEach(function (t, n) {
    t.addEventListener('click', function () { opener = t; show(n); dlg.showModal(); dlg.querySelector('.fp-lb-x').focus(); });
  });
  dlg.querySelector('.fp-lb-x').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.fp-lb-prev').addEventListener('click', function () { show(i - 1); });
  dlg.querySelector('.fp-lb-next').addEventListener('click', function () { show(i + 1); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  dlg.addEventListener('close', function () { if (opener) opener.focus(); });
})();
