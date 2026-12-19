(function () {
  'use strict';
  var root = document.querySelector('.lp-low-carb');
  if (!root) return;

  /* 1. Filtro de receitas */
  var buttons = root.querySelectorAll('.lp-filter__btn');
  var cards = root.querySelectorAll('.lp-recipe');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      cards.forEach(function (c) {
        c.hidden = !(f === 'all' || c.getAttribute('data-cat') === f);
      });
    });
  });

  /* 2. Realce da página de receita ao passar o mouse/foco nas notas */
  root.querySelectorAll('.lp-anatomy__notes li').forEach(function (li) {
    var target = root.querySelector('[data-note="' + li.getAttribute('data-target') + '"]');
    if (!target) return;
    li.setAttribute('tabindex', '0');
    var on = function () { target.classList.add('is-lit'); };
    var off = function () { target.classList.remove('is-lit'); };
    li.addEventListener('mouseenter', on);
    li.addEventListener('mouseleave', off);
    li.addEventListener('focus', on);
    li.addEventListener('blur', off);
  });

  /* 3. Barra fixa de compra: aparece depois do hero, some na seção de oferta */
  var bar = root.querySelector('[data-lp-sticky]');
  var hero = root.querySelector('[data-lp-hero]');
  var offer = root.querySelector('#offer');
  if (bar && hero && 'IntersectionObserver' in window) {
    var heroGone = false, offerSeen = false;
    var update = function () { bar.classList.toggle('is-visible', heroGone && !offerSeen); };
    new IntersectionObserver(function (e) { heroGone = !e[0].isIntersecting; update(); }).observe(hero);
    if (offer) new IntersectionObserver(function (e) { offerSeen = e[0].isIntersecting; update(); }).observe(offer);
  }
})();
