// Данные магазина. Бренды, цены, размеры и условия — заглушки до согласования.
export const SHOP = { name: 'Vetrina', phone: '+38 (000) 000-00-00', email: 'hello@example.com', instagram: '@vetrina', freeFrom: 10000, delivery: 120 };

export const TYPES = { tote: 'Тоути', top: 'Сумки з ручкою', cross: 'Крос-боді', shoulder: 'Сумки на плече', business: 'Ділові сумки' };
// Подпись под одним товаром
export const TYPE_ONE = { tote: 'тоута', top: 'сумка з ручкою', cross: 'крос-боді', shoulder: 'сумка на плече', business: 'ділова сумка' };
export const COLORS = { black: ['Чорний', '#111'], brown: ['Коричневий', '#4b2e20'], cognac: ['Коньячний', '#a85a28'], beige: ['Бежевий', '#cfc3ae'], grey: ['Сірий', '#9a9c9f'], green: ['Темно-зелений', '#1f3a3a'] };
export const GENDERS = { women: 'Жіночі', men: 'Чоловічі' };

// Фото: id на Unsplash, x/y — точка фокуса (0…1), z — приближение. Свой файл: { src: 'photos/имя.jpg' }.
const ph = (id, x = .5, y = .5, z = 1) => ({ id, x, y, z });

