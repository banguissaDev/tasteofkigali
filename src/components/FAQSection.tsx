"use client";

import { useState } from "react";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do you accept table reservations?",
    answer:
      "Yes, we strongly recommend booking in advance, especially for weekends and Salsa nights. You can reserve via our contact form, WhatsApp, or by calling us directly.",
  },
  {
    question: "Is there a dress code?",
    answer:
      "We welcome smart casual attire. While there is no strict dress code, we encourage guests to dress appropriately for a fine dining experience.",
  },
  {
    question: "Do you accommodate dietary restrictions?",
    answer:
      "Absolutely. Our kitchen team can accommodate vegetarian, vegan, and gluten-free requests. Please mention your dietary needs when making a reservation.",
  },
  {
    question: "Can I book The Time for a private event?",
    answer:
      "Yes! We offer private dining and event hosting. Our team will work with you to design a custom menu, seating arrangement, and ambiance for your special occasion. Please contact us for more details.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-bg-dark" id="faq">
      <div className="container-custom max-w-3xl">
        <ScrollAnimationWrapper animation="fade-up">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary/60" />
            <span className="font-heading text-xs uppercase tracking-[0.25em] text-primary">
              FAQ
            </span>
          </div>
        </ScrollAnimationWrapper>

        <ScrollAnimationWrapper animation="fade-up" delay={100}>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] text-text-heading leading-tight mb-12">
            Before you{" "}
            <span className="italic text-primary font-normal">visit.</span>
          </h2>
        </ScrollAnimationWrapper>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <ScrollAnimationWrapper key={faq.question} animation="fade-up" delay={200 + index * 80}>
              <div
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openIndex === index
                    ? "border-primary/30 bg-surface shadow-md"
                    : "border-border-light bg-surface hover:border-primary/20"
                }`}
              >
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer group"
                  onClick={() => toggle(index)}
                  aria-expanded={openIndex === index}
                >
                  <span
                    className={`font-heading font-medium text-base transition-colors duration-200 ${
                      openIndex === index ? "text-primary" : "text-text-heading group-hover:text-primary"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary flex-shrink-0 ml-4 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className="overflow-hidden transition-all duration-400"
                  style={{
                    maxHeight: openIndex === index ? "300px" : "0",
                    opacity: openIndex === index ? 1 : 0,
                  }}
                >
                  <p className="px-6 pb-5 text-text-body text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
