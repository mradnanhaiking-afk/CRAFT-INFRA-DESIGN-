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
  if (!reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    reveal.forEach(item => observer.observe(item));
  } else reveal.forEach(item => item.classList.add('visible'));

  const progress = document.querySelector('.progress');
  if (progress && !reduced) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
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