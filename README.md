# Minimum reproduction of maplibre-gl-js#7339

This is a minimum reproduction of [maplibre-gl-js#7339](https://github.com/maplibre/maplibre-gl-js/issues/7339).

### Dev build

Run

```
npm run dev
```

Then open http://localhost:5173/ in the browser.

Works like expected and looks like this:

![screenshot](screenshot.png)

### Prod build

Run

```
npm run build
npm run preview
```

Then open http://localhost:4173/ in the browser.

Doesn't render red dot at null island and error-logs `{ message: "cv is not defined", stack: "" }` to the console.
