import { siteConfig } from "@/data/site-config";
import CTAButton from "./CTAButton";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import SectionHeading from "./SectionHeading";
import { Clock, Phone, MessageCircle } from "lucide-react";

export default function LocationSection() {
  return (
    <section className="section-padding bg-bg-warm border-t border-border-light/40" id="location">
      <div className="container-custom">
        <ScrollAnimationWrapper>
          <SectionHeading
            title="Find Us in Kimihurura"
            subtitle="Located on 2 KG 680 St — the heartbeat of Kigali's culinary & social scene"
          />
        </ScrollAnimationWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <ScrollAnimationWrapper>
            <div className="rounded-2xl overflow-hidden shadow-xl border border-border-light/40 h-[350px] sm:h-[400px]">
              <iframe
                src={siteConfig.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Time Restaurant location on Google Maps"
              />
            </div>
          </ScrollAnimationWrapper>

          {/* Info Card */}
          <ScrollAnimationWrapper delay={200}>
            <div className="glass-warm rounded-2xl p-8 sm:p-10 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wider">
                    Our Location
                  </h3>
                  <p className="text-text-body text-sm mt-1">{siteConfig.address}</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <Clock className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-heading font-semibold text-white text-sm uppercase tracking-wider">
                      Hours
                    </p>
                    <p className="text-primary font-bold text-sm">
                      {siteConfig.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <Phone className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-heading font-semibold text-white text-sm uppercase tracking-wider">
                      Phone
                    </p>
                    <div className="flex flex-col text-sm">
                      <a href={`tel:${siteConfig.phone}`} className="text-text-body hover:text-primary transition-colors">
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <MessageCircle className="w-6 h-6 text-whatsapp" />
                  <div>
                    <p className="font-heading font-semibold text-white text-sm uppercase tracking-wider">
                      WhatsApp
                    </p>
                    <a
                      href={siteConfig.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-whatsapp-dark hover:text-whatsapp transition-colors text-sm font-medium"
                    >
                      Message us for booking
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <CTAButton
                  href={siteConfig.googleMapsUrl}
                  variant="directions"
                  size="md"
                  external
                  className="flex-1"
                  icon={
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  }
                >
                  Get Directions
                </CTAButton>

                <CTAButton
                  href={siteConfig.whatsappLink}
                  variant="whatsapp"
                  size="md"
                  external
                  className="flex-1"
                  icon={
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  }
                >
                  WhatsApp Us
                </CTAButton>
              </div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </div>
    </section>
  );
}

