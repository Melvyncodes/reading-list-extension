export function normalize(value) {
  const url = new URL(value.trim());
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
    throw new Error('Use a public HTTP or HTTPS address without credentials.');
  return url.href;
}

export function saveArticle(articles, value) {
  const url = normalize(value);
  return articles.includes(url) ? articles : [...articles, url];
}

export function readShelf(raw) {
  const data = JSON.parse(raw ?? '[]');
  if (!Array.isArray(data)) throw new Error('Saved list is damaged.');
  return data.reduce(saveArticle, []);
}