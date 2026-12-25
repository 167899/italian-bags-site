import { TYPE_ONE, COLORS } from '../catalog.js';
import { cart } from '../store.js';
import { $, money, photo } from '../view.js';

const line = ({ product: p, qty }) => `<li><a href="product.html?id=${p.id}">${photo(p.photos[0], `${p.brand} ${p.name}`, 200, 250)}</a><div><a class="line-name" href="product.html?id=${p.id}">${p.brand} ${p.name}</a><p>${TYPE_ONE[p.type]}, колір: ${COLORS[p.color][0].toLowerCase()}</p>
  <div class="qty"><button type="button" data-id="${p.id}" data-qty="${qty - 1}" aria-label="Менше">−</button><span>${qty}</span><button type="button" data-id="${p.id}" data-qty="${qty + 1}" aria-label="Більше">+</button><button class="text" type="button" data-id="${p.id}" data-qty="0">Видалити</button></div></div><b>${money(p.price * qty)}</b></li>`;
cart.onChange(() => {
  $('.cart').innerHTML = cart.count ? `<ul class="lines">${cart.lines.map(line).join('')}</ul><aside class="sum"><h2>Разом</h2><p><span>Товари</span><span>${money(cart.subtotal)}</span></p><p><span>Доставка</span><span>${cart.delivery ? money(cart.delivery) : 'Безкоштовно'}</span></p><p class="total"><span>До сплати</span><span>${money(cart.total)}</span></p><a class="btn" href="checkout.html">Оформити замовлення</a></aside>`
    : '<div class="empty"><p>У кошику ще немає сумок.</p><a class="btn" href="catalog.html">Перейти до каталогу</a></div>';
});
$('.cart').addEventListener('click', (e) => { const b = e.target.closest('[data-qty]'); if (b) cart.setQty(b.dataset.id, Number(b.dataset.qty)); });
