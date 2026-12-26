import { saveArticle, readShelf } from './shelf.mjs';

const shelf = document.querySelector('#shelf');
const status = document.querySelector('#status');
const field = document.querySelector('#url');
const search = document.querySelector('#search');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
const key = 'reading-shelf-v1';
let articles = [];

function render() {
  const filter = search.value.trim().toLowerCase();
  const visible = articles.filter(url => url.toLowerCase().includes(filter));
  count.textContent = visible.length === articles.length
    ? articles.length + ' saved' : visible.length + ' of ' + articles.length + ' saved';
  empty.textContent = articles.length === 0 ? 'Your saved links will appear here.' :
    visible.length === 0 ? 'No saved links match this search.' : '';
  shelf.replaceChildren(...visible.map(url => {
    const row = document.createElement('li');
    const body = document.createElement('div');
    const link = document.createElement('a');
    const parsed = new URL(url);
    const domain = document.createElement('small');
    Object.assign(link, { href: url, textContent: parsed.pathname + parsed.search + parsed.hash === '/' ? parsed.hostname : url,
      target: '_blank', rel: 'noopener noreferrer' });
    domain.textContent = parsed.hostname;
    const button = document.createElement('button');
    button.className = 'remove';
    button.textContent = 'Remove';
    button.setAttribute('aria-label', 'Remove ' + url);
    button.onclick = () => { if (update(list => list.filter(item => item !== url), 'Removed.')) search.focus(); };
    body.append(link, domain);
    row.append(body, button);
    return row;
  }));
}

function update(change, message) {
  try {
    const current = readShelf(localStorage.getItem(key));
    const next = change(current);
    localStorage.setItem(key, JSON.stringify(next));
    articles = next;
    render();
    status.textContent = next === current ? 'Already saved.' : message;
    return next !== current;
  } catch (error) {
    status.textContent = error.message;
    return false;
  }
}

document.querySelector('#entry').addEventListener('submit', event => {
  event.preventDefault();
  if (update(list => saveArticle(list, field.value), 'Saved.')) {
    field.value = '';
    search.value = '';
    render();
  }
  field.focus();
});
search.addEventListener('input', render);
try { articles = readShelf(localStorage.getItem(key)); }
catch (error) { status.textContent = error.message; }
render();

window.addEventListener('storage',event=>{
 if(event.key!==key&&event.key!==null)return;
 try{
   articles=readShelf(localStorage.getItem(key));
   render();
   status.textContent='Shelf updated in another tab.';
 }catch(error){status.textContent=error.message;}
});
