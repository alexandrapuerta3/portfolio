// Portfolio · Alexandra Puerta Martín
// 1) Menú desplegable en móvil  2) Resaltar la sección visible en el menú

(function () {
  'use strict';

  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.site-nav');
  var label = toggle ? toggle.querySelector('.visually-hidden') : null;
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));

  // ---------- 1) Menú móvil ----------
  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (label) label.textContent = open ? 'Cerrar menú' : 'Abrir menú';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Al elegir una sección, se cierra el menú
    links.forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    // Escape cierra el menú y devuelve el foco al botón
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    // Clic fuera del menú lo cierra
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });

    // Al pasar a escritorio, el menú vuelve a su estado normal
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function () {
      setMenu(false);
    });
  }

  // ---------- 2) Sección activa en el menú ----------
  if (!('IntersectionObserver' in window)) return;

  var byId = {};
  links.forEach(function (link) {
    byId[link.getAttribute('href').slice(1)] = link;
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (l) { l.removeAttribute('aria-current'); });
      var active = byId[entry.target.id];
      if (active) active.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  Object.keys(byId).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) observer.observe(section);
  });
})();
