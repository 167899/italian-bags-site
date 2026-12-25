import { cart } from '../store.js';
import { $, money, photo } from '../view.js';

const form = $('form.order');
if (!cart.count) $('.checkout').innerHTML = '<div class="empty"><p>Щоб оформити замовлення, додайте сумку в кошик.</p><a class="btn" href="catalog.html">Перейти до каталогу</a></div>';
else $('.sum').innerHTML = `<h2>Ваше замовлення</h2><ul>${cart.lines.map(({ product: p, qty }) => `<li>${photo(p.photos[0], '', 80, 100)}<span>${p.brand} ${p.name}${qty > 1 ? ` × ${qty}` : ''}</span><span>${money(p.price * qty)}</span></li>`).join('')}</ul><p><span>Доставка</span><span>${cart.delivery ? money(cart.delivery) : 'Безкоштовно'}</span></p><p class="total"><span>До сплати</span><span>${money(cart.total)}</span></p>`;

const RULES = {
  name: (v) => v.trim().length >= 2 || 'Вкажіть ім’я та прізвище',
  phone: (v) => /^(38)?0\d{9}$/.test(v.replace(/\D/g, '')) || 'Вкажіть номер у форматі 067 123 45 67',
  city: (v) => v.trim().length >= 2 || 'Вкажіть місто',
  branch: (v) => v.trim().length >= 1 || 'Вкажіть номер відділення або поштомата',
};
const check = (input) => {
  const result = RULES[input.name](input.value), error = result === true ? '' : result;
  input.setAttribute('aria-invalid', !!error);
  document.getElementById(`${input.name}-error`).textContent = error;
  return !error;
};
const inputs = Object.keys(RULES).map((n) => form.elements[n]);
inputs.forEach((i) => i.addEventListener('blur', () => { if (i.value) check(i); }));
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const bad = inputs.filter((i) => !check(i));
  if (bad.length) return bad[0].focus();
  // Демо: данные никуда не отправляются. Здесь подключится приём заказов.
  cart.clear();
  $('.checkout').innerHTML = '<div class="empty"><h2 tabindex="-1">Форма працює</h2><p>Це демонстраційна версія, тому замовлення не відправлено і дані не збережено.</p><a class="btn" href="index.html">На головну</a></div>';
  $('.checkout h2').focus();
});
