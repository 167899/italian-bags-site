// Чистые функции представления: товар → строка HTML
import { TYPE_ONE } from './catalog.js';
export const $ = (s, root = document) => root.querySelector(s);
export const money = (n) => `${n.toLocaleString('uk-UA')} ₴`;
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const plural = (n, [one, few, many]) => { const d = n % 10, h = n % 100; return `${n} ${d === 1 && h !== 11 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many}`; };

export const photoUrl = (p, w, h) => p.src ?? `https://images.unsplash.com/photo-${p.id}?auto=format&q=75&fit=crop&crop=focalpoint&fp-x=${p.x}&fp-y=${p.y}&fp-z=${p.z}&w=${w}&h=${h}`;
export const photo = (p, alt, w = 600, h = 750, eager = false) =>
  `<img src="${photoUrl(p, w, h)}" srcset="${photoUrl(p, w, h)} 1x, ${photoUrl(p, w * 2, h * 2)} 2x" width="${w}" height="${h}" alt="${alt}"${eager ? '' : ' loading="lazy"'}>`;

export const priceView = (p) => p.oldPrice ? `<span class="price"><span class="sale">${money(p.price)}</span> <s>${money(p.oldPrice)}</s></span>` : `<span class="price">${money(p.price)}</span>`;
export const heart = (id, name) => `<button class="heart" type="button" data-fav="${id}" aria-pressed="false" aria-label="В обране: ${name}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.2S3.5 15.3 3.5 9.2A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.4c0 6.1-8.5 11-8.5 11Z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>`;
export const card = (p) => `<article class="card"><a href="product.html?id=${p.id}"><span class="card-photo">${photo(p.photos[0], `${p.brand} ${p.name}`)}${p.photos[1] ? photo(p.photos[1], '') : ''}</span>
  <span class="card-brand">${p.brand}</span><span class="card-name">${p.name}, ${TYPE_ONE[p.type]}</span>${priceView(p)}</a>${p.isNew ? '<span class="flag">Новинка</span>' : ''}${heart(p.id, p.name)}</article>`;
