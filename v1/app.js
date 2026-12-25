import { PRODUCTS, SERVICE, SHOP, findProduct } from '../shared/catalog.js';
import { productImage } from '../shared/bag-art.js';
import { mountCart } from '../shared/cart.js';
import { mountSwitcher } from '../shared/switcher.js';
import { mountListing, priceView, favButton } from '../shared/listing.js';

const $ = (s) => document.querySelector(s);
const HERO = ['giulia', 'verde', 'limone', 'como', 'arancia', 'luna'].map(findProduct);

function showHero(p) {
  document.documentElement.style.setProperty('--tone', p.tone);
  $('.giant').textContent = p.name;
  $('.hero-bag').innerHTML = productImage(p);
  $('.hero-buy').innerHTML = `<p><b>${p.name}</b>, ${p.color}<br>${priceView(p)}</p><button class="btn" data-add="${p.id}">Додати в кошик</button>`;
  document.querySelectorAll('.swatches button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.hero === p.id));
}

$('.swatches').innerHTML = HERO.map((p) => `<button data-hero="${p.id}" style="--c:${p.leather}" aria-label="${p.name}, ${p.color}"></button>`).join('');
$('.swatches').addEventListener('click', (e) => { const id = e.target.dataset.hero; if (id) showHero(findProduct(id)); });
showHero(HERO[0]);

document.querySelectorAll('[data-bag]').forEach((el) => { el.innerHTML = productImage(findProduct(el.dataset.bag)); });
$('.service').innerHTML = SERVICE.map((s) => `<div><h3>${s.title}</h3><p>${s.text}</p></div>`).join('');
$('[data-phone]').textContent = SHOP.phone; $('[data-inst]').textContent = SHOP.instagram;

mountSwitcher('v1');
const cart = mountCart();
mountListing({
  filters: $('.filters'), grid: $('.grid'), onRender: cart.refresh,
  card: (p) => `<article class="card" style="background:${p.tone}">${favButton(p)}${productImage(p)}
    <div class="card-info"><div><h3>${p.name}</h3><p>${p.brand}, ${p.color}</p>${priceView(p)}</div><button class="add" data-add="${p.id}" aria-label="Додати ${p.name} в кошик">+</button></div></article>`,
});
