import { useEffect, useRef } from "react";
import { branches } from "./contactBranchData";

type Selection = { index: number | null; sequence: number };
type MapState = { map: google.maps.Map; markers: google.maps.Marker[]; bounds: google.maps.LatLngBounds; info: google.maps.InfoWindow };

declare global {
  interface Window { gm_authFailure?: () => void; }
}

let mapsPromise: Promise<void> | undefined;
function loadMaps(key: string): Promise<void> {
  if (mapsPromise) return mapsPromise;
  mapsPromise = new Promise((resolve, reject) => {
    if (window.google?.maps?.importLibrary) { resolve(); return; }
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => reject(new Error("Google Maps timed out")), 15000);
    window.gm_authFailure = () => { window.clearTimeout(timeout); reject(new Error("Google Maps authentication failed")); };
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&loading=async&callback=__branchMapsReady`;
    script.async = true;
    script.onerror = () => { window.clearTimeout(timeout); reject(new Error("Google Maps failed to load")); };
    (window as Window & { __branchMapsReady?: () => void }).__branchMapsReady = () => { window.clearTimeout(timeout); resolve(); };
    document.head.appendChild(script);
  });
  return mapsPromise;
}

function showSelection(state: MapState, index: number | null) {
  if (index === null) {
    state.info.close();
    state.map.fitBounds(state.bounds, 60);
    return;
  }
  const marker = state.markers[index];
  const branch = branches[index];
  const position = marker.getPosition();
  if (!position) return;
  state.map.panTo(position);
  state.map.setZoom(16);
  const content = document.createElement("div");
  content.style.color = "#111";
  const title = document.createElement("strong");
  title.textContent = branch.name;
  const address = document.createElement("p");
  address.textContent = branch.address;
  const link = document.createElement("a");
  link.href = branch.directions;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open in Google Maps";
  content.append(title, address, link);
  state.info.setContent(content);
  state.info.open({ map: state.map, anchor: marker });
}

export default function ContactBranchMap({ selection, onFailure }: { selection: Selection; onFailure: () => void }) {
  const container = useRef<HTMLDivElement>(null);
  const mapState = useRef<MapState>();
  const selectionRef = useRef(selection);
  const failureRef = useRef(onFailure);
  selectionRef.current = selection;
  failureRef.current = onFailure;

  useEffect(() => {
    let cancelled = false;
    const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
    if (!key) { failureRef.current(); return; }
    const initialize = async () => {
      try {
        await loadMaps(key);
        window.gm_authFailure = () => { if (!cancelled) failureRef.current(); };
        const [{ Map, InfoWindow }, { Place }, { Marker }, { LatLngBounds }] = await Promise.all([
          google.maps.importLibrary("maps") as Promise<google.maps.MapsLibrary>,
          google.maps.importLibrary("places") as Promise<google.maps.PlacesLibrary>,
          google.maps.importLibrary("marker") as Promise<google.maps.MarkerLibrary>,
          google.maps.importLibrary("core") as Promise<google.maps.CoreLibrary>,
        ]);
        const places = await Promise.all(branches.map(async (branch) => {
          const place = new Place({ id: branch.placeId });
          await place.fetchFields({ fields: ["location"] });
          if (!place.location) throw new Error("Place location unavailable");
          return place.location;
        }));
        if (cancelled || !container.current) return;
        const map = new Map(container.current, { center: places[0], zoom: 12, mapTypeControl: false, streetViewControl: false, fullscreenControl: true, gestureHandling: "cooperative" });
        const bounds = new LatLngBounds();
        const info = new InfoWindow();
        const markers = places.map((position, index) => {
          bounds.extend(position);
          return new Marker({ map, position, title: branches[index].name, label: { text: String(index + 1), color: "#111", fontWeight: "bold" }, icon: { path: google.maps.SymbolPath.CIRCLE, scale: 15, fillColor: "#facc15", fillOpacity: 1, strokeColor: "#111", strokeWeight: 2 } });
        });
        const state = { map, markers, bounds, info };
        mapState.current = state;
        markers.forEach((marker, index) => marker.addListener("click", () => showSelection(state, index)));
        showSelection(state, selectionRef.current.index);
      } catch {
        if (!cancelled) failureRef.current();
      }
    };
    void initialize();
    return () => { cancelled = true; mapState.current?.info.close(); mapState.current?.markers.forEach((marker) => marker.setMap(null)); mapState.current = undefined; };
  }, []);

  useEffect(() => { if (mapState.current) showSelection(mapState.current, selection.index); }, [selection]);
  return <div ref={container} role="region" aria-label="Interactive map showing 365 Fitness branches" className="h-[340px] w-full overflow-hidden rounded-2xl border border-border bg-card md:h-[480px]" />;
}
