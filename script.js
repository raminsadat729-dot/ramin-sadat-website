const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const filters = document.querySelectorAll('.filter');
const posts = document.querySelectorAll('.post-card');
function applyFilter(category) {
  filters.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === category));
  posts.forEach(post => {
    post.hidden = category !== 'همه' && post.dataset.category !== category;
  });
}
filters.forEach(btn => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));
document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', () => {
    const category = card.dataset.filter;
    filters.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === category));
    posts.forEach(post => post.hidden = post.dataset.category !== category);
  });
});
