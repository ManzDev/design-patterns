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

  document.querySelectorAll(`#${section}-grid .card`).forEach(card => {
    const matches = !q || card.textContent.toLowerCase().includes(q);
    card.classList.toggle('hidden', !matches);
  });
}
