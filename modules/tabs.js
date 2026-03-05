// modules/tabs.js
// Responsabilidad: gestionar el estado activo de las pestañas.

let activeTab = 'prog';

/** Activa la pestaña indicada y muestra su sección correspondiente. */
export function switchTab(type) {
  activeTab = type;

  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === type);
  });

  document.querySelectorAll('.section').forEach(s => {
    s.classList.toggle('active', s.id === type);
  });
}

/** Devuelve la pestaña actualmente activa. */
export function getActiveTab() {
  return activeTab;
}
