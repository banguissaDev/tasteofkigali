import Image from "next/image";
import CTAButton from "./CTAButton";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import { Calendar, Music, Tv, Users } from "lucide-react";

const events = [
  {
    icon: <Music className="w-5 h-5" />,
    day: "Thursday",
    title: "Salsa Night",
    description: "Join us every Thursday for the hottest Salsa night in Kigali. Live music, expert dancers, and premium cocktails on the terrace.",
    badge: "Weekly",
  },
  {
    icon: <Users className="w-5 h-5" />,
    day: "Friday & Saturday",
    title: "Live Band Nights",
    description: "Experience live performances from Kigali's top bands every weekend. Perfect for dinner dates and group celebrations.",
    badge: "Weekend",
  },
  {
    icon: <Tv className="w-5 h-5" />,
    day: "Sunday",
    title: "Football Sunday",
    description: "Watch the biggest matches on our premium screens with our special Sunday Football Combo — pizza + cold beer deal.",
    badge: "Every Sunday",
  },
];

export default function EventsSection() {
  return (
    <section className="section-padding bg-bg-warm" id="events">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

          {/* Left: Event image + Private Dining card */}
          <div className="w-full lg:w-5/12">
            <ScrollAnimationWrapper animation="fade-right">
              <div className="relative">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl">
                  <video
                    src="/Saturday Therapy 🔥🔥💃🕺.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="object-cover w-full h-full absolute inset-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 z-10">
                    <p className="font-heading text-xs uppercase tracking-[0.2em] text-white/70 mb-1">Available for</p>
                    <p className="font-heading text-2xl text-white font-semibold">Private Events</p>
                  </div>
                </div>

                {/* Private Dining card overlay */}
                <div className="mt-4 p-6 rounded-2xl bg-surface border border-border-light shadow-md">
                  <h3 className="font-heading font-semibold text-text-heading text-lg mb-2">
                    Host your special moments with us.
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed mb-4">
                    From intimate birthday dinners to corporate receptions, our team crafts bespoke experiences tailored to your vision.
                  </p>
                  <ul className="space-y-2 mb-5">
                    {["Private room available", "Custom menu curation", "Dedicated event host", "Flexible seating arrangements"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-text-body">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <CTAButton href="/contact" variant="primary" size="sm">
                    Enquire Now →
                  </CTAButton>
                </div>
              </div>
            </ScrollAnimationWrapper>
          </div>

          {/* Right: Weekly events list */}
          <div className="w-full lg:w-7/12">
            <ScrollAnimationWrapper animation="fade-up" delay={100}>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-primary/60" />
                <span className="font-heading text-xs uppercase tracking-[0.25em] text-primary">
                  Events & Vibes
                </span>
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animation="fade-up" delay={200}>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] text-text-heading leading-tight mb-10">
                Always something{" "}
                <span className="italic text-primary font-normal">happening.</span>
              </h2>
            </ScrollAnimationWrapper>

            <div className="space-y-4">
              {events.map((event, index) => (
                <ScrollAnimationWrapper key={event.title} animation="fade-left" delay={300 + index * 120}>
                  <div className="group flex gap-5 p-6 rounded-2xl bg-surface border border-border-light hover:border-primary/30 hover:shadow-md transition-all duration-400 cursor-default">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      {event.icon}
                    </div>
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-heading text-[10px] uppercase tracking-[0.2em] text-primary/70 font-semibold">{event.day}</span>
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-semibold uppercase tracking-wider">{event.badge}</span>
                      </div>
                      <h3 className="font-heading font-semibold text-text-heading text-lg mb-1 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-text-light text-sm leading-relaxed">{event.description}</p>
                    </div>
                    {/* Arrow */}
                    <div className="flex-shrink-0 self-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-primary text-xl">→</span>
                    </div>
                  </div>
                </ScrollAnimationWrapper>
              ))}
            </div>

            <ScrollAnimationWrapper animation="fade-up" delay={700}>
              <div className="mt-8">
                <CTAButton href="/events" variant="outline" size="md" icon={<Calendar className="w-4 h-4" />}>
                  View All Events
                </CTAButton>
              </div>
            </ScrollAnimationWrapper>
          </div>

        </div>
      </div>
    </section>
  );
}
