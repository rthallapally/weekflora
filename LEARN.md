# Build Weekflora one click at a time

## 1. Start with a prediction

Open index.html. Check **Read** on Monday and Tuesday. Go back to Monday and uncheck it. Predict the flower count before each click. You should see 1, then 2, then 1. Tuesday should still be checked.

## 2. Find the page structure

In index.html, find the form with id="habit". The input collects text. The button submits the form. The empty element with id="habits" is where JavaScript places the list. The SVG group with id="plants" holds the flowers. IDs connect specific page elements to the functions that change them.

In style.css, find .columns. It uses two equal columns on wide screens. The media query near the bottom stacks them on narrow screens. Resize the browser to watch the layout switch.

## 3. Understand the data

Open app.js and find state. A task has one date and a done flag. A habit needs many dates. One habit might look like this after two clicks.

```js
{ text: 'Read', days: ['2027-01-04', '2027-01-05'] }
```

A single true/false value would lose yesterday's history. The array tells us which days are checked. In model.js, toggle adds an absent date or removes a present date. The key function creates a date string using the local calendar.

## 4. Follow one event

Find box.onchange in app.js. When the checkbox changes, the handler calls toggle for a habit. Then save converts state into JSON text and writes it to localStorage. renderCalendar gets the seven days from weekOf, counts check-ins with blooms, and calls paint to draw flowers. The total is calculated when needed, so a second saved counter cannot drift out of sync.

Reload the page. The first try block in app.js reads the saved text, checks its shape and recreates state. The last line calls render to rebuild the screen.

## 5. Make a change you can see

In app.js, find the colors inside paint. Change the first color from #ffd1dc to #f5a451. Save, refresh and check a habit. The first flower should now be orange. Restore the original color or keep your change.

## 6. Practice testing

In a terminal opened in this folder, run `node --test model.test.js`. The test file feeds known dates into the same functions the page uses. Try writing a test that calls toggle twice on the same date and checks that days is empty. Run the tests again. A failing test is useful because it gives you a small, repeatable case to investigate.

## 7. Save a checkpoint

Git records changes locally. GitHub hosts a shared copy. Use these commands from this folder after editing app.js.

```sh
git status
git diff
git add app.js
git diff --staged
git commit -m "Change the first flower to orange"
```

Read the staged changes before committing. Only include files you intend to share. When a remote and Git authentication are configured, git push sends your commits there. The workflow in .github/workflows/test.yml tells GitHub Actions how to run the tests on pushes and pull requests.
