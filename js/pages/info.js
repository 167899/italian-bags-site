// Контакты и условия подставляются из общих данных магазина
import { SHOP } from '../catalog.js';
import { money } from '../view.js';
const values = { ...SHOP, delivery: money(SHOP.delivery), freeFrom: money(SHOP.freeFrom) };
document.querySelectorAll('[data-shop]').forEach((el) => { el.textContent = values[el.dataset.shop]; });
