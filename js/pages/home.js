import { PRODUCTS, TYPES, BRANDS, EDITORIAL } from '../catalog.js';
import { $, card, photo } from '../view.js';
import { paintHearts } from '../layout.js';

$('.hero-photos').innerHTML = EDITORIAL.hero.map((p) => photo(p, '', 900, 960, true)).join('');
$('#new').innerHTML = PRODUCTS.filter((p) => p.isNew).slice(0, 4).map(card).join('');
$('#sale').innerHTML = PRODUCTS.filter((p) => p.oldPrice).slice(0, 4).map(card).join('');
const cover = { tote: 'riva', top: 'firenze', cross: 'box', shoulder: 'nuvola', business: 'dante' };
$('.types').innerHTML = Object.entries(TYPES).map(([k, t]) => `<a href="catalog.html?type=${k}">${photo(PRODUCTS.find((p) => p.id === cover[k]).photos[0], '', 480, 600)}<span>${t}</span></a>`).join('');
$('.split').innerHTML = [['women', 'Жіноча колекція'], ['men', 'Чоловіча колекція']].map(([g, t]) => `<a href="catalog.html?gender=${g}">${photo(EDITORIAL[g], '', 900, 900)}<span>${t}</span></a>`).join('');
$('.brands').innerHTML = BRANDS.map((b) => `<a href="catalog.html?brand=${b}">${b}</a>`).join('');
paintHearts();
