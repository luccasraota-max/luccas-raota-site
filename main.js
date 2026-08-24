(() => {
  'use strict';

  // ----- Year in footer -----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ----- Header: solid background on scroll -----
  const header = document.getElementById('site-header');
  const onScrollHeader = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  // ----- Mobile menu -----
  const burger = document.getElementById('burger');
  const nav = document.getElementById('main-nav');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
    document.body.style.overflow = !open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      burger.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ----- Active nav link on scroll -----
  const sections = ['top', 'portfolio', 'servicos', 'clientes', 'sobre', 'contato']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));

  const setActive = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0];
    sections.forEach((sec) => {
      if (sec.offsetTop <= y) current = sec;
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === current.id);
    });
  };
  setActive();
  window.addEventListener('scroll', setActive, { passive: true });

  // ----- Scroll reveal animations (anmt-inspired, dependency-free) -----
  const revealEls = Array.from(document.querySelectorAll('.anmt-fade'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.dataset.delay || '0', 10);
            window.setTimeout(() => el.classList.add('is-visible'), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    // Fallback: reveal everything immediately
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ----- Subtle mouse tilt on portfolio cards (anmt TiltMouse-style) -----
  const tiltEls = Array.from(document.querySelectorAll('.tilt'));
  const maxTilt = 6; // degrees

  tiltEls.forEach((el) => {
    el.style.transformStyle = 'preserve-3d';
    el.style.transition = 'transform .2s ease-out';

    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${px * maxTilt}deg) rotateX(${-py * maxTilt}deg)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
    });
  });

  // ----- Prevent double-triggering delayed reveal for users who prefer reduced motion -----
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ----- Video modal (popup player for the portfolio) -----
  const modal = document.getElementById('video-modal');
  const modalBackdrop = document.getElementById('video-modal-backdrop');
  const modalClose = document.getElementById('video-modal-close');
  const modalFrame = document.getElementById('video-modal-frame');
  const modalTitle = document.getElementById('video-modal-title');
  const portfolioButtons = Array.from(document.querySelectorAll('.portfolio-item[data-embed]'));

  let lastFocused = null;

  const openVideoModal = (embedUrl, title) => {
    lastFocused = document.activeElement;
    modalTitle.textContent = title || '';
    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.title = title || 'Vídeo';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media';
    iframe.allowFullscreen = true;
    modalFrame.innerHTML = '';
    modalFrame.appendChild(iframe);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeVideoModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modalFrame.innerHTML = ''; // stops playback
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  };

  if (modal) {
    portfolioButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const embed = btn.dataset.embed;
        if (embed) {
          openVideoModal(embed, btn.dataset.title);
        } else if (btn.dataset.videoUrl) {
          window.open(btn.dataset.videoUrl, '_blank', 'noopener');
        }
      });
    });

    modalBackdrop.addEventListener('click', closeVideoModal);
    modalClose.addEventListener('click', closeVideoModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeVideoModal();
    });
  }
})();
