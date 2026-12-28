// Clips play only while on screen, and never on their own for visitors who ask for less motion.
// Each clip gets one Pause/Play button in place of the browser's full control bar.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('figure video').forEach(v => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'toggle';
  const label = () => { b.textContent = v.paused ? 'Play' : 'Pause'; b.classList.toggle('paused', v.paused); };
  b.onclick = () => { v.dataset.held = v.paused ? '' : '1'; v.paused ? v.play() : v.pause(); };
  v.onplay = v.onpause = label;
  v.controls = false;
  v.after(b);
  label();
});
if (!still) {
  const play = new IntersectionObserver(items => items.forEach(({ target: v, isIntersecting }) => {
    if (!isIntersecting) v.pause();
    else if (!v.ended && !v.dataset.held) v.play().catch(() => {});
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
