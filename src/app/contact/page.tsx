"use client";

import { useState } from "react";
import { siteConfig } from "@/data/site-config";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import ScrollAnimationWrapper from "@/components/ScrollAnimationWrapper";
import { MapPin, MessageCircle, Phone, Clock, Mail, CheckCircle, CalendarDays } from "lucide-react";

export default function ContactPage() {
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    preference: "indoor",
    requests: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
      preference: "indoor",
      requests: "",
    });
    setIsSubmitted(false);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-bg-dark text-white">
      <div className="container-custom">
        <ScrollAnimationWrapper>
          <SectionHeading
            title="Plan Your Visit"
            subtitle="We look forward to welcoming you to The Time Restaurant. For large parties, private events, or special requests, please contact us directly."
          />
        </ScrollAnimationWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mt-12">
          
          {/* Left Side: Contact Info & Map */}
          <div className="space-y-6">
            <ScrollAnimationWrapper delay={100}>
              <div className="bg-surface p-6 rounded-2xl border border-border-light/40">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wider mb-2">
                      Visit Us
                    </h3>
                    <p className="text-text-body text-sm mb-4 leading-relaxed">{siteConfig.address}</p>
                    <CTAButton
                      href={siteConfig.googleMapsUrl}
                      variant="outline"
                      size="sm"
                      external
                      className="border-white text-white hover:bg-white hover:text-bg-dark"
                    >
                      Open in Maps
                    </CTAButton>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper delay={200}>
              <div className="bg-surface p-6 rounded-2xl border border-border-light/40">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wider mb-2">
                      Call Us
                    </h3>
                    <p className="text-text-body text-sm mb-3">
                      Need immediate assistance or private booking?
                    </p>
                    <div className="flex flex-col gap-1 font-sans text-sm font-semibold tracking-wide">
                      <a href={`tel:${siteConfig.phone}`} className="text-primary hover:underline">
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper delay={300}>
              <div className="bg-surface p-6 rounded-2xl border border-border-light/40">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wider mb-2">
                      Email Inquiries
                    </h3>
                    <p className="text-text-body text-sm mb-2">
                      General feedback, job applications, or press:
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-primary font-bold font-heading hover:underline text-sm"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>

            {/* Operating Hours and Map */}
            <ScrollAnimationWrapper delay={400}>
              <div className="rounded-2xl overflow-hidden border border-border-light/40 h-[250px]">
                <iframe
                  src={siteConfig.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Time Restaurant Kigali Location"
                />
              </div>
            </ScrollAnimationWrapper>
          </div>

          {/* Right Side: Interactive Reservation Form */}
          <ScrollAnimationWrapper delay={200}>
            <div id="reserve" className="bg-surface p-8 sm:p-10 rounded-3xl border border-border-light/40 shadow-xl relative overflow-hidden h-full flex flex-col justify-center">
              
              {!isSubmitted ? (
                <>
                  <div className="mb-8">
                    <span className="text-primary text-xs uppercase tracking-widest font-heading font-semibold">Reserve A Table</span>
                    <h2 className="font-heading text-3xl font-bold uppercase tracking-wider mt-1 text-white">Book Your Experience</h2>
                    <p className="text-text-body text-sm mt-2">Specify your preference, and we&apos;ll prepare the perfect table for you.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-white/70 mb-2 font-heading font-medium">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-bg-dark border border-border-light/40 rounded-xl px-4 py-3 text-black text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-black/60"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-white/70 mb-2 font-heading font-medium">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-bg-dark border border-border-light/40 rounded-xl px-4 py-3 text-black text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-black/60"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-white/70 mb-2 font-heading font-medium">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-bg-dark border border-border-light/40 rounded-xl px-4 py-3 text-black text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-black/60 font-sans tracking-wide"
                          placeholder="+250 787..."
                        />
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-white/70 mb-2 font-heading font-medium">Date</label>
                        <input
                          type="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full bg-bg-dark border border-border-light/40 rounded-xl px-4 py-3 text-black text-sm focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-white/70 mb-2 font-heading font-medium">Time</label>
                        <input
                          type="time"
                          required
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full bg-bg-dark border border-border-light/40 rounded-xl px-4 py-3 text-black text-sm focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>

                    {/* Guests & Seating Preference */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-white/70 mb-2 font-heading font-medium">Guests</label>
                        <select
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          className="w-full bg-bg-dark border border-border-light/40 rounded-xl px-4 py-3 text-black text-sm focus:outline-none focus:border-primary transition-colors"
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="5">5 Guests</option>
                          <option value="6">6+ Guests (Large Group)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-white/70 mb-2 font-heading font-medium">Seating Preference</label>
                        <select
                          value={formData.preference}
                          onChange={(e) => setFormData({ ...formData, preference: e.target.value })}
                          className="w-full bg-bg-dark border border-border-light/40 rounded-xl px-4 py-3 text-black text-sm focus:outline-none focus:border-primary transition-colors"
                        >
                          <option value="indoor">Spacious Indoor Lounge</option>
                          <option value="outdoor">Outdoor Terrace Nook</option>
                          <option value="vip">VIP Lounge</option>
                        </select>
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-white/70 mb-2 font-heading font-medium">Special Requests (Dietary/Occasion)</label>
                      <textarea
                        rows={3}
                        value={formData.requests}
                        onChange={(e) => setFormData({ ...formData, requests: e.target.value })}
                        className="w-full bg-bg-dark border border-border-light/40 rounded-xl px-4 py-3 text-black text-sm focus:outline-none focus:border-primary transition-colors resize-none placeholder:text-black/60"
                        placeholder="e.g. Vegetarian diet, Birthday dinner, Anniversaries..."
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-2 bg-primary hover:bg-primary-dark text-white font-heading font-bold text-sm tracking-wider uppercase py-4 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Processing reservation...
                        </>
                      ) : (
                        "Confirm Reservation Request"
                      )}
                    </button>
                  </form>
                </>
              ) : (
                /* Success Confirmation State */
                <div className="text-center py-10 flex flex-col items-center justify-center animate-fade-in">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center border border-primary/30 mb-6 animate-float">
                    <CheckCircle className="w-10 h-10 text-primary" />
                  </div>
                  
                  <span className="text-xs uppercase tracking-widest text-primary font-heading font-semibold">Request Received</span>
                  <h2 className="font-heading text-3xl font-bold uppercase tracking-wider text-white mt-1 mb-4">Table Requested!</h2>
                  
                  <div className="space-y-4 max-w-sm text-text-body text-sm leading-relaxed border-y border-border-light/40 py-6 my-2">
                    <p>
                      Thank you, <strong className="text-white">{formData.name}</strong>. We have logged your reservation request for <strong className="text-white">{formData.guests} guest(s)</strong> on <strong className="text-white">{formData.date}</strong> at <strong className="text-white">{formData.time}</strong>.
                    </p>
                    <p className="text-xs text-white/50">
                      A confirmation details breakdown has been emailed to <strong className="text-white">{formData.email}</strong>. Our hosting team will contact you shortly at <strong className="text-white">{formData.phone}</strong> to confirm table availability.
                    </p>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button
                      onClick={handleReset}
                      className="px-6 py-3 border border-white/20 hover:border-white rounded-xl text-xs uppercase tracking-wider font-heading font-semibold text-white transition-colors"
                    >
                      Book Another Table
                    </button>
                    
                    <button
                      onClick={() => alert("Simulated Calendar entry added to Outlook/Google Calendar")}
                      className="px-6 py-3 bg-primary hover:bg-primary-dark rounded-xl text-xs uppercase tracking-wider font-heading font-semibold text-white transition-colors flex items-center gap-2"
                    >
                      <CalendarDays className="w-4 h-4" />
                      Add to Calendar
                    </button>
                  </div>
                </div>
              )}

            </div>
          </ScrollAnimationWrapper>

        </div>
      </div>
    </div>
  );
}

