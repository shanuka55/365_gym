# Contact branch map

The contact page loads Google Maps only when the branch section approaches the viewport (or a branch control is selected). Place locations are requested from Google Places by the supplied Place IDs; no viewport coordinates are used.

To enable it, set `VITE_GOOGLE_MAPS_API_KEY` in the build environment. Enable billing, Maps JavaScript API, and Places API (New) for the Google Cloud project. Restrict this browser key to the site's HTTP referrers, including the production domains and any explicitly intended preview or local development origins, and restrict its API access to those two APIs. Vite embeds this key in browser code, so never use a secret or unrestricted server key. Changing the environment variable requires a new build.

Without a working key or if loading or place lookup fails, the section displays directions links for both branches. Google Maps and Places requests may incur charges.
