// Opens a poster in a dialog. Without this script the links open the large image.
const viewer = document.querySelector('.viewer');
document.querySelector('.reel').addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const big = viewer.querySelector('img');
  big.src = link.href;
  big.alt = link.querySelector('img').alt;
  viewer.showModal();
});
viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
