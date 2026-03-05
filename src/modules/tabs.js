// modules/tabs.js
// Responsabilidad: gestionar el estado activo de las pestañas.

const tabState = (() => {
  let active = 'prog';
  return {
    get() { return active; },
    set(val) { active = val; }
  };
})();

export function switchTab(type) {
  tabState.set(type);

  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === type);
  });

  document.querySelectorAll('.section').forEach(s => {
    s.classList.toggle('active', s.id === type);
  });
}

export function getActiveTab() {
  return document.querySelector('.tab.active')?.dataset.tab || 'prog';
}