export const PRODUCTS = [
  { id: 'lucia', name: 'Lucia', brand: 'Montelli', gender: 'women', type: 'cross', color: 'black', price: 18900, isNew: true, size: '22 × 18 × 7 см', photos: [ph('1765114459508-2666016760af', .38, .74, 1.35), ph('1765114459508-2666016760af')], text: 'Напівкругла сумка з клапаном і поворотним замком. Ремінь регулюється, тож її можна носити через плече або коротко.' },
  { id: 'ombra', name: 'Ombra', brand: 'Arno', gender: 'women', type: 'top', color: 'black', price: 24600, isNew: true, size: '27 × 20 × 13 см', photos: [ph('1664187284276-2f3254cdc7dc', .6, .28, 1.45), ph('1664187284276-2f3254cdc7dc')], text: 'Сумка-купол із двома ручками та знімним ременем. Тримає форму й застібається на блискавку по всій довжині.' },
  { id: 'greta', name: 'Greta', brand: 'Sestiere', gender: 'women', type: 'top', color: 'beige', price: 21400, isNew: true, size: '25 × 19 × 10 см', photos: [ph('1606522754091-a3bbf9ad4cb3'), ph('1606522754091-a3bbf9ad4cb3', .63, .5, 1.8)], text: 'Жорстка сумка з верхньою ручкою та круглим замком. Гладка шкіра теплого сірувато-бежевого відтінку.' },
  { id: 'nerina', name: 'Nerina', brand: 'Montelli', gender: 'women', type: 'shoulder', color: 'black', price: 16800, isNew: true, size: '24 × 26 × 14 см', photos: [ph('1702325107940-88f9cd4468c2', .5, .55, 1.1), ph('1702325107940-88f9cd4468c2', .5, .3, 1.5)], text: 'М’яка сумка-відро з короткою ручкою та широким контрастним ременем.' },
  { id: 'firenze', name: 'Firenze', brand: 'Arno', gender: 'women', type: 'top', color: 'cognac', price: 26900, size: '34 × 25 × 14 см', photos: [ph('1691480150204-66dd1eb77391'), ph('1691480150204-66dd1eb77391', .35, .42, 1.9)], text: 'Містка сумка з двома ручками, клапаном і довгим ременем. Полірована коньячна шкіра.' },
  { id: 'nuvola', name: 'Nuvola', brand: 'Sestiere', gender: 'women', type: 'shoulder', color: 'black', price: 15200, oldPrice: 19000, size: '30 × 18 × 12 см', photos: [ph('1758542988969-39a10168b2ce', .5, .55, 1.15), ph('1758542988969-39a10168b2ce', .5, .5, 1.9)], text: 'М’яка об’ємна сумка з драпірованим верхом. Легка й зручна під рукою.' },
  { id: 'riva', name: 'Riva', brand: 'Corvara', gender: 'women', type: 'tote', color: 'black', price: 17300, size: '38 × 24 × 15 см', photos: [ph('1628149453636-23e882b3c1fc', .5, .6, 1.1), ph('1628149453636-23e882b3c1fc', .42, .66, 1.8)], text: 'Тоута з довгими ручками та вертикальними швами. Вміщує документи й планшет.' },
  { id: 'carla', name: 'Carla', brand: 'Arno', gender: 'women', type: 'top', color: 'black', price: 28700, size: '25 × 18 × 9 см', photos: [ph('1537440437066-c585a62baf1f', .56, .4, 2), ph('1537440437066-c585a62baf1f')], text: 'Класична сумка з клапаном, ручкою та металевим замком. Для офісу й вечора.' },
  { id: 'sabbia', name: 'Sabbia', brand: 'Montelli', gender: 'women', type: 'top', color: 'beige', price: 19600, size: '28 × 21 × 12 см', photos: [ph('1665832102316-9fd8e8f77c88', .47, .66, 1.45), ph('1665832102613-5b94286ec041', .7, .78, 1.3)], text: 'Лаконічна сумка пісочного кольору. Носиться в руці або на довгому ремені.' },
  { id: 'bianca', name: 'Bianca', brand: 'Corvara', gender: 'women', type: 'shoulder', color: 'beige', price: 14900, size: '33 × 28 × 10 см', photos: [ph('1665832101704-e79aa7af6ba0', .5, .55, 2), ph('1665832101704-e79aa7af6ba0')], text: 'М’яка сумка-хобо молочного кольору з широкою ручкою на плече.' },
  { id: 'milano', name: 'Milano', brand: 'Sestiere', gender: 'women', type: 'tote', color: 'beige', price: 22800, size: '37 × 27 × 15 см', photos: [ph('1665832102993-96040b1ecd65', .48, .72, 1.45), ph('1665832102993-96040b1ecd65', .52, .6, 1)], text: 'Велика світла тоута з контрастним низом. Комфортна на плечі навіть із ноутбуком.' },
  { id: 'elsa', name: 'Elsa', brand: 'Montelli', gender: 'women', type: 'shoulder', color: 'grey', price: 17900, oldPrice: 22400, size: '29 × 19 × 9 см', photos: [ph('1665832101859-5baac6b938ab', .56, .66, 1.45), ph('1665832101859-5baac6b938ab', .56, .55)], text: 'Стьобана сумка з клапаном. Світло-сіра шкіра, довжина ременя регулюється.' },
  { id: 'verona', name: 'Verona', brand: 'Corvara', gender: 'women', type: 'shoulder', color: 'green', price: 16400, size: '36 × 34 × 12 см', photos: [ph('1665832102484-9163e4d51ca9', .46, .68, 1.35), ph('1665832102484-9163e4d51ca9', .46, .55)], text: 'Велика м’яка сумка на плече глибокого зеленого відтінку.' },
  { id: 'torre', name: 'Torre', brand: 'Arno', gender: 'women', type: 'tote', color: 'cognac', price: 18200, size: '35 × 36 × 11 см', photos: [ph('1624687943971-e86af76d57de', .5, .58, 1.05), ph('1624687943971-e86af76d57de', .5, .4, 1.9)], text: 'Проста тоута з товстої шкіри, яка з часом темнішає та набуває характеру.' },
  { id: 'moka', name: 'Moka', brand: 'Sestiere', gender: 'women', type: 'tote', color: 'brown', price: 23500, size: '42 × 30 × 18 см', photos: [ph('1654707636750-ab67a11b21b7', .45, .4, 1.1), ph('1654707636750-ab67a11b21b7', .4, .35, 1.9)], text: 'Широка тоута кольору темного шоколаду. Відкритий верх, тонкі ручки.' },
  { id: 'cilindro', name: 'Cilindro', brand: 'Corvara', gender: 'women', type: 'cross', color: 'cognac', price: 11800, oldPrice: 14700, size: '23 × 11 × 11 см', photos: [ph('1718622795525-2295971921ba', .45, .45, 1.15), ph('1718622795525-2295971921ba', .5, .45, 1.9)], text: 'Компактна циліндрична сумка на тонкому ремені.' },
  { id: 'box', name: 'Box', brand: 'Montelli', gender: 'women', type: 'cross', color: 'black', price: 12400, size: '21 × 14 × 7 см', photos: [ph('1620786514669-06e2340fce71'), ph('1620786514684-ff35b5aae55e', .5, .55, 1.4)], text: 'Прямокутна крос-боді на блискавці із зовнішньою кишенею та широким ременем.' },
  { id: 'marco', name: 'Marco', brand: 'Arno', gender: 'men', type: 'cross', color: 'black', price: 13600, isNew: true, size: '23 × 13 × 7 см', photos: [ph('1709899629440-64da054379d4', .5, .6), ph('1709898838174-83c3e155654c'), ph('1709899734859-93d1f3fae7ff')], text: 'Компактна чоловіча сумка для телефону, документів і ключів. Два відділення на блискавці.' },
  { id: 'dante', name: 'Dante', brand: 'Montelli', gender: 'men', type: 'business', color: 'brown', price: 29800, size: '39 × 29 × 11 см', photos: [ph('1603219527847-24c87f552a77', .45, .6, 1.15), ph('1603219527847-24c87f552a77', .35, .6, 2.1)], text: 'Портфель із двома пряжками та верхньою ручкою. Щільна шкіра з контрастною строчкою.' },
  { id: 'viaggio', name: 'Viaggio', brand: 'Corvara', gender: 'men', type: 'business', color: 'black', price: 31500, size: '45 × 30 × 20 см', photos: [ph('1665832102183-b232574131ff', .5, .66, 1.7), ph('1665832102183-b232574131ff')], text: 'Містка сумка для роботи та коротких поїздок. Дві ручки й застібка-блискавка.' },
  { id: 'tasca', name: 'Tasca', brand: 'Sestiere', gender: 'men', type: 'cross', color: 'cognac', price: 12900, oldPrice: 16200, size: '26 × 19 × 6 см', photos: [ph('1657603738389-951c374b740c', .5, .52), ph('1657603719375-8ffdacaac790')], text: 'Сумка з двома зовнішніми кишенями та регульованим ременем.' },
];

export const EDITORIAL = {
  hero: [ph('1765114459508-2666016760af', .5, .5), ph('1664187284276-2f3254cdc7dc', .5, .35)],
  women: ph('1665832102993-96040b1ecd65', .5, .6), men: ph('1665832102183-b232574131ff', .5, .45, 1.15),
};
export const BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))].sort();
export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
