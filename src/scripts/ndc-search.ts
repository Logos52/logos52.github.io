export function bindMenu() {
  const menu = document.querySelector('.menu');
  if (!(menu instanceof HTMLDetailsElement)) return;
  document.addEventListener('click', (event) => closeMenu(menu, event));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) menu.removeAttribute('open');
  });
}

function closeMenu(menu: HTMLDetailsElement, event: Event) {
  if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.removeAttribute('open');
}

function searchRows() {
  return [...document.querySelectorAll('.works > a, .journal > a, .pages > a, .pl-list > a, a.rw, .ex-hubs > a, .archived a')];
}

function paintRow(row: Element, q: string) {
  const hit = !q || (row.textContent ?? '').toLowerCase().includes(q);
  if (hit) row.removeAttribute('data-search-hide');
  else row.setAttribute('data-search-hide', '');
}

function paintNode(node: Element, q: string) {
  const hit = !q || (node.getAttribute('data-title') ?? '').toLowerCase().includes(q);
  if (hit) node.removeAttribute('data-search-dim');
  else node.setAttribute('data-search-dim', '');
}

function runSearch(input: HTMLInputElement, rows: Element[]) {
  const q = input.value.trim().toLowerCase();
  for (const row of rows) paintRow(row, q);
  for (const node of document.querySelectorAll('svg.diagram a.node')) paintNode(node, q);
  window.dispatchEvent(new Event('resize'));
}

function slashFocus(event: KeyboardEvent, input: HTMLInputElement) {
  const tag = document.activeElement?.tagName ?? '';
  if (event.key !== '/' || document.activeElement === input) return false;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return false;
  event.preventDefault();
  input.focus();
  return true;
}

function searchEnter(input: HTMLInputElement, rows: Element[]) {
  if (document.activeElement !== input || rows.length || !input.value.trim()) return;
  location.href = `/?q=${encodeURIComponent(input.value.trim())}`;
}

function searchEscape(input: HTMLInputElement, rows: Element[]) {
  if (document.activeElement !== input) return;
  input.value = '';
  runSearch(input, rows);
  input.blur();
}

function onSearchKey(event: KeyboardEvent, input: HTMLInputElement, rows: Element[]) {
  if (slashFocus(event, input)) return;
  if (event.key === 'Enter') searchEnter(input, rows);
  if (event.key === 'Escape') searchEscape(input, rows);
}

export function bindSearch() {
  const input = document.getElementById('site-search');
  if (!(input instanceof HTMLInputElement)) return;
  const rows = searchRows();
  const run = () => runSearch(input, rows);
  input.addEventListener('input', run);
  const params = new URLSearchParams(location.search).get('q');
  if (params && rows.length) {
    input.value = params;
    run();
  }
  document.addEventListener('keydown', (event) => onSearchKey(event, input, rows));
}
