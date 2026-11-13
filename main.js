document.documentElement.classList.add('js');

// iframe のプレビューを枠の幅に合わせて縮小
const views = document.querySelectorAll('.frame-view');
const fit = () => views.forEach(v => {
  const f = v.querySelector('iframe');
  if (f) f.style.transform = `scale(${v.clientWidth / 1280})`;
});
fit();
if ('ResizeObserver' in window) {
  const ro = new ResizeObserver(fit);
  views.forEach(v => ro.observe(v));
} else {
  window.addEventListener('resize', fit);
}

// ヘッダーの境界線
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// スクロールでふわっと表示
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(el => io.observe(el));
} else {
  items.forEach(el => el.classList.add('in'));
}

document.getElementById('year').textContent = new Date().getFullYear();
