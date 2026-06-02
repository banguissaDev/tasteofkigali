import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import ScrollAnimationWrapper from "@/components/ScrollAnimationWrapper";
import { siteConfig } from "@/data/site-config";
import { Calendar, Clock, MapPin, Music } from "lucide-react";

export const metadata: Metadata = {
  title: "Events & Nightlife",
  description:
    "Experience the rhythm of Kigali at The Time Restaurant. Join our weekly Salsa nights, weekend live bands, Sunday football specials, and exclusive VIP DJ nights.",
  keywords: [
    "Kigali Salsa nights",
    "live music Kigali",
    "Kigali nightlife",
    "Sunday football Kigali",
    "Kimihurura events",
    "The Time Kigali events",
  ],
};

const eventsList = [
  {
    title: "Salsa Night",
    subtitle: "Hosted by Kigali Afro Latin",
    description: "Feel the heat and dance the night away to Salsa, Kizomba, and Bachata. Free entry, welcoming all skill levels from beginners to pros.",
    schedule: "Every Thursday, 7:00 PM",
    badge: "Most Popular",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
  },
  {
    title: "Live Band Performances",
    subtitle: "Soulful Melodies & Upbeat Beats",
    description: "Unwind on the outdoor terrace with beautiful acoustic arrangements and upbeat rhythms performed live by Kigali's top local bands and guest artists.",
    schedule: "Every Friday & Saturday, 8:00 PM",
    badge: "Every Weekend",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80",
  },
  {
    title: "Sunday Football & Pizza",
    subtitle: "Cheer Loud, Bite Hard",
    description: "Catch all thrilling English Premier League and Champions League matches live on our big screens. Enjoy premium pepperoni pizza paired with ice-cold beer specials.",
    schedule: "Every Sunday, Match Times",
    badge: "Match Specials",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
  },
  {
    title: "VIP & Themed Nights",
    subtitle: "DJ Sets & Gymnastic Shows",
    description: "Experience the ultimate Kigali luxury nightlife. Featuring guest DJs, acrobatic gymnastic performances, special light shows, and premium bottle services.",
    schedule: "Monthly (Check Socials)",
    badge: "Exclusive",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
  },
];

export default function EventsPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-bg-dark text-white">
      <div className="container-custom">
        
        {/* Page Header */}
        <ScrollAnimationWrapper>
          <SectionHeading
            title="The Rhythm of Kigali Lives Here"
            subtitle="The Time Restaurant is not just a place to dine; it is a cultural destination. Explore our weekly schedule of music, dance, and premium entertainment."
          />
        </ScrollAnimationWrapper>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-12">
          {eventsList.map((event, index) => (
            <ScrollAnimationWrapper key={event.title} delay={index * 100}>
              <div className="bg-surface rounded-3xl border border-border-light/40 overflow-hidden group hover:border-primary/30 transition-all duration-300 flex flex-col h-full">
                
                {/* Visual Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Floating Badge */}
                  <span className="absolute top-4 left-4 bg-primary text-white font-heading font-semibold text-xs tracking-wider uppercase px-3 py-1.5 rounded-full shadow-lg">
                    {event.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 text-left">
                  <span className="text-secondary font-heading text-xs uppercase tracking-widest font-semibold">
                    {event.subtitle}
                  </span>
                  <h3 className="font-heading text-3xl font-bold uppercase tracking-wider text-white mt-1 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-text-body text-sm leading-relaxed mb-6 flex-1">
                    {event.description}
                  </p>

                  <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs text-white/50 font-heading">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-primary" />
                      {event.schedule}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-primary" />
                      Kimihurura, Kigali
                    </span>
                  </div>
                </div>

              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>

        {/* VIP Booking CTA Section */}
        <ScrollAnimationWrapper delay={300}>
          <div className="mt-20 max-w-4xl mx-auto text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/10 border border-primary/20 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-bg-dark/40 backdrop-blur-sm -z-10" />
            <span className="text-primary text-xs uppercase tracking-widest font-heading font-semibold">Elevate Your Night</span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold uppercase tracking-wider mt-2 mb-4">Ready for an Unforgettable Night?</h2>
            <p className="text-text-body text-base max-w-xl mx-auto mb-8">
              Book a premium VIP lounge table, reserve outdoor terrace nooks for your friends, or schedule a group dinner for our events.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <CTAButton
                href="/contact#reserve"
                variant="primary"
                size="lg"
              >
                Book a VIP Table
              </CTAButton>
              <CTAButton
                href={siteConfig.whatsappLink}
                variant="outline"
                size="lg"
                external
                className="border-white text-white hover:bg-white hover:text-bg-dark"
              >
                Inquire on WhatsApp
              </CTAButton>
            </div>
          </div>
        </ScrollAnimationWrapper>

      </div>
    </div>
  );
}
