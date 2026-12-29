import { ExternalLink, MapPin, Phone } from "lucide-react";
import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

const BranchMap = lazy(() => import("./ContactBranchMap"));

import { branches } from "./contactBranchData";

const MapPlaceholder = ({ failed = false }: { failed?: boolean }) => (
  <div role="status" className="flex h-[340px] items-center justify-center rounded-2xl border border-border bg-card p-6 text-center text-muted-foreground md:h-[480px]">
    {failed ? "The map is unavailable. Use the Google Maps links above for directions to either branch." : "Loading branch map…"}
  </div>
);

class MapErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <MapPlaceholder failed /> : this.props.children; }
}

const ContactBranches = () => {
  const mapSection = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  const [selection, setSelection] = useState<{ index: number | null; sequence: number }>({ index: null, sequence: 0 });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = mapSection.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) { setNearby(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNearby(true); observer.disconnect(); }
    }, { rootMargin: "300px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const select = (index: number | null) => {
    setNearby(true);
    setSelection((previous) => ({ index, sequence: previous.sequence + 1 }));
  };

  return (
    <section aria-labelledby="contact-branches-heading" className="bg-secondary/20 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 id="contact-branches-heading" className="text-4xl font-bold text-foreground md:text-5xl">Our <span className="text-primary">Branches</span></h2>
          <p className="mt-4 text-muted-foreground">Find your nearest 365 Fitness branch.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {branches.map((branch, index) => (
            <article key={branch.placeId} className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6">
              <h3><button type="button" onClick={() => select(index)} aria-controls="contact-branches-map" aria-pressed={selection.index === index} className="flex min-h-11 items-center gap-3 text-start text-xl font-bold text-foreground hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" /><span>{index + 1}. {branch.name}</span>
              </button></h3>
              <p className="mt-3 break-words text-muted-foreground">{branch.address}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={`tel:${branch.phoneHref}`} className="inline-flex min-h-11 items-center gap-2 text-foreground hover:text-primary"><Phone aria-hidden="true" className="h-4 w-4 text-primary" />{branch.phone}</a>
                <a href={branch.directions} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">Open in Google Maps <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
              </div>
            </article>
          ))}
        </div>
        <div className="my-4 flex justify-end"><button type="button" onClick={() => select(null)} aria-controls="contact-branches-map" className="min-h-11 rounded-lg border border-primary px-4 font-semibold text-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">View All Branches</button></div>
        <div ref={mapSection} id="contact-branches-map">
          {failed ? <MapPlaceholder failed /> : nearby ? <MapErrorBoundary><Suspense fallback={<MapPlaceholder />}><BranchMap selection={selection} onFailure={() => setFailed(true)} /></Suspense></MapErrorBoundary> : <MapPlaceholder />}
        </div>
      </div>
    </section>
  );
};

export default ContactBranches;
