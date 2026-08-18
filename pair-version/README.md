# Pair Version

This folder contains the Task Manager app built to match the provided spec.

Files:
- `index.html` — the app entry
- `styles.css` — minimal styling
- `app.js` — app logic (in-memory tasks; no persistence)

Run locally:

1. Open `index.html` in a browser, or
2. Serve the folder and open http://localhost:8000

```
python3 -m http.server 8000
```

The app implements: add task (button or Enter), toggle complete, filters (All/Active/Completed), and a live task count.
