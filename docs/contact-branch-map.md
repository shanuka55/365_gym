# Contact branch map

The branch cards work without a map, API key, or Google Cloud billing. No published Google My Maps embed URL has been provided, so the map area currently shows a directions message.

To create the map:

1. On a computer, sign in to [Google My Maps](https://www.google.com/maps/d/) and create a new map.
2. Search for the Deira and Muhaisnah businesses, verify the results against the addresses and phone numbers shown on the contact page, and choose **Add to map** for each. The matching Google Place IDs are `ChIJb8SNTQBdXz4RNWgM-e5qKq4` (Deira, +971 54 712 0925) and `ChIJgYROUmJfXz4RhJIGyrlM5Fw` (Muhaisnah, +971 54 712 0927). Name the markers clearly and include branch details and directions if desired. Do not add approximate pins.
3. Adjust the map view to show both markers. Make the map public, and use the map's menu to select **Embed on my site**. Google's [sharing and embedding instructions](https://support.google.com/mymaps/answer/3109452?hl=en) explain the public sharing requirement.
4. Send the iframe HTML or its `src` URL to the developer. Set `myMapsEmbedUrl` in `src/components/ContactBranches.tsx` to that exact published iframe `src`, then rebuild and check the embedded map at mobile and desktop widths. Confirm both markers are visible in the initial view and that each opens the intended details.

The iframe uses browser-native lazy loading and retains Google attribution. Its own controls operate inside the iframe; the branch cards do not control the map. The separate Google Maps links remain available if the embedded map cannot load. Cross-origin iframe errors are not reliably detectable by the site.
