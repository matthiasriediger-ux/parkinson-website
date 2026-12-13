
document.addEventListener('DOMContentLoaded', async () => {
  const target = document.getElementById('article-list');
  try {
    const articles = await loadJSON('data/articles.json');
    target.innerHTML = articles.sort((a,b) => b.date.localeCompare(a.date)).map(article => `
      <article class="article-card"><div class="article-art"><img src="${escapeHTML(article.image)}" alt="" loading="lazy"></div>
      <div class="article-card-content"><div class="article-date">${formatDate(article.date)}</div><h3>${escapeHTML(article.title)}</h3>
      <p>${escapeHTML(article.description)}</p><a class="text-link" href="artikel.html?slug=${encodeURIComponent(article.slug)}">Beitrag lesen <span aria-hidden="true">→</span></a></div></article>`).join('');
  } catch(e) { target.innerHTML = '<p class="muted">Beiträge konnten nicht geladen werden.</p>'; }
});
