import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import ScrollAnimationWrapper from "@/components/ScrollAnimationWrapper";
import { MapPin, MessageCircle, Phone, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Taste of Kigali. We're open 24/7 on KG 221 St. Order via WhatsApp or find directions on Google Maps.",
  keywords: [
    "contact Taste of Kigali",
    "Taste of Kigali phone number",
    "Taste of Kigali location",
    "KG 221 St restaurant",
  ],
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-bg-warm">
      <div className="container-custom">
        <ScrollAnimationWrapper>
          <SectionHeading
            title="Get in Touch"
            subtitle="We're always here for you. Reach out to order or find our location."
          />
        </ScrollAnimationWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mt-12">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <ScrollAnimationWrapper delay={100}>
              <div className="bg-surface p-8 rounded-2xl shadow-sm border border-border-light">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-text-heading mb-2">
                      Visit Us
                    </h3>
                    <p className="text-text-body mb-4">{siteConfig.address}</p>
                    <CTAButton
                      href={siteConfig.googleMapsUrl}
                      variant="outline"
                      size="sm"
                      external
                    >
                      Open in Maps
                    </CTAButton>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper delay={200}>
              <div className="bg-surface p-8 rounded-2xl shadow-sm border border-border-light">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-text-heading mb-2">
                      Order on WhatsApp
                    </h3>
                    <p className="text-text-body mb-4">
                      Fastest way to get your food. We reply instantly!
                    </p>
                    <CTAButton
                      href={siteConfig.whatsappLink}
                      variant="whatsapp"
                      size="sm"
                      external
                    >
                      Chat on WhatsApp
                    </CTAButton>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper delay={300}>
              <div className="bg-surface p-8 rounded-2xl shadow-sm border border-border-light">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-text-heading mb-2">
                      Call Us
                    </h3>
                    <p className="text-text-body mb-1">
                      Prefer to speak with us?
                    </p>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="text-primary font-bold hover:text-primary-dark transition-colors"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper delay={400}>
              <div className="bg-surface p-8 rounded-2xl shadow-sm border border-border-light">
                 <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-text-heading mb-2">
                      Opening Hours
                    </h3>
                    <p className="text-primary font-bold">
                      Open 24 Hours, 7 Days a Week
                    </p>
                    <p className="text-text-body text-sm mt-1">
                      Including all public holidays
                    </p>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>
          </div>

          {/* Large Map */}
          <ScrollAnimationWrapper delay={200} className="h-full">
            <div className="h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl border border-border-light">
              <iframe
                src={siteConfig.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Taste of Kigali location on Google Maps"
              />
            </div>
          </ScrollAnimationWrapper>
        </div>
      </div>
    </div>
  );
}
