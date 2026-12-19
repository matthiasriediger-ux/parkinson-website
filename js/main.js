
document.addEventListener('DOMContentLoaded', async () => {
  await loadSharedLayout();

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

async function loadSharedLayout() {
  const [headerResponse, footerResponse] = await Promise.all([
    fetch('partials/header.html'),
    fetch('partials/footer.html')
  ]);
  if (!headerResponse.ok || !footerResponse.ok) {
    throw new Error('Gemeinsamer Seitenkopf oder Seitenfuß konnte nicht geladen werden.');
  }

  const [header, footer] = await Promise.all([
    headerResponse.text(),
    footerResponse.text()
  ]);
  document.querySelector('[data-site-header]').innerHTML = header;
  document.querySelector('[data-site-footer]').innerHTML = footer;

  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.primary-nav a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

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
