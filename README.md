# Weekflora

Plan a week and grow a garden. Each daily habit check-in adds a flower to the landscape. Visit a previous week to see what grew, or start a new one with a fresh plot.

## Try it

Download the repository as a ZIP, extract it, and open **index.html** in a modern browser. Keep the files together. No package installation or account is required.

1. Choose a day. Add a task for that date.
2. Add a habit. Habits repeat every day, with a separate checkbox for each date.
3. Check the habit and watch a flower appear. Uncheck it to undo.
4. Write a daily note or add an optional first name at the bottom.

## Where your entries go

The app stores text in the current browser's localStorage. It makes no network requests to save entries. Storage for local files varies by browser. Moving the folder, using private browsing or clearing browser data may make entries unavailable. Use **Export** to keep a plain-text JSON backup. **Restore** replaces all entries after confirmation. Avoid committing backups or personal notes to Git.

## Explore the code

Read [the guided walkthrough](LEARN.md) to trace a click from a checkbox to a flower. Run the tests with Node.js 22 or later.

```sh
node --test model.test.js
```

The week starts on Monday. Tasks belong to a date. Deleting a habit also deletes its past check-ins after confirmation. The counter keeps the full weekly total while the illustration draws up to 120 flowers.

## Next experiments

- Let people choose which weekdays a habit repeats on.
- Archive old habits while preserving their flowers.
- Offer more color palettes and a high-contrast theme.
