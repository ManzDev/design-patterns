// modules/events.js
// Responsabilidad: registrar los listeners con event delegation
// y delegar en los módulos especializados.

import { switchTab }      from './tabs.js';
import { filterByCategory } from './filter.js';
import { filterBySearch }  from './search.js';

/**
 * Registra todos los listeners de la aplicación.
 * Debe llamarse una vez, tras el render inicial.
 */
export function registerEvents() {
  document.addEventListener('click', e => {
    const tab = e.target.closest('.tab[data-tab]');
    if (tab) return switchTab(tab.dataset.tab);

    const filterBtn = e.target.closest('.filter-btn[data-section]');
    if (filterBtn) return filterByCategory(filterBtn);
  });

  document.addEventListener('input', e => {
    if (e.target.matches('input[data-section]')) {
      filterBySearch(e.target);
    }
  });
}
