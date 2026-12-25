import { PRODUCTS, TYPES, COLORS, GENDERS, BRANDS } from '../catalog.js';
import { favorites } from '../store.js';
import { $, card, esc, plural } from '../view.js';
import { paintHearts } from '../layout.js';

// Состояние фильтров целиком живёт в адресе: ссылку можно отправить, «Назад» работает
const params = new URLSearchParams(location.search);
const PRICES = { '0-15000': 'До 15 000 ₴', '15000-20000': '15 000 – 20 000 ₴', '20000-99999999': 'Від 20 000 ₴' };
const inPrice = (p, range) => { const [a, b] = range.split('-').map(Number); return p.price >= a && p.price < b; };
const GROUPS = [
  { key: 'gender', title: 'Для кого', options: GENDERS, match: (p, v) => p.gender === v },
  { key: 'type', title: 'Тип', options: TYPES, match: (p, v) => p.type === v },
  { key: 'brand', title: 'Бренд', options: Object.fromEntries(BRANDS.map((b) => [b, b])), match: (p, v) => p.brand === v },
  { key: 'color', title: 'Колір', options: Object.fromEntries(Object.entries(COLORS).map(([k, [t]]) => [k, t])), match: (p, v) => p.color === v },
  { key: 'price', title: 'Ціна', options: PRICES, match: inPrice },
];
const SORTS = { new: (a, b) => !!b.isNew - !!a.isNew, cheap: (a, b) => a.price - b.price, expensive: (a, b) => b.price - a.price };

const haystack = (p) => [p.name, p.brand, TYPES[p.type], COLORS[p.color][0], GENDERS[p.gender]].join(' ').toLowerCase();
const inBase = (p) => (!params.get('sale') || p.oldPrice) && (!params.get('new') || p.isNew) && (!params.get('fav') || favorites.has(p.id))
  && (params.get('q') ?? '').toLowerCase().split(/\s+/).every((w) => haystack(p).includes(w));
const passes = (p, except) => inBase(p) && GROUPS.every((g) => { const v = params.getAll(g.key); return g.key === except || !v.length || v.some((x) => g.match(p, x)); });

function title() {
  if (params.get('q')) return `Пошук: ${esc(params.get('q'))}`;
  if (params.get('fav')) return 'Обране';
  if (params.get('sale')) return 'Знижки';
  if (params.get('new')) return 'Новинки';
  const chosen = GROUPS.slice(0, 3).flatMap((g) => params.getAll(g.key).map((v) => g.options[v]).filter(Boolean));
  return chosen.length === 1 ? (params.get('gender') ? `${chosen[0]} сумки` : chosen[0]) : 'Усі сумки';
}

function render() {
  const list = PRODUCTS.filter((p) => passes(p)).sort(SORTS[params.get('sort')] ?? SORTS.new);
  $('h1').innerHTML = title();
  document.title = `${$('h1').textContent} — Vetrina`;
  const active = GROUPS.flatMap((g) => params.getAll(g.key).filter((v) => g.options[v]).map((v) => ({ g, v })));
  $('.count').textContent = plural(list.length, ['модель', 'моделі', 'моделей']);
  $('.filter-form').innerHTML = GROUPS.map((g) => `<fieldset><legend>${g.title}</legend>${Object.entries(g.options).map(([v, t]) => {
    const n = PRODUCTS.filter((p) => passes(p, g.key) && g.match(p, v)).length, on = params.getAll(g.key).includes(v);
    return `<label${!n && !on ? ' class="off"' : ''}><input type="checkbox" name="${g.key}" value="${v}"${on ? ' checked' : ''}${!n && !on ? ' disabled' : ''}>${g.key === 'color' ? `<i style="background:${COLORS[v][1]}"></i>` : ''}<span>${t}</span><small>${n}</small></label>`;
  }).join('')}</fieldset>`).join('');
  $('.chips').innerHTML = active.map(({ g, v }) => `<button type="button" data-key="${g.key}" data-value="${v}" aria-label="Прибрати фільтр ${g.options[v]}">${g.options[v]} ×</button>`).join('') + (active.length ? '<button type="button" data-reset>Скинути все</button>' : '');
  $('.filter-toggle').textContent = active.length ? `Фільтри (${active.length})` : 'Фільтри';
  $('.show').textContent = `Показати ${plural(list.length, ['модель', 'моделі', 'моделей'])}`;
  $('.grid').innerHTML = list.map(card).join('') || `<div class="empty"><p>${params.get('fav') ? 'Тут поки порожньо. Натисніть на серце біля сумки, щоб зберегти її.' : 'За такими умовами сумок немає. Приберіть частину фільтрів або змініть запит.'}</p><a class="btn" href="catalog.html">Дивитися всі сумки</a></div>`;
  paintHearts();
}
function update(change) { change(); history.replaceState(null, '', `?${params}`); render(); }

$('#sort').value = SORTS[params.get('sort')] ? params.get('sort') : 'new';
$('#sort').addEventListener('change', (e) => update(() => params.set('sort', e.target.value)));
$('.filter-form').addEventListener('change', ({ target: { name, value, checked } }) => {
  update(() => { const rest = params.getAll(name).filter((v) => v !== value); params.delete(name); [...rest, ...(checked ? [value] : [])].forEach((v) => params.append(name, v)); });
  $(`.filter-form input[name="${name}"][value="${value}"]`)?.focus({ preventScroll: true });
});
$('.chips').addEventListener('click', ({ target: { dataset: d } }) => {
  if ('reset' in d) update(() => GROUPS.forEach((g) => params.delete(g.key)));
  else if (d.key) update(() => { const rest = params.getAll(d.key).filter((v) => v !== d.value); params.delete(d.key); rest.forEach((v) => params.append(d.key, v)); });
});
// На телефоне фильтры открываются поверх каталога
const box = $('.filters');
$('.filter-toggle').addEventListener('click', () => { box.classList.add('open'); document.body.classList.add('lock'); $('.filters .close').focus(); });
const closeFilters = () => { box.classList.remove('open'); document.body.classList.remove('lock'); $('.filter-toggle').focus(); };
document.querySelectorAll('.filters .close,.show').forEach((b) => b.addEventListener('click', closeFilters));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('open')) closeFilters(); });
render();
if (params.get('fav')) favorites.onChange(render);
