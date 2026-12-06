# Bisbee housing map starter

This is a beginner project for displaying the synthetic housing points in VS Code using a local Live Server preview. The mapping library is Leaflet as one replaceable option. The starter loads GeoJSON, draws one point per feature, colors rental and sale points differently, fits the view to all points, and opens a popup when a point is clicked.

## Files

```text
index.html
styles.css
app.js
data/housing_listings.geojson
```

## Open it in VS Code

1. Extract this ZIP into your local project repository. Keep `index.html`, `styles.css`, `app.js`, and the `data` folder together at the project root.
2. In VS Code, choose **File → Open Folder…** and open the folder that contains `index.html`.
3. If you do not already have a local preview extension, open **Extensions**, search for a Live Server extension, and install one.
4. In the Explorer, right-click `index.html` and choose **Open with Live Server**, or use the **Go Live** button if your extension provides it.
5. A browser tab should open. The page fetches `data/housing_listings.geojson`, draws the points, and zooms to their combined extent. Click any point to open its popup.
6. Edit the GeoJSON or the code, save the file, and the preview should refresh.

Do not double-click `index.html` to open it as a `file://` page. The browser may block the GeoJSON fetch; use Live Server so the files are served over a local web address. The map tiles and Leaflet files load from the internet, so the browser needs an internet connection.

## If the points do not appear

- Confirm the exact path is `data/housing_listings.geojson` (lowercase spelling).
- Confirm `app.js` is beside `index.html` and `styles.css`.
- Refresh the browser tab after saving.
- Open the browser developer tools and check **Console** or **Network** for a missing-file or internet error.

## Data notice

All 24 records, prices, statuses, features, financing options, and coordinates are fictional or approximate demonstration data. They are not real listings, addresses, or verified parcel locations. The points are meant to show the general Bisbee area only and have not been checked against the exact city-limit polygon. Keep the warning visible while using this sample.

## Credits and next steps

The basemap attribution is included in the lower-right corner of the map. The starter uses the public OpenStreetMap tile service for a classroom preview; retain attribution and review its tile usage policy before any wider deployment. This first view is only a map and popup prototype. Add verified data sources, a GIS analysis step, and any project-specific interactions as the assignment requires.

Leaflet quick start: https://leafletjs.com/examples-v1/quick-start/
OpenStreetMap attribution and tile policy: https://www.openstreetmap.org/copyright and https://operations.osmfoundation.org/policies/tiles/
