const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

function setMenuOpen(isOpen) {
  navigation.classList.toggle('open', isOpen);
  menu.setAttribute('aria-expanded', String(isOpen));
}

menu.addEventListener('click', () => {
  setMenuOpen(menu.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menu.focus();
  }
});

const reviewGrid = document.querySelector('#review-cards');

if (reviewGrid) {
  const cards = Array.from(reviewGrid.children);
  const dots = Array.from(document.querySelectorAll('[data-review-index]'));
  const arrows = document.querySelectorAll('[data-review-step]');
  const status = document.querySelector('.review-status');
  let current = 0;

  function showReview(index) {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, position) => {
      card.toggleAttribute('data-current', position === current);
      card.style.order = (position - current + cards.length) % cards.length;
      dots[position].setAttribute('aria-current', String(position === current));
    });
    status.textContent = 'Showing testimonial ' + (current + 1) + ' of ' + cards.length;
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => showReview(index)));
  arrows.forEach((arrow) => {
    arrow.addEventListener('click', () => showReview(current + Number(arrow.dataset.reviewStep)));
    arrow.hidden = false;
  });
  document.querySelector('.review-dots').hidden = false;
  reviewGrid.classList.add('is-carousel');
  showReview(0);
}
