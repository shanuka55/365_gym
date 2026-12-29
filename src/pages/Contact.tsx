import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactBranches from "@/components/ContactBranches";
import WhatsAppButton from "@/components/WhatsAppButton";
import contactHero2 from "@/assets/contact-img-01.webp";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { enquiryBranches, generalEnquiryUrl, type EnquiryBranch } from "@/lib/whatsapp";

const deiraGoogleProfileUrl = "https://share.google/8ArVq05n3QaSpmVIc";
const muhaisnahGoogleProfileUrl = "https://share.google/p80UREIg1DLHQRqO7";

const Contact = () => {
  const [branch, setBranch] = useState<EnquiryBranch | "">("");
  const [handoffUrl, setHandoffUrl] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!branch || !formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      toast({
        title: "Missing Information",
        description: "Please select a branch and fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    const waMessage = `Contact Form Submission
Branch: ${enquiryBranches[branch].label}
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Message: ${formData.message}`;

    const waUrl = generalEnquiryUrl(branch, waMessage);
    setHandoffUrl(waUrl);
    try {
      // A null result with noopener does not indicate whether the tab opened.
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      // The visible link below remains available even if automatic opening fails.
    }

    toast({
      title: "Enquiry Ready",
      description: "Continue in WhatsApp and send your message to complete your enquiry.",
    });

  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
          <img
            src={contactHero2}
            alt="Contact 365 Fitness"
            className="absolute inset-0 w-full h-full object-cover"
            fetchPriority="high"
            decoding="async"
            width="1600"
            height="900"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
          <div className="relative z-10 container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 animate-fade-in">
              Get In <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              We're here to help you start your fitness journey
            </p>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="mb-8 max-w-md">
              <Label htmlFor="enquiry-branch">Branch for general enquiries *</Label>
              <select id="enquiry-branch" value={branch} onChange={(event) => { setBranch(event.target.value as EnquiryBranch | ""); setHandoffUrl(null); }} className="mt-2 w-full rounded border border-border bg-background p-3">
                <option value="">Select a branch</option>
                {Object.entries(enquiryBranches).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}
              </select>
            </div>
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-4xl font-bold text-foreground mb-6">
                    Contact <span className="text-primary">Information</span>
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    Have questions? Reach out to us through any of these channels.
                  </p>
                </div>

                <div className="space-y-6">
                  <a
                    href={deiraGoogleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open 365 Fitness Deira location on Google"
                    className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary transition-all hover:shadow-glow group/location"
                  >
                    <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Main Branch - Deira</h3>
                      <p className="text-muted-foreground group-hover/location:text-primary transition-colors">
                        MZ 08, Dubai Municipality Building, Near Muraqqabat Police Station,
                        Salah Al Din Road, Al Muraqqabat, Dubai
                      </p>
                    </div>
                  </a>

                  <a
                    href={muhaisnahGoogleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open 365 Fitness Muhaisnah location on Google"
                    className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary transition-all hover:shadow-glow group/location"
                  >
                    <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Muhaisnah Branch</h3>
                      <p className="text-muted-foreground group-hover/location:text-primary transition-colors">
                        Shop Number 32, Madinat Badr, Muhaisnah First, Dubai
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary transition-all hover:shadow-glow">
                    <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Main Branch - Deira</h3>
                      <a href="tel:+971547120925" className="text-muted-foreground hover:text-primary transition-colors">
                        +971 54 712 0925
                      </a>
                    </div>
                    <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Muhaisnah Branch</h3>
                      <a href="tel:+971547120927" className="text-muted-foreground hover:text-primary transition-colors">
                        +971 54 712 0927
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary transition-all hover:shadow-glow">
                    <Mail className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Email</h3>
                      <a href="mailto:info@365fitness.ae" className="text-muted-foreground hover:text-primary transition-colors">
                        info@365fitness.ae
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary transition-all hover:shadow-glow">
                    <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Opening Hours</h3>
                      <p className="text-muted-foreground">24/7 Access - Open Every Day</p>
                    </div>
                  </div>

                  <Button
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={!branch}
                    onClick={() => branch && window.open(generalEnquiryUrl(branch), "_blank")}
                  >
                    <MessageCircle className="mr-2" />
                    General enquiries on WhatsApp
                  </Button>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card border border-border rounded-lg p-8 shadow-glow-lg">
                <h3 className="text-3xl font-bold text-foreground mb-6">
                  Send Us a <span className="text-primary">Message</span>
                </h3>
                <form onSubmit={handleSubmit} onChange={() => setHandoffUrl(null)} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+971 50 123 4567"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How can we help you?"
                      rows={5}
                      required
                    />
                  </div>

                  <Button type="submit" variant="hero" size="lg" className="w-full">
                    Continue enquiry in WhatsApp
                  </Button>
                  {handoffUrl && (
                    <div role="status" className="rounded border border-border p-4">
                      <p>Continue in WhatsApp and send your message to complete your enquiry.</p>
                      <a href={handoffUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-primary underline">Open enquiry in WhatsApp manually</a>
                    </div>
                  )}
                  <Button type="button" variant="outline" onClick={() => { setFormData({ name: "", email: "", phone: "", message: "" }); setHandoffUrl(null); }}>Clear entered details</Button>
                </form>
              </div>
            </div>
          </div>
        </section>
        <ContactBranches />
      </main>
      <Footer />
      <WhatsAppButton branch={branch || undefined} chooseBranch />
    </div>
  );
};

export default Contact;
