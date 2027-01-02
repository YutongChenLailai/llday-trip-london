# World Odyssey — Apple Maps provider

The world map uses the official MapKit JS script at Apple's CDN. No raster or vector approximation of Apple's maps is bundled. Apple's SDK provides the basemap, zoom, labels, attribution, map styles and built-in controls. The original World Odyssey interface uses its own translucent dock and marker status scheme.

## Enable the map
1. Open Apple's [Create a Maps token](https://developer.apple.com/documentation/mapkitjs/creating-a-maps-token) guide.
2. In your own eligible Apple Developer account, create a **MapKit JS** token restricted to the website domain (for GitHub Pages: `yutongchenlailai.github.io`).
3. Open World Odyssey > **配置地图授权** and paste the domain-restricted token. It is saved only in the current browser's localStorage. Do not paste an Apple ID password, authentication code, Team private key, or server API credential.
4. Use **地图设置** to change or remove local authorization. Other browsers and devices require their own authorization entry.

No token is checked into this repository. Before authorization the list, place archives, plans, and links opening individual locations in official Apple Maps remain usable. The embedded map deliberately displays an authorization prompt rather than a substitute map.

## Data handling
Existing travel locations, saved dates, plans, quests, media and privacy settings retain their existing storage keys and IndexedDB schema. Candidate destinations are not automatically recorded as visits; future plans are distinct. Route segments are based on confirmed dates when available, otherwise clearly labeled as a draft order. Apple Maps links do not sync with a user's private Maps Guides, Favorites or iCloud account. Native app-only map modes are not guaranteed in the web SDK.

## Validation
JavaScript syntax and local-state integration checks were performed without a real token, including a simulated MapKit SDK boundary. Official map rendering, the exact available map modes, and interaction quality must be verified with a valid domain token in a real browser.
