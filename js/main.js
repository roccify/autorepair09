document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');
  const svcToggle = document.getElementById('svcToggle');
  const svcSub = document.getElementById('svcSub');

  function openNav() { mobileNav.classList.add('open'); document.body.style.overflow='hidden'; }
  function closeNav() { mobileNav.classList.remove('open'); document.body.style.overflow=''; }
  if (hamburger) hamburger.addEventListener('click', openNav);
  if (mobileClose) mobileClose.addEventListener('click', closeNav);
  if (svcToggle && svcSub) {
    svcToggle.addEventListener('click', () => {
      svcSub.classList.toggle('open');
      const svg = svcToggle.querySelector('svg');
      if (svg) svg.style.transform = svcSub.classList.contains('open') ? 'rotate(180deg)' : '';
    });
  }

  // Accordion
  document.querySelectorAll('.acc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc-item');
      const open = item.classList.contains('open');
      document.querySelectorAll('.acc-item.open').forEach(el => el.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });

  // Scroll reveal
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.fade-up, .fade-in').forEach(el => { if (!el.classList.contains('vis')) obs.observe(el); });

  // Counters
  function countUp(el, target, sfx, dur=1600) {
    let s=0, step=target/(dur/16);
    const t = setInterval(()=>{
      s+=step; if(s>=target){el.textContent=target.toLocaleString()+sfx;clearInterval(t);}
      else el.textContent=Math.floor(s).toLocaleString()+sfx;
    },16);
  }
  const cObs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const el=e.target; countUp(el,+el.dataset.count,el.dataset.sfx||'');
        cObs.unobserve(el);
      }
    });
  },{threshold:0.5});
  document.querySelectorAll('[data-count]').forEach(el=>cObs.observe(el));

  // Year
  document.querySelectorAll('.yr').forEach(el=>el.textContent=new Date().getFullYear());
});
