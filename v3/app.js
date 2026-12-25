import { PRODUCTS, SERVICE, SHOP, findProduct } from '../shared/catalog.js';
import { productImage } from '../shared/bag-art.js';
import { mountCart } from '../shared/cart.js';
import { mountSwitcher } from '../shared/switcher.js';
import { mountListing, priceView, favButton } from '../shared/listing.js';

const $ = (s) => document.querySelector(s);
const giulia = findProduct('giulia');
const SPOTS = [
  { x: 50, y: 21, name: 'Ручка', text: 'Ручка тримає форму дуги, її зручно носити на згині ліктя.' },
  { x: 50, y: 67, name: 'Замок', text: 'Замок із латунним блиском закривається одним рухом.' },
  { x: 24, y: 85, name: 'Шкіра', text: `Гладка вишнева шкіра з контрастною строчкою. Розмір ${giulia.size}.` },
];
const PICKS = [
  { title: 'До 15 тисяч гривень', match: (p) => p.price <= 15000 },
  { title: 'Для ноутбука', match: (p) => p.type === 'tote' },
  { title: 'Зі знижкою', match: (p) => p.oldPrice },
];

document.querySelectorAll('[data-bag]').forEach((el) => { el.innerHTML = productImage(findProduct(el.dataset.bag)); });
$('.hero-buy').innerHTML = `<button class="btn" data-add="giulia">Додати Giulia в кошик</button>${priceView(giulia)}`;

$('.spots').innerHTML = SPOTS.map((s, i) => `<button style="left:${s.x}%;top:${s.y}%" data-spot="${i}" aria-label="${s.name}" aria-pressed="false"></button>`).join('');
$('.spots').addEventListener('click', (e) => {
  const spot = SPOTS[e.target.dataset.spot];
  if (!spot) return;
  $('.spot-note').textContent = spot.text;
  document.querySelectorAll('[data-spot]').forEach((b) => b.setAttribute('aria-pressed', b === e.target));
});
$('.hero').addEventListener('pointermove', (e) => { // луч идёт за курсором
  if (e.pointerType === 'mouse') $('.stage').style.setProperty('--beam', `${(e.clientX / innerWidth - .5) * 16}deg`);
});

$('.picks').innerHTML = PICKS.map(({ title, match }) => `<div class="pick"><h3>${title}</h3><ul>${PRODUCTS.filter(match).slice(0, 3).map((p) =>
  `<li><span class="pick-pic">${productImage(p)}</span><span>${p.name}<br>${priceView(p)}</span><button data-add="${p.id}" aria-label="Додати ${p.name} в кошик">+</button></li>`).join('')}</ul></div>`).join('');
$('.service').innerHTML = SERVICE.map((s) => `<div><h3>${s.title}</h3><p>${s.text}</p></div>`).join('');
$('[data-phone]').textContent = SHOP.phone; $('[data-inst]').textContent = SHOP.instagram;

mountSwitcher('v3');
const cart = mountCart();
mountListing({
  filters: $('.filters'), grid: $('.grid'), onRender: cart.refresh,
  card: (p) => `<article class="card"><div class="card-pic">${productImage(p)}</div><div class="card-text"><div class="card-title"><h3>${p.name}</h3>${favButton(p)}</div>
    <p>${p.brand}, ${p.color}</p>${priceView(p)}<button class="link" data-add="${p.id}">Додати в кошик</button></div></article>`,
});
