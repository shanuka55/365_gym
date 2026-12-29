import { ExternalLink, MapPin, Phone } from "lucide-react";
import { branches } from "./contactBranchData";
import GymChatbot from "./GymChatbot";
import WhatsAppButton from "./WhatsAppButton";
import type { EnquiryBranch } from "@/lib/whatsapp";

const myMapsEmbedUrl = "https://www.google.com/maps/d/embed?mid=1HuU4rousZOfD25ygPhmetsHEoJPBdHM&ehbc=2E312F&noprof=1";

const ContactBranches = ({ branch }: { branch?: EnquiryBranch }) => (
  <section aria-labelledby="contact-branches-heading" className="bg-secondary/20 py-16 md:py-20">
    <div className="container mx-auto px-4">
      <div className="mb-8 text-center">
        <h2 id="contact-branches-heading" className="text-4xl font-bold text-foreground md:text-5xl">Our <span className="text-primary">Branches</span></h2>
        <p className="mt-4 text-muted-foreground">Find your nearest 365 Fitness branch.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {branches.map((branch) => (
          <article key={branch.placeId} className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h3 className="flex items-start gap-3 text-xl font-bold text-foreground">
              <MapPin aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-primary" /><span>{branch.name}</span>
            </h3>
            <p className="mt-3 break-words text-muted-foreground">{branch.address}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={`tel:${branch.phoneHref}`} className="inline-flex min-h-11 items-center gap-2 text-foreground hover:text-primary"><Phone aria-hidden="true" className="h-4 w-4 text-primary" />{branch.phone}</a>
              <a href={branch.directions} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">Open in Google Maps <ExternalLink aria-hidden="true" className="h-4 w-4" /></a>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-end gap-4" aria-label="Contact options">
        <GymChatbot inline />
        <WhatsAppButton branch={branch} chooseBranch inline />
      </div>
      <div className="mt-6 h-[340px] overflow-hidden rounded-2xl border border-border bg-card md:h-[480px]">
        <iframe src={myMapsEmbedUrl} title="365 Fitness branch locations" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="h-full w-full border-0" />
      </div>
    </div>
  </section>
);

export default ContactBranches;
