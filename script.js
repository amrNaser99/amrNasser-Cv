const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#primary-nav');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const appCards = [...document.querySelectorAll('.app-card')];
const visibleCount = document.querySelector('#visible-count');
const activeCategory = document.querySelector('#active-category');
const yearElement = document.querySelector('#current-year');

const categoryNames = {
  all: 'All categories',
  commerce: 'Commerce & POS',
  field: 'Field Operations',
  enterprise: 'Enterprise Systems',
  academic: 'Academic & Learning',
};

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  });
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter || 'all';
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    let count = 0;
    appCards.forEach((card) => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !visible);
      if (visible) count += 1;
    });

    if (visibleCount) visibleCount.textContent = String(count);
    if (activeCategory) activeCategory.textContent = categoryNames[filter] || categoryNames.all;
  });
});

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px' })
  : null;

document.querySelectorAll('.reveal').forEach((element) => {
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add('is-visible');
});

const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  document.documentElement.style.setProperty('--scroll', `${Math.min(progress, 100)}%`);
};

window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

if (yearElement) yearElement.textContent = String(new Date().getFullYear());
