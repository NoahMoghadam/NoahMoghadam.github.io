// Clips play only while on screen, and never for visitors who ask for less motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const play = new IntersectionObserver(items => items.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !target.ended) target.play().catch(() => {});
    else target.pause();
  }), { threshold: 0.35 });
  document.querySelectorAll('video').forEach(v => play.observe(v));
}

// Highlight the current section in the left navigation and open its sub-links.
const links = [...document.querySelectorAll('.rail nav a')];
const targets = links.map(a => document.querySelector(a.hash));
function mark() {
  let now = targets.findLastIndex(t => t.getBoundingClientRect().top <= innerHeight * 0.35);
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) now = links.length - 1;
  const top = links[now]?.closest('nav > ul > li');
  links.forEach((a, i) => {
    a.classList.toggle('on', i === now || a.parentElement === top);
    i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  });
  document.querySelectorAll('.rail nav > ul > li').forEach(li => li.classList.toggle('open', li === top));
}
addEventListener('scroll', mark, { passive: true });
addEventListener('resize', mark);
mark();
