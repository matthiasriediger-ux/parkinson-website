
document.addEventListener('DOMContentLoaded', async () => {
  const target = document.getElementById('download-list');
  try {
    const downloads = await loadJSON('data/downloads.json');
    target.innerHTML = downloads.map(file => `<a class="download-row" href="${escapeHTML(file.file)}" download>
      <span class="file-icon" aria-hidden="true">PDF</span><span class="download-info"><strong>${escapeHTML(file.title)}</strong><small>${escapeHTML(file.description)} · ${escapeHTML(file.size)}</small></span><span class="download-arrow" aria-hidden="true">↓</span>
    </a>`).join('');
  } catch(e) { target.innerHTML = '<p class="muted">Downloads konnten nicht geladen werden.</p>'; }
});
