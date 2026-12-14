(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menu.textContent = open ? 'CLOSE' : 'MENU';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
      menu.textContent = 'MENU';
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        menu.textContent = 'MENU';
      }
    });
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal = document.querySelectorAll('.reveal');
  const progress = document.querySelector('.progress');

  if (!reduced && window.gsap && window.ScrollTrigger) {
    document.documentElement.classList.add('js-motion');
    gsap.registerPlugin(ScrollTrigger);

    // Cinematic opening: restrained image settle, then editorial typography.
    const hero = document.querySelector('.hero, .page-hero');
    if (hero) {
      const heroImage = hero.querySelector('.hero-media img');
      const heroContent = hero.querySelector('.hero-content');
      const introTargets = heroContent ? heroContent.querySelectorAll('.eyebrow,h1,.hero-copy,.hero-actions,.hero-meta') : [];
      const opening = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (heroImage) opening.fromTo(heroImage, { scale: 1.08, clipPath: 'inset(0 0 0 100%)' }, { scale: 1, clipPath: 'inset(0 0 0 0%)', duration: 1.45, ease: 'power3.inOut' }, 0);
      if (introTargets.length) opening.fromTo(introTargets, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.12 }, 0.22);
      const mark = hero.querySelector('.hero-mark');
      if (mark) opening.fromTo(mark, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.65);
    }

    // Scroll reveals use short travel distances to preserve reading rhythm.
    gsap.utils.toArray('.reveal').forEach((element) => {
      gsap.fromTo(element, { y: 34, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.95, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true }
      });
    });

    // Architectural photography drifts gently against the scroll, never hijacking it.
    gsap.utils.toArray('.feature-pair .image-frame img, .project-item .image-frame img, .work-item .image-frame img, .service-photo img').forEach((image) => {
      gsap.fromTo(image, { yPercent: -3, scale: 1.035 }, {
        yPercent: 3, scale: 1.075, ease: 'none',
        scrollTrigger: { trigger: image.closest('.image-frame'), start: 'top bottom', end: 'bottom top', scrub: 0.7 }
      });
    });

    // Staggered capability rows and editorial project entries.
    gsap.utils.toArray('.service-row, .principle, .process-step').forEach((item, index) => {
      gsap.fromTo(item, { y: 22, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.7, delay: (index % 4) * 0.055, ease: 'power2.out',
        scrollTrigger: { trigger: item, start: 'top 91%', once: true }
      });
    });

    if (progress) {
      gsap.to(progress, { width: '100%', ease: 'none', scrollTrigger: {
        trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.2
      }});
    }
  } else {
    reveal.forEach(item => item.classList.add('visible'));
    if (progress) {
      const updateProgress = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    }
  }

  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const buttons = group.querySelectorAll('[data-filter]');
    const items = document.querySelectorAll(group.dataset.filterGroup);
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(item => item.classList.toggle('active', item === button));
      const filter = button.dataset.filter;
      items.forEach(item => item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter));
    }));
  });

  const form = document.querySelector('#contactForm');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const value = key => String(data.get(key) || '').trim();
    const message = [
      'NEW PROJECT ENQUIRY — CRAFT INFRA & DESIGN',
      '',
      'Name: ' + value('name'),
      'Phone: ' + value('phone'),
      'Email: ' + (value('email') || 'Not provided'),
      'Location: ' + value('city'),
      'Project Type: ' + value('project'),
      'Estimated Budget: ' + (value('budget') || 'Not specified'),
      '',
      'Project Details:',
      value('message')
    ].join('\n');
    const status = document.querySelector('#formStatus');
    if (status) {
      status.textContent = 'Your enquiry details are prepared. WhatsApp will open in a new tab; press Send there to submit your message.';
      status.classList.add('show');
    }
    window.open('https://wa.me/918521579125?text=' + encodeURIComponent(message), '_blank', 'noopener');
  });

  const year = document.querySelectorAll('[data-year]');
  year.forEach(node => node.textContent = new Date().getFullYear());
})();