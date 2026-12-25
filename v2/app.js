import { SERVICE, SHOP, findProduct } from '../shared/catalog.js';
import { productImage } from '../shared/bag-art.js';
import { mountCart } from '../shared/cart.js';
import { mountSwitcher } from '../shared/switcher.js';
import { mountListing, priceView, favButton } from '../shared/listing.js';

const $ = (s) => document.querySelector(s);
const ARCHES = ['como', 'verde', 'giulia', 'arancia', 'nocciola'].map(findProduct);

$('.portico').innerHTML = ARCHES.map((p) => `<button class="arch" data-add="${p.id}" aria-label="Додати ${p.name} в кошик, ${p.price} гривень">
  <span class="niche">${productImage(p)}</span><span class="tag"><b>${p.name}</b>${priceView(p)}</span></button>`).join('');
document.querySelectorAll('[data-bag]').forEach((el) => { el.innerHTML = productImage(findProduct(el.dataset.bag)); });
$('.service').innerHTML = SERVICE.map((s) => `<div><h3>${s.title}</h3><p>${s.text}</p></div>`).join('');
$('[data-phone]').textContent = SHOP.phone; $('[data-inst]').textContent = SHOP.instagram;

mountSwitcher('v2');
const cart = mountCart();
mountListing({
  filters: $('.filters'), grid: $('.grid'), onRender: cart.refresh,
  card: (p) => `<article class="card"><div class="card-pic">${productImage(p)}</div>
    <div class="card-title"><h3>${p.name}</h3>${favButton(p)}</div><p>${p.brand}, ${p.color}. <span class="size">${p.size}</span></p>${priceView(p)}
    <button class="btn" data-add="${p.id}">Додати в кошик</button></article>`,
});
