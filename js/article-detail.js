
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const slug = new URLSearchParams(location.search).get('slug');
    const articles = await loadJSON('data/articles.json');
    const article = articles.find(item => item.slug === slug);
    if (!article) throw new Error('Artikel nicht gefunden');
    document.title = `${article.title} – Parkinson Selbsthilfegruppe`;
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) descriptionTag.setAttribute('content', article.description);
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = `https://www.parkinson-moosburg-freising.de/artikel.html?slug=${encodeURIComponent(article.slug)}`;
    document.getElementById('article-date').textContent = formatDate(article.date);
    document.getElementById('article-title').textContent = article.title;
    document.getElementById('article-intro').textContent = article.description;
    const body = document.getElementById('article-body');
    body.innerHTML = article.content.map(block => {
      if (block.type === 'heading') return `<h2>${escapeHTML(block.text)}</h2>`;
      if (block.type === 'list') return `<ol>${block.items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ol>`;
      if (block.type === 'listWithImage') return `<div class="article-list-with-image"><ol>${block.items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ol><img src="${escapeHTML(block.image)}" alt="${escapeHTML(block.imageAlt)}" loading="lazy"></div>`;
      if (block.type === 'linksAndVideo') return `<div class="article-links-video"><ul>${block.links.map(link => `<li><a href="${escapeHTML(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.text)}</a></li>`).join('')}</ul><div class="article-video"><iframe src="${escapeHTML(block.videoUrl)}" title="${escapeHTML(block.videoTitle)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div></div>`;
      if (block.type === 'link') return `<p><a class="button button-primary" href="${escapeHTML(block.href)}" download>${escapeHTML(block.text)} <span aria-hidden="true">→</span></a></p>`;
      return `<p>${escapeHTML(block.text)}</p>`;
    }).join('') +
      '<p class="note">Dieser Beitrag dient der allgemeinen Information und ersetzt keine individuelle medizinische Beratung.</p>';
  } catch(e) {
    document.getElementById('article-title').textContent = 'Beitrag nicht gefunden';
    document.getElementById('article-intro').textContent = 'Der gewünschte Beitrag ist möglicherweise nicht mehr verfügbar.';
  }
});
