import { findProduct, money } from './catalog.js';
import { productImage } from './bag-art.js';

const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* приватный режим: живём без сохранения */ } };

// Корзина сама хранит состояние и считает сумму
class Cart {
  #items = new Map(load('vetrina-cart', []).filter(([id]) => findProduct(id)));
  #listeners = [];
  onChange(fn) { this.#listeners.push(fn); fn(this); }
  add(id) { this.#set(id, (this.#items.get(id) ?? 0) + 1); }
  remove(id) { this.#set(id, (this.#items.get(id) ?? 0) - 1); }
  #set(id, qty) {
    if (qty > 0) this.#items.set(id, qty); else this.#items.delete(id);
    save('vetrina-cart', [...this.#items]);
    this.#listeners.forEach((fn) => fn(this));
  }
  get lines() { return [...this.#items].map(([id, qty]) => ({ product: findProduct(id), qty })); }
  get count() { return this.lines.reduce((s, l) => s + l.qty, 0); }
  get total() { return this.lines.reduce((s, l) => s + l.qty * l.product.price, 0); }
}

const lineView = ({ product: p, qty }) => `<li class="cart-line"><div class="cart-pic">${productImage(p)}</div>
  <div><b>${p.name}</b><span>${p.color}</span><span>${money(p.price)}</span></div>
  <div class="cart-qty"><button data-remove="${p.id}" aria-label="Прибрати одну ${p.name}">−</button><span>${qty}</span><button data-more="${p.id}" aria-label="Додати ще одну ${p.name}">+</button></div></li>`;

const cartView = (cart) => cart.count
  ? `<ul>${cart.lines.map(lineView).join('')}</ul><div class="cart-total"><span>Разом</span><b>${money(cart.total)}</b></div>
     <button class="cart-checkout" data-checkout>Оформити замовлення</button><p class="cart-note" role="status"></p>`
  : '<p class="cart-empty">Кошик порожній. Оберіть сумку в каталозі, і вона з’явиться тут.</p>';

export function mountCart() {
  const cart = new Cart();
  const favs = new Set(load('vetrina-favs', []));
  const dialog = document.createElement('dialog');
  dialog.className = 'cart';
  dialog.setAttribute('aria-label', 'Кошик');
  dialog.innerHTML = '<div class="cart-head"><h2>Кошик</h2><button data-close aria-label="Закрити кошик">×</button></div><div class="cart-body"></div>';
  document.body.append(dialog);

  cart.onChange(() => {
    dialog.querySelector('.cart-body').innerHTML = cartView(cart);
    document.querySelectorAll('[data-count]').forEach((el) => { el.textContent = cart.count; });
  });

  const paintFavs = () => document.querySelectorAll('[data-fav]').forEach((b) => {
    b.setAttribute('aria-pressed', favs.has(b.dataset.fav));
    b.textContent = favs.has(b.dataset.fav) ? '♥' : '♡';
  });

  document.addEventListener('click', ({ target }) => {
    const btn = target.closest('button');
    if (target === dialog) return dialog.close();
    if (!btn) return;
    const { add, more, remove, fav } = btn.dataset;
    if (add) { cart.add(add); dialog.showModal(); }
    if (more) cart.add(more);
    if (remove) cart.remove(remove);
    if (fav) { favs.has(fav) ? favs.delete(fav) : favs.add(fav); save('vetrina-favs', [...favs]); paintFavs(); }
    if ('cartOpen' in btn.dataset) dialog.showModal();
    if ('close' in btn.dataset) dialog.close();
    if ('checkout' in btn.dataset) dialog.querySelector('.cart-note').textContent = 'Це макет: оформлення підключимо після вибору дизайну.';
  });
  paintFavs();
  return { refresh: paintFavs };
}
