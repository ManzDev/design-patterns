// modules/render.js
// Responsabilidad: construir y volcar HTML al DOM a partir de los datos.

/** Genera el HTML de una tarjeta individual usando el webcomponent. */
export function buildCard(item, type, index) {
  const delay = ((index % 12) + 1) * 0.05;
  return /* html */`
    <card-item
      id="${item.id}"
      name="${item.name}"
      category="${item.cat}"
      problem="${item.problem}"
      description="${item.desc}"
      type="${type}"
      data-cat="${item.cat}"
      style="animation-delay:${delay}s;"
    ></card-item>`;
}

/** Genera el HTML completo de una sección (cabecera + grid de tarjetas). */
export function buildSection(type, section) {
  const filterBtns = section.filters.map((f, i) => /* html */`
    <button class="filter-btn${i === 0 ? ' active' : ''}"
            data-section="${type}" data-cat="${f.value}">
      ${f.label}
    </button>`).join('');

  const cards = section.items.map((item, i) => buildCard(item, type, i)).join('');

  return /* html */`
    <section class="section" id="${type}">
      <div class="section-header">
        <div class="section-title">
          <span class="${type}-label">${section.label}</span>
          ${section.title}
        </div>
        <div>
          <div class="search-wrap">
            <span class="search-icon">⌕</span>
            <input type="text" placeholder="Buscar patrón..." data-section="${type}">
          </div>
          <div class="filter-row">${filterBtns}</div>
        </div>
      </div>
      <div class="patterns-grid" id="${type}-grid">${cards}</div>
    </section>`;
}

/** Renderiza el header-meta con los contadores de cada sección. */
export function renderHeader(sections) {
  const container = document.getElementById('header-meta');
  container.setHTMLUnsafe(Object.entries(sections)
    .map(([type, s]) => /* html */`
      <div class="meta-pill">
        <span class="dot" style="background:var(--${type})"></span>
        <span>${s.items.length} ${s.title}</span>
      </div>`).join(''));

  const progCount = document.getElementById('prog-count');
  const uiCount = document.getElementById('ui-count');
  if (progCount) progCount.textContent = sections.prog.items.length;
  if (uiCount) uiCount.textContent = sections.ui.items.length;
}

/** Renderiza las pestañas de navegación. */
export function renderTabs(sections) {
  const labels = { prog: 'Programación', ui: 'UI / Web Design' };
  const container = document.getElementById('tabs');
  container.setHTMLUnsafe(Object.entries(sections)
    .map(([type, s]) => /* html */`
      <button class="tab ${type}" data-tab="${type}">
        ${labels[type]}
        <span class="count">${s.items.length}</span>
      </button>`).join(''));
}

/** Renderiza todas las secciones en el <main>. */
export function renderSections(sections) {
  const container = document.getElementById('main');
  container.setHTMLUnsafe(Object.entries(sections)
    .map(([type, section]) => buildSection(type, section))
    .join(''));
}
