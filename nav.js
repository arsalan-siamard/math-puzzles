const pages = [
  ['برج هانوی', 'index.html'],
  ['پازل ۱۵', 'fifteen.html'],
  ['خاموشی چراغ‌ها', 'lights.html'],
  ['پارچ‌های آب', 'jugs.html'],
  ['هشت وزیر', 'queens.html']
];

const menu = document.querySelector('[data-menu]');
const currentPage = location.pathname.split('/').pop() || 'index.html';

for (const [label, path] of pages) {
  const link = document.createElement('a');
  link.href = path;
  link.textContent = label;
  if (path === currentPage) link.setAttribute('aria-current', 'page');
  menu.append(link);
}
