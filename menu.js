// The section menu on phones. Without this script the links stay visible under the name.
const bar = document.querySelector('.top');
const button = bar.querySelector('.menu');
const setMenu = (open) => {
  bar.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
  button.textContent = open ? 'Close' : 'Menu';
};
bar.classList.add('folds');
button.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
bar.querySelector('nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => { if (!bar.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && bar.classList.contains('open')) { setMenu(false); button.focus(); }
});
