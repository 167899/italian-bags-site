import { PRODUCTS, TYPES, TYPE_ONE, COLORS, GENDERS, SHOP, findProduct } from '../catalog.js';
import { cart } from '../store.js';
import { $, card, heart, photo, priceView, money } from '../view.js';
import { paintHearts } from '../layout.js';

const p = findProduct(new URLSearchParams(location.search).get('id'));
if (!p) {
  $('main').innerHTML = '<div class="empty wrap"><h1>Такої сумки немає</h1><p>Можливо, посилання застаріло.</p><a class="btn" href="catalog.html">Перейти до каталогу</a></div>';
} else {
  document.title = `${p.brand} ${p.name} — Vetrina`;
  const alike = PRODUCTS.filter((x) => x.id !== p.id && x.gender === p.gender).sort((a, b) => (b.type === p.type) - (a.type === p.type) || (b.color === p.color) - (a.color === p.color)).slice(0, 4);
  $('main').innerHTML = `<nav class="crumbs wrap" aria-label="Шлях"><a href="index.html">Головна</a><a href="catalog.html?gender=${p.gender}">${GENDERS[p.gender]}</a><a href="catalog.html?gender=${p.gender}&type=${p.type}">${TYPES[p.type]}</a></nav>
  <div class="product wrap"><div class="gallery" data-n="${p.photos.length}">${p.photos.map((x, i) => photo(x, i ? `${p.name}, інший ракурс` : `${p.brand} ${p.name}`, 900, 1125, !i)).join('')}</div>
  <div class="buy"><a class="buy-brand" href="catalog.html?brand=${p.brand}">${p.brand}</a><h1>${p.name}</h1>${priceView(p)}
    <dl><div><dt>Колір</dt><dd>${COLORS[p.color][0]}</dd></div><div><dt>Розмір</dt><dd>${p.size}</dd></div><div><dt>Тип</dt><dd>${TYPE_ONE[p.type]}</dd></div></dl>
    <div class="buy-row"><button class="btn" type="button" id="add">Додати в кошик</button>${heart(p.id, p.name)}</div><p class="added" role="status"></p>
    <details open><summary>Опис</summary><p>${p.text}</p></details>
    <details><summary>Доставка й оплата</summary><p>Новою поштою по Україні, ${money(SHOP.delivery)}. Від ${money(SHOP.freeFrom)} безкоштовно. Оплата карткою або при отриманні.</p></details>
    <details><summary>Повернення та справжність</summary><p>14 днів на повернення без слідів носіння. До сумки додаємо документи бренду.</p></details></div></div>
  <section class="wrap block"><h2>Схожі моделі</h2><div class="row">${alike.map(card).join('')}</div></section>`;
  $('#add').addEventListener('click', () => { cart.add(p.id); $('.added').innerHTML = 'Додано. <a href="cart.html">Перейти в кошик</a>'; });
  paintHearts();
}
