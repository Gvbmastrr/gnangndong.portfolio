const faders = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });
faders.forEach(fade => observer.observe(fade));


// Filtrage du catalogue : les deux catégories se combinent.
const filters = document.querySelector('#project-filters');
if (filters) {
  const cards = [...document.querySelectorAll('.project-card')];
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const selected = { engine: 'all', language: 'all' };
  function updateProjects() {
    let count = 0;
    cards.forEach(card => {
      const matches = Object.entries(selected).every(([key, value]) =>
        value === 'all' || (card.dataset[key] || '').split(/\s+/).includes(value));
      card.hidden = !matches;
      if (matches) count++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed',
      String(selected[button.dataset.filter] === button.dataset.value)));
    document.querySelector('#project-count').textContent = `${count} projet${count === 1 ? '' : 's'}`;
    document.querySelector('#no-projects').hidden = count !== 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    selected[button.dataset.filter] = button.dataset.value;
    updateProjects();
  }));
  document.querySelector('#reset-filters').addEventListener('click', () => {
    selected.engine = selected.language = 'all';
    updateProjects();
  });
  updateProjects();
  filters.hidden = false;
}
