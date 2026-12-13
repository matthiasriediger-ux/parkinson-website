
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const [articles, events] = await Promise.all([loadJSON('data/articles.json'), loadJSON('data/events.json')]);
    const articleTarget = document.getElementById('home-articles');
    articleTarget.innerHTML = articles.slice(0,3).map(article => `
      <article class="article-card">
        <div class="article-art"><img src="${escapeHTML(article.image)}" alt="" loading="lazy"></div>
        <div class="article-card-content"><div class="article-date">${formatDate(article.date)}</div>
          <h3>${escapeHTML(article.title)}</h3><p>${escapeHTML(article.description)}</p>
          <a class="text-link" href="artikel.html?slug=${encodeURIComponent(article.slug)}">Beitrag lesen <span aria-hidden="true">→</span></a>
        </div>
      </article>`).join('');
    renderEvents(document.getElementById('home-events'), events);
  } catch (error) {
    document.getElementById('home-articles').innerHTML = '<p class="muted">Aktuelle Beiträge sind gerade nicht verfügbar.</p>';
    document.getElementById('home-events').innerHTML = '<p class="muted">Termine sind gerade nicht verfügbar.</p>';
    console.error(error);
  }
});
function renderEvents(target, events) {
  const upcoming = events.filter(event => event.date >= new Date().toISOString().slice(0,10)).sort((a,b) => a.date.localeCompare(b.date));
  target.innerHTML = upcoming.length ? upcoming.map(event => {
    const d = new Date(`${event.date}T12:00:00`);
    const weekday = ['SO', 'MO', 'DI', 'MI', 'DO', 'FR', 'SA'][d.getDay()];
    return `<article class="event-row"><div class="date-tile"><span class="date-weekday">${weekday}</span><strong>${d.getDate()}</strong><span>${new Intl.DateTimeFormat('de-DE',{month:'short'}).format(d)}</span><small>${d.getFullYear()}</small></div><div class="event-info"><h3>${escapeHTML(event.title)}</h3><p>${escapeHTML(event.description)}</p></div><div class="event-meta">${escapeHTML(event.time)} Uhr<br>${escapeHTML(event.location)}</div></article>`;
  }).join('') : '<p class="muted">Aktuell sind keine kommenden Termine eingetragen.</p>';
}
