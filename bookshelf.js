const shelf = document.querySelector('main');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let opening = false;

async function turnCover(book, closing) {
  const cover = book.querySelector('.cover');
  if (reducedMotion.matches || !cover.animate) return;
  const frames = [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-149deg)' }];
  book.classList.add('turning');
  const motion = cover.animate(closing ? frames.reverse() : frames, {
    duration: 790, easing: 'cubic-bezier(.43,.02,.22,1)', fill: 'both'
  });
  try { await motion.finished; } catch { return; }
  if (closing) {
    motion.cancel();
    book.classList.remove('turning');
  }
}

shelf.addEventListener('click', async event => {
  const book = event.target.closest('.volume');
  if (!book || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (opening) return;
  opening = true;
  history.replaceState({ opened: book.id }, '');
  await turnCover(book, false);
  location.assign(book.href);
});

window.addEventListener('pageshow', () => {
  opening = false;
  for (const book of shelf.querySelectorAll('.turning')) {
    book.querySelector('.cover').getAnimations().forEach(motion => motion.cancel());
    book.classList.remove('turning');
  }
  const url = new URL(location.href);
  const id = url.searchParams.get('close') || history.state?.opened;
  const book = document.getElementById(id);
  if (!book || !book.matches('.volume')) return;
  url.searchParams.delete('close');
  history.replaceState(null, '', url);
  book.focus({ preventScroll: true });
  book.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  turnCover(book, true);
});
