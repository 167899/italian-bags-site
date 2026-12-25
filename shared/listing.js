import { PRODUCTS, TYPES, money } from './catalog.js';

export const priceView = (p) => `<span class="price">${money(p.price)}${p.oldPrice ? ` <s>${money(p.oldPrice)}</s>` : ''}</span>`;
export const favButton = (p) => `<button class="fav" data-fav="${p.id}" aria-label="В обране: ${p.name}" aria-pressed="false">♡</button>`;

// Каталог с фильтром по типу. Внешний вид карточки задаёт каждый вариант дизайна.
export function mountListing({ filters, grid, card, onRender }) {
  const options = [['all', 'Усі сумки'], ...Object.entries(TYPES)];
  filters.innerHTML = options.map(([k, v]) => `<button data-type="${k}" aria-pressed="${k === 'all'}">${v}</button>`).join('');
  const render = (type) => {
    grid.innerHTML = PRODUCTS.filter((p) => type === 'all' || p.type === type).map(card).join('');
    grid.dataset.filtered = type !== 'all';
    onRender();
  };
  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-type]');
    if (!btn) return;
    filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === btn));
    render(btn.dataset.type);
  });
  render('all');
}
