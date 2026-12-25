// Шапка, подвал, меню и поиск — общие для всех страниц
import { SHOP, TYPES, BRANDS } from './catalog.js';
import { cart, favorites } from './store.js';
import { $ } from './view.js';

const NAV = [['Жіночі', 'catalog.html?gender=women'], ['Чоловічі', 'catalog.html?gender=men'], ['Новинки', 'catalog.html?new=1'], ['Знижки', 'catalog.html?sale=1']];
const links = (items) => items.map(([t, h]) => `<a href="${h}">${t}</a>`).join('');

document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">До вмісту</a>
<p class="strip">Безкоштовна доставка від ${SHOP.freeFrom.toLocaleString('uk-UA')} ₴</p>
<header class="head"><nav class="head-nav" aria-label="Розділи">${links(NAV)}</nav><button class="menu-btn" type="button" data-open="menu">Меню</button>
<a class="logo" href="index.html">${SHOP.name}</a>
<div class="head-tools"><button class="search-btn" type="button" data-open="search" aria-label="Пошук"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13Zm4.8-1.7L20.5 20.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>Пошук</span></button><a class="fav-link" href="catalog.html?fav=1">Обране <span data-fav-count></span></a><a class="cart-link" href="cart.html"><span class="cart-text">Кошик <span data-cart-count></span></span><span class="cart-icon" aria-hidden="true"><svg viewBox="0 0 32 32" width="32" height="32"><path d="M3.5 10.5h25v17h-25zM10 10.5a6 6 0 0 1 12 0" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><span data-cart-number></span></span></a></div></header>`);

document.body.insertAdjacentHTML('beforeend', `<footer class="foot"><div><h2>Каталог</h2>${links([...NAV.slice(0, 2), ...Object.entries(TYPES).map(([k, t]) => [t, `catalog.html?type=${k}`])])}</div>
<div><h2>Покупцям</h2>${links([['Доставка й оплата', 'info.html#delivery'], ['Повернення', 'info.html#returns'], ['Перевірка справжності', 'info.html#authentic'], ['Контакти', 'info.html#contacts']])}</div>
<div><h2>Бренди</h2>${links(BRANDS.map((b) => [b, `catalog.html?brand=${b}`]))}</div>
<div><h2>Зв’язок</h2><p>${SHOP.phone}</p><p>${SHOP.email}</p><p>Instagram ${SHOP.instagram}</p></div><p class="foot-end">${SHOP.name}, 2026. Демонстраційна версія магазину.</p></footer>
<button class="to-top" type="button" aria-label="Нагору" hidden><svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><path d="M6 28 20 14l14 14" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></button>
<dialog class="panel panel-left" id="menu" aria-label="Меню"><button class="close" type="button" data-close>Закрити</button><nav class="menu-links">${links([...NAV, ['Обране', 'catalog.html?fav=1']])}</nav><nav>${links(Object.entries(TYPES).map(([k, t]) => [t, `catalog.html?type=${k}`]))}</nav></dialog>
<dialog class="panel panel-top" id="search" aria-label="Пошук"><form action="catalog.html"><label for="q">Що шукаєте?</label><div><input id="q" name="q" type="search" placeholder="Назва, бренд або колір" required autocomplete="off"><button class="btn">Знайти</button></div></form><button class="close" type="button" data-close>Закрити</button></dialog>`);

document.addEventListener('click', ({ target }) => {
  if (target.matches('dialog')) return target.close();
  const b = target.closest('[data-open],[data-close],[data-fav]');
  if (!b) return;
  if (b.dataset.open) document.getElementById(b.dataset.open).showModal();
  else if (b.dataset.fav) favorites.toggle(b.dataset.fav);
  else b.closest('dialog').close();
});

const badge = (n) => n ? `(${n})` : '';
export const paintHearts = () => document.querySelectorAll('[data-fav]').forEach((b) => b.setAttribute('aria-pressed', favorites.has(b.dataset.fav)));
favorites.onChange(() => { $('[data-fav-count]').textContent = badge(favorites.count); paintHearts(); });
cart.onChange(() => {
  $('[data-cart-count]').textContent = badge(cart.count);
  $('[data-cart-number]').textContent = Math.min(cart.count, 99);
  $('.cart-link').setAttribute('aria-label', `Кошик, товарів: ${cart.count}`);
});

// Кнопка «наверх» появляется, когда прокручен экран
const toTop = $('.to-top');
const paintToTop = () => { toTop.hidden = scrollY < innerHeight; };
addEventListener('scroll', paintToTop, { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
paintToTop();
