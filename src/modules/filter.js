// modules/filter.js
// Responsabilidad: filtrar tarjetas por categoría.

/**
 * Activa el botón pulsado dentro de su .filter-row y muestra/oculta
 * las tarjetas de la sección según la categoría seleccionada.
 * @param {HTMLElement} btn - Botón de filtro pulsado.
 */
export function filterByCategory(btn) {
  const { section, cat } = btn.dataset;

  btn.closest('.filter-row')
    .querySelectorAll('.filter-btn')
    .forEach(b => b.classList.remove('active'));

  btn.classList.add('active');

  const doFilter = () => {
    document.querySelectorAll(`#${section}-grid card-item`).forEach(card => {
      const hidden = cat !== 'all' && card.dataset.cat !== cat;
      card.toggleAttribute('hidden', hidden);
    });
  };

  if (!document.startViewTransition) {
    doFilter();
    return;
  }

  document.startViewTransition(doFilter);
}
