(() => {
  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const header = qs('[data-header]');
  const megaTrigger = qs('[data-mega-trigger]');
  const megaMenu = qs('[data-mega-menu]');
  const menuToggle = qs('[data-menu-toggle]');
  const menuClose = qs('[data-menu-close]');
  const mobilePanel = qs('[data-mobile-panel]');

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  };
  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  const closeMegaMenu = () => {
    if (!megaTrigger || !megaMenu) return;
    megaTrigger.setAttribute('aria-expanded', 'false');
    megaMenu.hidden = true;
  };

  const openMegaMenu = () => {
    if (!megaTrigger || !megaMenu) return;
    megaTrigger.setAttribute('aria-expanded', 'true');
    megaMenu.hidden = false;
  };

  megaTrigger?.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = megaTrigger.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMegaMenu() : openMegaMenu();
  });

  megaMenu?.addEventListener('click', (event) => event.stopPropagation());
  document.addEventListener('click', closeMegaMenu);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMegaMenu();
      closeMobileMenu();
    }
  });

  function openMobileMenu() {
    if (!mobilePanel || !menuToggle) return;
    mobilePanel.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    requestAnimationFrame(() => menuClose?.focus());
  }

  function closeMobileMenu() {
    if (!mobilePanel || !menuToggle || mobilePanel.hidden) return;
    mobilePanel.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    menuToggle.focus();
  }

  menuToggle?.addEventListener('click', openMobileMenu);
  menuClose?.addEventListener('click', closeMobileMenu);
  qsa('a', mobilePanel || document.createElement('div')).forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1024) closeMobileMenu();
    });
  });

  const revealItems = qsa('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        instance.unobserve(entry.target);
      });
    }, { threshold: 0.13, rootMargin: '0px 0px -40px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const rail = qs('[data-drag-scroll]');
  if (rail) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    rail.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      isDown = true;
      rail.classList.add('is-dragging');
      startX = event.clientX;
      scrollLeft = rail.scrollLeft;
      rail.setPointerCapture?.(event.pointerId);
    });

    rail.addEventListener('pointermove', (event) => {
      if (!isDown) return;
      const walk = (event.clientX - startX) * 1.15;
      rail.scrollLeft = scrollLeft - walk;
    });

    const stopDragging = (event) => {
      if (!isDown) return;
      isDown = false;
      rail.classList.remove('is-dragging');
      if (event?.pointerId && rail.hasPointerCapture?.(event.pointerId)) {
        rail.releasePointerCapture(event.pointerId);
      }
    };

    rail.addEventListener('pointerup', stopDragging);
    rail.addEventListener('pointercancel', stopDragging);
    rail.addEventListener('mouseleave', stopDragging);

    qs('[data-rail-prev]')?.addEventListener('click', () => {
      rail.scrollBy({ left: -Math.min(430, window.innerWidth * 0.82), behavior: 'smooth' });
    });
    qs('[data-rail-next]')?.addEventListener('click', () => {
      rail.scrollBy({ left: Math.min(430, window.innerWidth * 0.82), behavior: 'smooth' });
    });
  }

  qsa('.donation-card__tabs button').forEach((button) => {
    button.addEventListener('click', () => {
      qsa('.donation-card__tabs button').forEach((item) => {
        item.classList.toggle('is-active', item === button);
        item.setAttribute('aria-selected', item === button ? 'true' : 'false');
      });
    });
  });

  qsa('.donation-card__amounts button').forEach((button) => {
    button.addEventListener('click', () => {
      qsa('.donation-card__amounts button').forEach((item) => item.classList.toggle('is-active', item === button));
    });
  });

  qs('.newsletter__form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = qs('button[type="submit"]', form);
    if (!submit) return;
    const original = submit.innerHTML;
    submit.textContent = 'Merci !';
    submit.disabled = true;
    window.setTimeout(() => {
      submit.innerHTML = original;
      submit.disabled = false;
      form.reset();
    }, 2200);
  });

  const prototypeNote = qs('.prototype-note');
  qs('[data-prototype-close]')?.addEventListener('click', () => prototypeNote?.remove());
})();
