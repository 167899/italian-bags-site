// Панель выбора дизайна для показа. После утверждения варианта удалить файл и его вызовы в v*/app.js.
const VARIANTS = [['v1', 'Цвет'], ['v2', 'Портик'], ['v3', 'Витрина']];

export function mountSwitcher(current) {
  const nav = document.createElement('nav');
  nav.className = 'switcher';
  nav.lang = 'ru';
  nav.setAttribute('aria-label', 'Вариант дизайна');
  nav.innerHTML = VARIANTS.map(([dir, title], i) =>
    `<a href="../${dir}/"${dir === current ? ' aria-current="page"' : ''}>${i + 1}. ${title}</a>`).join('');
  document.body.append(nav);
}
