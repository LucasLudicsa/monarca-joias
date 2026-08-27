// Monarca Joias — small interactions

document.documentElement.classList.add('js');

// year
document.getElementById('y').textContent = new Date().getFullYear();

// sticky nav state
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('nav--solid', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// mobile menu
const toggle = document.querySelector('.nav__toggle');
const links = document.querySelector('.nav__links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// scroll reveal
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
reveals.forEach((el) => io.observe(el));

// deep link: don't leave a hash-targeted section faded out
if (window.location.hash) {
  const target = document.querySelector(window.location.hash);
  if (target) target.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
}
// safety net: reveal anything still hidden after load
window.addEventListener('load', () => {
  setTimeout(() => reveals.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
  }), 400);
});

// play the coleção reels on hover / tap, pause on leave
document.querySelectorAll('.filmstrip video').forEach((v) => {
  const play = () => { v.play().catch(() => {}); };
  const stop = () => { v.pause(); };
  v.addEventListener('mouseenter', play);
  v.addEventListener('mouseleave', stop);
});
