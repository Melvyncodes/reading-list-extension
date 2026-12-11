import {saveArticle, readShelf} from './shelf.mjs';
const shelf = document.querySelector('#shelf');
const status = document.querySelector('#status');
const field = document.querySelector('#url');
const key = 'reading-shelf-v1';
function render(articles) {
  shelf.replaceChildren();
  for (const url of articles) {
    const row = document.createElement('li');
    const link = document.createElement('a');
    Object.assign(link, {href: url, textContent: url, target: '_blank', rel: 'noopener noreferrer'});
    const button = document.createElement('button');
    button.textContent = 'Remove';
    button.setAttribute('aria-label', 'Remove ' + url);
    button.onclick = () => update(list => list.filter(item => item !== url), 'Removed.');
    row.append(link, button);
    shelf.append(row);
  }
}
function update(change, message) {
  try {
    const current = readShelf(localStorage.getItem(key));
    const next = change(current);
    localStorage.setItem(key, JSON.stringify(next));
    render(next);
    status.textContent = next === current ? 'Already saved.' : message;
  } catch (error) { status.textContent = error.message; }
}
document.querySelector('#entry').onsubmit = event => {
  event.preventDefault();
  update(list => saveArticle(list, field.value), 'Saved.');
};
try { render(readShelf(localStorage.getItem(key))); }
catch (error) { status.textContent = error.message; }