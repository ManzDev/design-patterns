// modules/search.js
// Responsabilidad: filtrar tarjetas por texto libre.

/**
 * Muestra u oculta las tarjetas de una sección según si su contenido
 * textual incluye la cadena introducida en el input.
 * @param {HTMLInputElement} input - Campo de búsqueda.
 */
export function filterBySearch(input) {
  const q = input.value.toLowerCase().trim();
  const section = input.dataset.section;

  const doFilter = () => {
    document.querySelectorAll(`#${section}-grid card-item`).forEach(card => {
      const text = card.shadowRoot.textContent.toLowerCase();
      const matches = !q || text.includes(q);
      card.toggleAttribute('hidden', !matches);
    });
  };

  if (!document.startViewTransition) {
    doFilter();
    return;
  }

  document.startViewTransition(doFilter);
}
