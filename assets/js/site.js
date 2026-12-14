(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menu && nav) {
    const close = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); menu.textContent='MENU'; };
    menu.addEventListener('click', () => { const open=nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); menu.setAttribute('aria-label',open?'Close navigation':'Open navigation'); menu.textContent=open?'CLOSE':'MENU'; });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  }
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls=document.querySelectorAll('.reveal');
  if(reduced || !('IntersectionObserver' in window)) revealEls.forEach(el=>el.classList.add('visible'));
  else {
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
    revealEls.forEach(el=>observer.observe(el));
  }
  const materialButtons=document.querySelectorAll('[data-material]');
  const materialReadout=document.querySelector('.material-readout');
  const materialNames={concrete:'01 / MINERAL CONCRETE — RAW, QUIET, TACTILE',brass:'02 / BRUSHED BRASS — WARM, SATIN, PRECISE',glass:'03 / SMOKED GLASS — REFLECTIVE, DARK, TRANSLUCENT'};
  materialButtons.forEach(button=>{
    const activate=()=>{
      materialButtons.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
      const hero=document.querySelector('.hero-visual');
      if(hero)hero.dataset.material=button.dataset.material;
      if(materialReadout)materialReadout.textContent=materialNames[button.dataset.material];
    };
    button.addEventListener('click',activate);
    button.addEventListener('focus',activate);
  });
  const progress=document.querySelector('.progress');
  if(progress){const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%';};window.addEventListener('scroll',update,{passive:true});update();}
  document.querySelectorAll('[data-filter-group]').forEach(group=>{
    const buttons=group.querySelectorAll('[data-filter]'); const items=document.querySelectorAll(group.dataset.filterGroup);
    buttons.forEach(button=>button.addEventListener('click',()=>{buttons.forEach(b=>b.classList.toggle('active',b===button));const filter=button.dataset.filter;items.forEach(item=>item.classList.toggle('hidden',filter!=='all'&&item.dataset.category!==filter));}));
  });
  const form=document.querySelector('#contactForm');
  if(form)form.addEventListener('submit',event=>{
    event.preventDefault();if(!form.reportValidity())return;
    const data=new FormData(form),v=k=>String(data.get(k)||'').trim();
    const message=['NEW PROJECT ENQUIRY — CRAFT INFRA & DESIGN','','Name: '+v('name'),'Phone: '+v('phone'),'Email: '+(v('email')||'Not provided'),'Location: '+v('city'),'Project Type: '+v('project'),'Estimated Budget: '+(v('budget')||'Not specified'),'','Project Details:',v('message')].join('\n');
    const status=document.querySelector('#formStatus');
    if(status){status.textContent='Your enquiry is ready. WhatsApp will open in a new tab; review the details and press Send there.';status.classList.add('show');}
    window.open('https://wa.me/918521579125?text='+encodeURIComponent(message),'_blank','noopener');
  });
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
})();