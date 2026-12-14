(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (menu && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
      menu.textContent = 'MENU';
    };
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menu.textContent = open ? 'CLOSE' : 'MENU';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = document.querySelector('.progress');

  if (!reduced && window.gsap && window.ScrollTrigger) {
    document.documentElement.classList.add('js-motion');
    gsap.registerPlugin(ScrollTrigger);

    // A short cinematic image wipe followed by a calm editorial text entrance.
    const hero = document.querySelector('.hero, .page-hero');
    if (hero) {
      const image = hero.querySelector('.hero-media img');
      const content = hero.querySelector('.hero-content');
      const eyebrow = content && content.querySelector('.eyebrow');
      const heading = content && content.querySelector('h1');
      const copy = content && content.querySelector('.hero-copy');
      const actions = content && content.querySelector('.hero-actions');
      const meta = content && content.querySelector('.hero-meta');
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (image) intro.fromTo(image, { scale: 1.09, clipPath: 'inset(0 0 0 100%)' }, { scale: 1, clipPath: 'inset(0 0 0 0%)', duration: 1.45, ease: 'power3.inOut' }, 0);
      if (eyebrow) intro.fromTo(eyebrow, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .65 }, .35);
      if (heading) intro.fromTo(heading, { y: 42, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .9 }, .45);
      if (copy) intro.fromTo(copy, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7 }, .76);
      if (actions) intro.fromTo(actions, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6 }, .92);
      if (meta) intro.fromTo(meta, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6 }, 1.05);
    }

    // Content reveals are brief and triggered once to avoid scroll fatigue.
    gsap.utils.toArray('.reveal').forEach(element => {
      gsap.fromTo(element, { y: 32, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: .82, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true }
      });
    });

    // Slow image drift adds depth without trapping scroll or moving layout.
    gsap.utils.toArray('.feature-pair .image-frame img, .project-item .image-frame img, .work-item .image-frame img, .service-photo img, .story-image img').forEach(image => {
      const frame = image.closest('.image-frame, .story-image, .service-photo');
      if (!frame) return;
      gsap.fromTo(image, { yPercent: -2, scale: 1.035 }, {
        yPercent: 2, scale: 1.07, ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: .7 }
      });
    });

    // The work index enters as a staggered sequence, never as generic floating cards.
    ['.service-row', '.principle', '.process-step', '.project-item', '.work-item'].forEach(selector => {
      gsap.utils.toArray(selector).forEach((element, index) => {
        gsap.fromTo(element, { y: 20, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: .68, delay: (index % 4) * .04, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 91%', once: true }
        });
      });
    });

    if (progress) {
      gsap.to(progress, { width: '100%', ease: 'none', scrollTrigger: {
        trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: .2
      }});
    }
  } else {
    document.querySelectorAll('.reveal').forEach(item => item.classList.add('visible'));
    if (progress) {
      const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
      };
      window.addEventListener('scroll', update, { passive: true });
      update();
    }
  }

  // Existing project filters.
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const buttons = group.querySelectorAll('[data-filter]');
    const items = document.querySelectorAll(group.dataset.filterGroup);
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(item => item.classList.toggle('active', item === button));
      const filter = button.dataset.filter;
      items.forEach(item => item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter));
    }));
  });

  // The enquiry form prepares a WhatsApp message; the visitor explicitly sends it there.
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

  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());
})();