
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Menü öffnen' : 'Menü schließen');
      nav.classList.toggle('open', !open);
    });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
});

async function loadJSON(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Datei konnte nicht geladen werden: ${path}`);
  return response.json();
}
function formatDate(value, options = {day:'2-digit', month:'long', year:'numeric'}) {
  return new Intl.DateTimeFormat('de-DE', options).format(new Date(`${value}T12:00:00`));
}
function escapeHTML(value='') {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
