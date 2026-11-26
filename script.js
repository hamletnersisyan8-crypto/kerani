(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (menuButton && nav) {
    const setMenu = (open) => {
      nav.classList.toggle('open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Փակել ընտրացանկը' : 'Բացել ընտրացանկը');
    };

    menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    // Փակել Escape-ով (ֆոկուսը վերադարձնելով կոճակին)
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menuButton.focus();
      }
    });

    // Փակել ընտրացանկից դուրս սեղմելիս
    document.addEventListener('click', (event) => {
      if (nav.classList.contains('open') && header && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    // Էկրանը լայնացնելիս ընտրացանկի վիճակը զրոյացնել
    window.matchMedia('(min-width: 651px)').addEventListener('change', (event) => {
      if (event.matches) setMenu(false);
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }
})();
