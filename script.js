const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#primary-nav');
const mobileNavigation = window.matchMedia('(max-width: 42.5rem)');

const setMenuOpen = (isOpen) => {
  menuButton.setAttribute('aria-expanded', String(isOpen));
};

menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !mobileNavigation.matches) return;

  setMenuOpen(false);
  const heading = document.querySelector(link.hash)?.querySelector('h2');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menuButton.getAttribute('aria-expanded') !== 'true') return;
  setMenuOpen(false);
  menuButton.focus();
});

mobileNavigation.addEventListener('change', () => setMenuOpen(false));

const filterBar = document.querySelector('.filter-bar');
const filterButtons = [...filterBar.querySelectorAll('.filter-button')];
const archiveCards = [...document.querySelectorAll('.archive-card')];
const archiveStatus = document.querySelector('#archive-status');

filterBar.hidden = false;
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });

    let visibleCount = 0;
    archiveCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
      if (!card.hidden) visibleCount += 1;
    });

    archiveStatus.textContent = `${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'} shown.`;
  });
});

document.querySelector('#current-year').textContent = new Date().getFullYear();
