// Teknolikha — small interactions
(() => {
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const links = document.getElementById('navLinks');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Nav turns solid after leaving the hero
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.7);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  menuBtn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  // Scroll reveal with a little stagger for siblings
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const sibs = [...e.target.parentElement.children].filter(c => c.classList.contains('reveal'));
      e.target.style.transitionDelay = `${Math.max(0, sibs.indexOf(e.target)) * 90}ms`;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Subtle 3D tilt on hover (pointer devices only)
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.tilt').forEach(el => {
      const base = el.classList.contains('frame') ? 'rotate(2.5deg) ' : '';
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = 'transform .1s';
        el.style.transform = `${base}perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transition = 'transform .5s ease';
        el.style.transform = '';
      });
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
