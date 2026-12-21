/* Progressive enhancement for navigation, filters and restrained motion. */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    var menu = document.querySelector('.studio-menu');
    if (menu) {
      menu.addEventListener('click', function (event) {
        if (event.target.closest('a')) menu.open = false;
      });
      document.addEventListener('click', function (event) {
        if (menu.open && !menu.contains(event.target)) menu.open = false;
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menu.open) {
          menu.open = false;
          menu.querySelector('summary').focus();
        }
      });
    }

    var grid = document.querySelector('[data-project-grid]');
    var controls = document.querySelector('[data-filter-controls]');
    if (grid && controls) {
      var cards = Array.from(grid.querySelectorAll('.studio-card'));
      var buttons = Array.from(controls.querySelectorAll('[data-filter]'));
      var count = document.querySelector('[data-project-count]');
      controls.addEventListener('click', function (event) {
        var button = event.target.closest('[data-filter]');
        if (!button) return;
        var filter = button.dataset.filter;
        var visible = 0;
        buttons.forEach(function (item) {
          item.setAttribute('aria-pressed', String(item === button));
        });
        cards.forEach(function (card) {
          var show = filter === 'all' || card.dataset.category === filter;
          card.hidden = !show;
          if (show) {
            visible++;
            card.classList.add('is-visible');
          }
        });
        grid.classList.toggle('is-filtered', filter !== 'all');
        if (count) count.textContent = visible + (visible === 1 ? ' project' : ' projects');
      });
      document.documentElement.classList.add('is-enhanced');

      var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      if ('IntersectionObserver' in window && !motion.matches) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
        cards.forEach(function (card) {
          card.setAttribute('data-reveal', '');
          observer.observe(card);
        });
        document.documentElement.classList.add('motion-ready');
        if (motion.addEventListener) motion.addEventListener('change', function () {
          if (motion.matches) {
            observer.disconnect();
            document.documentElement.classList.remove('motion-ready');
          }
        });
      }
    }

    var navLinks = Array.from(document.querySelectorAll('.studio-nav a[href^="#"]'));
    var sections = navLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    });
    if (navLinks.length && sections.every(Boolean)) {
      var pending = false;
      function updateNavigation() {
        var current = -1;
        sections.forEach(function (section, index) {
          if (section.getBoundingClientRect().top <= 110) current = index;
        });
        navLinks.forEach(function (link, index) {
          if (index === current) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
        pending = false;
      }
      window.addEventListener('scroll', function () {
        if (!pending) {
          pending = true;
          window.requestAnimationFrame(updateNavigation);
        }
      }, { passive: true });
      window.addEventListener('resize', updateNavigation);
      updateNavigation();
    }
  });
})();
