document.addEventListener('DOMContentLoaded', async () => {
  const target = document.getElementById('event-list');
  const recentTarget = document.getElementById('recent-event-list');
  try {
    const events = await loadJSON('data/events.json');
    const today = new Date().toISOString().slice(0, 10);
    const upcoming = events.filter(event => event.date >= today).sort((a, b) => a.date.localeCompare(b.date));
    const recent = events.filter(event => event.date < today).sort((a, b) => b.date.localeCompare(a.date));
    const renderEvents = list => list.map(event => {
      const date = new Date(`${event.date}T12:00:00`);
      const weekday = ['SO', 'MO', 'DI', 'MI', 'DO', 'FR', 'SA'][date.getDay()];
      return `<article class="event-row"><div class="date-tile"><span class="date-weekday">${weekday}</span><strong>${date.getDate()}</strong><span>${new Intl.DateTimeFormat('de-DE', { month: 'short' }).format(date)}</span><small>${date.getFullYear()}</small></div><div class="event-info"><h3>${escapeHTML(event.title)}</h3><p>${escapeHTML(event.description)}</p></div><div class="event-meta">${escapeHTML(event.time)} Uhr<br>${escapeHTML(event.location)}</div></article>`;
    }).join('');

    target.innerHTML = upcoming.length
      ? renderEvents(upcoming)
      : '<p class="muted">Aktuell sind keine kommenden Termine eingetragen. Schauen Sie gerne später wieder vorbei.</p>';
    recentTarget.innerHTML = recent.length
      ? renderEvents(recent)
      : '<p class="muted">Es sind noch keine vergangenen Veranstaltungen eingetragen.</p>';
  } catch (error) {
    target.innerHTML = '<p class="muted">Termine konnten nicht geladen werden.</p>';
    recentTarget.innerHTML = '<p class="muted">Veranstaltungen konnten nicht geladen werden.</p>';
  }
});
