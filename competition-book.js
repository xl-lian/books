const bookContents = document.querySelector('.toc details');
const compactBook = window.matchMedia('(max-width: 980px)');

function setContentsLayout() {
  bookContents.open = !compactBook.matches;
}

setContentsLayout();
compactBook.addEventListener('change', setContentsLayout);
