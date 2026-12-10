const filter = document.querySelector('#project-filter');
const cards = [...document.querySelectorAll('#project-catalogue [data-categories]')];
const count = document.querySelector('#project-count');
const validCategories = [...filter.options].map(option => option.value);

function showCategory(category) {
  filter.value = validCategories.includes(category) ? category : 'all';
  cards.forEach(card => {
    card.hidden = filter.value !== 'all' && !card.dataset.categories.split(' ').includes(filter.value);
  });
  const total = cards.filter(card => !card.hidden).length;
  count.textContent = `${total} ${total === 1 ? 'project' : 'projects'}`;
}

document.querySelector('.catalogue-controls').hidden = false;
showCategory(new URL(location.href).searchParams.get('category'));
filter.addEventListener('change', () => {
  const url = new URL(location.href);
  if (filter.value === 'all') url.searchParams.delete('category');
  else url.searchParams.set('category', filter.value);
  history.pushState(null, '', url);
  showCategory(filter.value);
});
window.addEventListener('popstate', () => showCategory(new URL(location.href).searchParams.get('category')));
