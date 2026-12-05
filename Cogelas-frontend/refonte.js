/* Refonte — animations légères. Contenu visible par défaut (sans JS ou avec prefers-reduced-motion : rien ne change).
   Le défilement/apparition « .reveal » est géré par script.js (IntersectionObserver, une seule fois par élément) ;
   ici : classe d'activation, décalages échelonnés, ombre d'en-tête (sentinelle IntersectionObserver, aucun écouteur de scroll). */
(function () {
  var root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  root.classList.add('h-js');

  document.addEventListener('DOMContentLoaded', function () {
    // Décalage échelonné : titres d'abord (0), puis contenus (90 ms) + 100 ms par élément d'une même rangée
    var groups = new Map();
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
      var inHero = !!el.closest('.hero');
      var key = el.parentElement.tagName === 'LI' ? el.parentElement.parentElement : el.parentElement;
      var g = groups.get(key) || []; g.push({ el: el, hero: inHero }); groups.set(key, g);
    });
    groups.forEach(function (list) {
      var cols = list.length === 4 ? 2 : Math.min(list.length, 3);
      list.forEach(function (it, i) {
        var d = it.el.classList.contains('st') ? 0 : 90 + (i % cols) * 100;
        if (it.hero) d = 350 + i * 120;               // hero : après le titre
        it.el.style.setProperty('--rd', d + 'ms');
        // le délai ne doit pas ralentir les survols une fois l'apparition terminée
        it.el.addEventListener('transitionend', function (e) {
          if (e.propertyName === 'opacity') it.el.style.removeProperty('--rd');
        });
      });
    });

    // En-tête : ombre après quelques pixels de défilement (sentinelle de 8 px en haut de page)
    var header = document.getElementById('header');
    if (header) {
      var s = document.createElement('div');
      s.setAttribute('aria-hidden', 'true');
      s.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none;visibility:hidden';
      document.body.insertBefore(s, document.body.firstChild);
      new IntersectionObserver(function (en) {
        header.classList.toggle('h-stuck', !en[0].isIntersecting);
      }).observe(s);
    }
  });
})();

/* Réalisations : filtre par expertise (actif uniquement si les tuiles portent data-expertise ; sans JS, tout reste affiché) */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.querySelector('[data-filters]');
    var tiles = Array.prototype.slice.call(document.querySelectorAll('.refs6 .tile'));
    if (!bar || !tiles.some(function (t) { return t.hasAttribute('data-expertise'); })) return;
    bar.hidden = false;
    var status = document.querySelector('[data-filter-status]');
    var pills = Array.prototype.slice.call(bar.querySelectorAll('[data-filter]'));
    function count(key) {
      return tiles.filter(function (t) { return key === 'all' || (t.getAttribute('data-expertise') || '').split(/\s+/).indexOf(key) > -1; }).length;
    }
    pills.forEach(function (p) { var c = p.querySelector('.rl-count'); if (c) c.textContent = count(p.getAttribute('data-filter')); });
    function apply(key) {
      var n = 0;
      tiles.forEach(function (t) {
        var ok = key === 'all' || (t.getAttribute('data-expertise') || '').split(/\s+/).indexOf(key) > -1;
        t.hidden = !ok;
        if (ok) { n++; t.classList.add('visible'); }
      });
      pills.forEach(function (p) { p.setAttribute('aria-pressed', String(p.getAttribute('data-filter') === key)); });
      if (status) status.textContent = n + (n > 1 ? ' réalisations affichées' : ' réalisation affichée');
    }
    pills.forEach(function (p) {
      p.addEventListener('click', function () {
        apply(p.getAttribute('data-filter'));
        if (bar.scrollWidth > bar.clientWidth) bar.scrollLeft = p.offsetLeft - (bar.clientWidth - p.offsetWidth) / 2;
      });
    });
  });
})();
