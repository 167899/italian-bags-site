// Единственное место с данными магазина. Всё здесь — заглушки до утверждения.
// Чтобы вместо рисунка появилось фото: положить файл в /photos и указать photo: 'имя.jpg'.
export const SHOP = {
  name: 'Vetrina',
  phone: '+38 (000) 000-00-00',
  instagram: '@vetrina.bags',
};

export const TYPES = { top: 'З ручкою', tote: 'Тоути', cross: 'Крос-боді', shoulder: 'На плече' };

// tone — фон карточки в варианте 1, подобран к цвету кожи
export const PRODUCTS = [
  { id: 'giulia',  name: 'Giulia',  brand: 'Бренд 1', type: 'top',      shape: 'topHandle', leather: '#8c1430', tone: '#e58d9b', color: 'вишнева',      price: 18900, size: '26 × 19 × 11 см', photo: null },
  { id: 'verde',   name: 'Verde',   brand: 'Бренд 2', type: 'shoulder', shape: 'baguette',  leather: '#7f9a45', tone: '#c9d98f', color: 'фісташкова',   price: 14200, size: '28 × 15 × 7 см',  photo: null },
  { id: 'limone',  name: 'Limone',  brand: 'Бренд 1', type: 'cross',    shape: 'saddle',    leather: '#e9b91d', tone: '#fbe27a', color: 'лимонна',      price: 12600, oldPrice: 15800, size: '22 × 18 × 8 см', photo: null },
  { id: 'como',    name: 'Como',    brand: 'Бренд 3', type: 'tote',     shape: 'tote',      leather: '#2f62a8', tone: '#a3c6ee', color: 'озерна синя',  price: 21400, size: '36 × 30 × 14 см', photo: null },
  { id: 'arancia', name: 'Arancia', brand: 'Бренд 2', type: 'cross',    shape: 'bucket',    leather: '#dd5a1c', tone: '#ffb27d', color: 'апельсинова',  price: 13900, size: '21 × 25 × 15 см', photo: null },
  { id: 'luna',    name: 'Luna',    brand: 'Бренд 3', type: 'shoulder', shape: 'hobo',      leather: '#7a5a93', tone: '#cdb7e2', color: 'слива',        price: 16700, size: '34 × 22 × 10 см', photo: null },
  { id: 'nocciola',name: 'Nocciola',brand: 'Бренд 1', type: 'tote',     shape: 'tote',      leather: '#9b5f34', tone: '#ddb28c', color: 'горіхова',     price: 19800, size: '36 × 30 × 14 см', photo: null },
  { id: 'notte',   name: 'Notte',   brand: 'Бренд 3', type: 'top',      shape: 'topHandle', leather: '#26262e', tone: '#a9abba', color: 'чорна',        price: 17500, oldPrice: 21900, size: '26 × 19 × 11 см', photo: null },
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const money = (n) => `${n.toLocaleString('uk-UA')} ₴`;

// Условия — тоже заглушки, подтвердить у владельца магазина
export const SERVICE = [
  { title: 'Перевірка справжності', text: 'До кожної сумки додаємо документи бренду та чек бутика.' },
  { title: 'Доставка Новою поштою', text: 'Відправляємо в день замовлення. Огляд у відділенні перед оплатою.' },
  { title: '14 днів на повернення', text: 'Не підійшов колір чи розмір — повернемо гроші або обміняємо.' },
];
