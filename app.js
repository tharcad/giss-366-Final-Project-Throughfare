const map = L.map("map", { scrollWheelZoom: true });

// OpenStreetMap tiles are used for this learning draft. Keep the visible attribution.
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
}).addTo(map);

const status = document.getElementById("load-status");

function escapeHtml(value) {
  const htmlEntities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(value ?? "").replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

function pretty(value) {
  if (!value) return "Not provided";
  return String(value).replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function popupFor(properties) {
  const typeLabel = properties.listing_type === "rent" ? "For rent" : "For sale";
  const features = Array.isArray(properties.features) ? properties.features : [];
  const financing = properties.listing_type === "rent"
    ? "Not applicable to rentals"
    : pretty(properties.financing_options);

  return `
    <article class="popup">
      <h2>${escapeHtml(properties.display_name)}</h2>
      <p><strong>${escapeHtml(typeLabel)}</strong> · ${escapeHtml(pretty(properties.availability_status))}</p>
      <p class="popup-price">${escapeHtml(properties.price_display)}</p>
      <p>${escapeHtml(pretty(properties.property_type))}</p>
      <p>${escapeHtml(properties.bedrooms)} bed · ${escapeHtml(properties.bathrooms)} bath · ${escapeHtml(properties.floor_area_sqft)} sq ft</p>
      <p><strong>Financing:</strong> ${escapeHtml(financing)}</p>
      <p><strong>Features:</strong> ${escapeHtml(features.map(pretty).join(", "))}</p>
      <p class="popup-notice">Fictional sample record. Not a real property or listing.</p>
    </article>`;
}

async function showListings() {
  try {
    const response = await fetch("/giss-366-Final-Project-Throughfare/housing_listings.geojson");
    if (!response.ok) throw new Error(`Could not load GeoJSON (${response.status}).`);
    const data = await response.json();

    const listingLayer = L.geoJSON(data, {
      pointToLayer(feature, latlng) {
        const color = feature.properties.listing_type === "rent" ? "#246a8d" : "#b34d3e";
        return L.circleMarker(latlng, {
          radius: 8,
          color: "#ffffff",
          weight: 2,
          fillColor: color,
          fillOpacity: 0.94
        });
      },
      onEachFeature(feature, layer) {
        layer.bindPopup(popupFor(feature.properties));
      }
    }).addTo(map);

    const bounds = listingLayer.getBounds();
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [28, 28] });
    status.textContent = `${data.features.length} fictional sample locations shown. Select a point for details.`;
  } catch (error) {
    status.textContent = `The listing points did not load. ${error.message} Check the file path and open the page with Live Server.`;
    console.error(error);
  }
}

showListings();
