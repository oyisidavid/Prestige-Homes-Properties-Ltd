"use client";

import React from "react";
import { ShieldCheck, MapPin, Users } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function WhyChooseUs() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Verified Properties",
      description: "All our properties come with verified titles and proper documentation.",
    },
    {
      icon: MapPin,
      title: "Prime Locations",
      description: "Strategic locations across Abuja with high appreciation potential.",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Dedicated team to guide you through every step of your purchase.",
    },
  ];

  return (
    <section id="why-choose-us" className="relative overflow-hidden bg-brand-gold-light py-16 sm:py-24">
      <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-brand-gold/15" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-12 grid gap-5 md:mb-14 md:grid-cols-[1fr_0.7fr] md:items-end">
            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
              A better way to <span className="font-serif font-medium italic text-brand-forest">invest with confidence.</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-text-secondary md:justify-self-end">
              We&apos;re committed to helping you make smart property investments with confidence.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative grid grid-cols-1 border-y border-brand-forest/15 md:grid-cols-3">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.title} delay={idx * 90}>
                <article className={`editorial-pillar group h-full py-8 md:px-7 md:py-10 ${idx < features.length - 1 ? "md:border-r md:border-brand-forest/15" : ""}`}>
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-gold shadow-sm transition-colors duration-300 group-hover:bg-brand-forest group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-3 text-xl font-extrabold tracking-tight text-text-primary">{feature.title}</h3>
                  <p className="max-w-xs text-sm leading-relaxed text-text-secondary">{feature.description}</p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
