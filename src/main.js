import ElementPlus from 'element-plus'
import 'maplibre-gl/dist/maplibre-gl.css'
import maplibre from 'maplibre-gl'

window.__elementPlus = ElementPlus

const map = new maplibre.Map({
  container: 'map',
  style: 'https://demotiles.maplibre.org/style.json',
  center: [0, 0],
  zoom: 2,
})

map.on('load', () => {
  map.addSource('null-island', {
    type: 'geojson',
    data: {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [0, 0] },
      properties: {},
    },
  })
  map.addLayer({
    id: 'null-island',
    type: 'circle',
    source: 'null-island',
    paint: {
      'circle-radius': 8,
      'circle-color': '#e74c3c',
      'circle-stroke-width': 2,
      'circle-stroke-color': '#ffffff',
    },
  })
})
