Reading Shelf
=============
A reader can collect article addresses during a browsing session, reopen them in a new tab and remove finished articles. The same page runs as a Chromium extension popup or a standalone website.

Read index.html, shelf.mjs and app.mjs first. HTML supplies the labeled URL field, form and list. CSS in style.css controls their appearance. JavaScript handles clicks and list changes. The manifest.json file describes the extension to Chromium and points its toolbar action to index.html. It asks for no access to the active tab. You paste the address yourself.

Follow one save
1. Paste https://example.org into the Article URL field and press Save article. The browser checks the field and sends a submit event to the handler in app.mjs.
2. update reads the old list from localStorage, a browser key-value store. readShelf in shelf.mjs converts stored JSON text into an array. A missing key gives an empty list.
3. saveArticle calls normalize. The URL parser turns the address into https://example.org/. The function accepts HTTP and HTTPS addresses without embedded credentials. It checks the array for that exact normalized address before appending it.
4. update converts the array to JSON text under reading-shelf-v1. render builds one link and a Remove button for each address. Opening the link leaves the shelf available. Remove filters the address out and saves the shorter array.
5. Reopen the popup or refresh the same web address. The page reads the stored list again. The extension and the website have separate storage. The website shares its browser storage origin with other pages on the same host. Avoid saving sensitive URLs. Clearing site or extension data can erase the list.

Rebuild and check
1. Make an empty folder with index.html and style.css. Add a labeled URL field, submit button and empty list. Open the page and check the field accepts typing.
2. Write normalize, saveArticle and readShelf in shelf.mjs. Add shelf.test.mjs. Run node --test shelf.test.mjs and expect four passing tests covering empty storage, duplicates, round trips and rejected input.
3. Connect app.mjs to the form with a module script. Implement update and render. Run python -m http.server 8000 --bind 127.0.0.1 in the project folder and open http://127.0.0.1:8000/. Save a URL, refresh, then remove it. Expect one persistent link and then an empty list.
4. Add manifest.json with manifest_version 3 and action.default_popup set to index.html. In Chrome's extensions page enable developer mode, choose Load unpacked and select this folder. Open the toolbar popup and repeat the save. Keep .nojekyll beside index.html for Pages.

Troubleshooting and practice
If clicking Save seems ineffective, include https:// and check the status text. For a blank standalone page, open the HTTP address instead of double-clicking the HTML file. If articles disappear, check the browser profile, port and whether you used the popup or website. There is no account or cloud sync.
Try saving https://EXAMPLE.org and then https://example.org/. Expect one row and the message Already saved. As a small change, revise the removal message in app.mjs and remove a saved address to see it.

How I might explain it
"I can trace a pasted address from the form through a URL check into the browser's saved list. The extension reuses the same interface as the website."


## Design reference

[linkding](https://github.com/sissbruecker/linkding) informed the searchable bookmark list and item-level controls. The shelf uses a compact, locally stored list with domain labels for the extension popup.
