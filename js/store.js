import { SHOP, findProduct } from './catalog.js';
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* приватный режим */ } };

class Cart {
  #items = new Map(load('shop-cart', []).filter(([id]) => findProduct(id)));
  #subs = [];
  onChange(fn) { this.#subs.push(fn); fn(); }
  add(id) { this.setQty(id, (this.#items.get(id) ?? 0) + 1); }
  setQty(id, qty) { if (qty > 0) this.#items.set(id, qty); else this.#items.delete(id); this.#commit(); }
  clear() { this.#items.clear(); this.#commit(); }
  #commit() { save('shop-cart', [...this.#items]); this.#subs.forEach((f) => f()); }
  get lines() { return [...this.#items].map(([id, qty]) => ({ product: findProduct(id), qty })); }
  get count() { return this.lines.reduce((s, l) => s + l.qty, 0); }
  get subtotal() { return this.lines.reduce((s, l) => s + l.qty * l.product.price, 0); }
  get delivery() { return !this.count || this.subtotal >= SHOP.freeFrom ? 0 : SHOP.delivery; }
  get total() { return this.subtotal + this.delivery; }
}
class Favorites {
  #ids = new Set(load('shop-favs', []).filter(findProduct));
  #subs = [];
  onChange(fn) { this.#subs.push(fn); fn(); }
  has(id) { return this.#ids.has(id); }
  toggle(id) { this.#ids.has(id) ? this.#ids.delete(id) : this.#ids.add(id); save('shop-favs', [...this.#ids]); this.#subs.forEach((f) => f()); }
  get count() { return this.#ids.size; }
}
export const cart = new Cart();
export const favorites = new Favorites();
