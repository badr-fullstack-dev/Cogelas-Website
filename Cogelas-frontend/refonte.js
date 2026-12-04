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

/* Sous-navigation par ancres : lien actif au défilement (IntersectionObserver, aucun écouteur de scroll) */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var links = Array.prototype.slice.call(document.querySelectorAll('.qs-subnav a[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) { var el = document.querySelector(a.getAttribute('href')); if (el) map[a.getAttribute('href')] = { a: a, el: el }; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
        var item = map['#' + e.target.id];
        if (item) { item.a.classList.add('is-active'); item.a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Object.keys(map).forEach(function (k) { io.observe(map[k].el); });
  });
})();
