// Construgesso

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '5534991630614';

  // Ícones Lucide
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // Header e menu mobile
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  if (navToggle && mobileMenu) {
    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
      mobileMenu.hidden = true;
    };

    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Abrir menu de navegação' : 'Fechar menu de navegação');
      mobileMenu.hidden = isOpen;
    });

    // Fecha ao navegar
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Fecha com ESC
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // Serviços
  const serviceItems = document.querySelectorAll('.service-item');
  const stageImg = document.getElementById('stage-img');
  const stageTag = document.getElementById('stage-tag');
  const stageCaption = document.getElementById('stage-caption');
  const stageWaBtn = document.getElementById('stage-wa-btn');

  serviceItems.forEach((item) => {
    const trigger = item.querySelector('.service-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      // Ativa serviço
      serviceItems.forEach((other) => {
        const isCurrent = other === item;
        other.classList.toggle('is-active', isCurrent);
        const btn = other.querySelector('.service-trigger');
        if (btn) btn.setAttribute('aria-expanded', String(isCurrent));
      });

      // Atualiza preview
      const newSrc = trigger.dataset.img;
      const newAlt = trigger.dataset.alt || '';
      const newTag = trigger.dataset.tag || '';
      const newCaption = trigger.dataset.caption || '';
      const newWaText = trigger.dataset.wa || '';

      if (stageImg && newSrc && stageImg.getAttribute('src') !== newSrc) {
        stageImg.classList.add('is-switching');
        window.setTimeout(() => {
          stageImg.src = newSrc;
          stageImg.alt = newAlt;
          stageImg.classList.remove('is-switching');
        }, 160);
      }

      if (stageTag) stageTag.textContent = newTag;
      if (stageCaption) stageCaption.textContent = newCaption;
      if (stageWaBtn && newWaText) {
        stageWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${newWaText}`;
      }
    });
  });

  // Filtro galeria
  const filterBtns = document.querySelectorAll('.filter-btn');
  const bentoItems = document.querySelectorAll('.bento-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      bentoItems.forEach((card) => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  // Scroll reveal
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Ano rodapé
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
