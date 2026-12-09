"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, Building, Banknote, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { contactDetails } from "@/data/properties";

export function Hero() {
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedBudget, setSelectedBudget] = useState("all");

  const whatsappHeroUrl = `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(
    "Hello Femorade Prestige Properties, I want to inquire about plot allocation in Apo and Wasa districts."
  )}`;

  return (
    <section id="hero" className="hero-topography relative isolate overflow-hidden bg-brand-forest-dark pt-10 pb-20 text-white sm:pt-14 lg:pt-20 lg:pb-28">
      <div className="pointer-events-none absolute -right-32 top-12 h-[28rem] w-[28rem] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-16 top-28 h-[24rem] w-[24rem] rounded-full border border-brand-gold/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* FCDA Shield Badge */}
        <div className="mb-8 flex justify-center lg:justify-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-emerald-50 shadow-sm backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
            <span>FCDA Certified Titles <span className="px-1 text-brand-gold">•</span> 100% Verifiable Abuja Land Ownership</span>
          </div>
        </div>

        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Main Copy Column */}
          <div className="hero-copy space-y-6 text-center lg:col-span-7 lg:text-left">
            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-brand-gold">FCT Abuja · Verified Land & Estates</p>
              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-7xl">
                Institutional <span className="font-serif italic font-medium text-brand-gold">land banking</span> & master-planned estates in Abuja
              </h1>
              <p className="pt-2 font-serif text-base font-semibold italic text-emerald-100 sm:text-lg">
                {contactDetails.tagline}
              </p>
            </div>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-emerald-50/80 sm:text-lg lg:mx-0">
              Femorade Prestige Properties Ltd delivers verified FCDA C of O land titles, solar-powered infrastructure, and structured installment payment plans across prime FCT Abuja growth corridors.
            </p>

            {/* Value Highlights */}
            <div className="mx-auto grid max-w-xl grid-cols-1 gap-x-6 gap-y-3 pt-1 text-left text-xs font-semibold text-emerald-50/90 sm:grid-cols-2 sm:text-sm lg:mx-0">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" />
                <span>Immediate Plot Allocation & Survey</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" />
                <span>FCDA Approved C of O Documents</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" />
                <span>Up to 24 Months Flexible Plans</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" />
                <span>Solar Streetlights & Paved Access</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <Link
                href="/properties"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand-gold px-8 py-3.5 text-base font-extrabold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold sm:w-auto"
              >
                <span>View All Properties</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 py-3.5 text-base font-extrabold text-white transition-colors hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
              >
                <span>WhatsApp Advisory</span>
              </a>
            </div>
          </div>

          {/* Homepage Header Banner Visual Showcase */}
          <div className="hero-visual relative lg:col-span-5">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/20 bg-slate-900 shadow-2xl shadow-black/30 sm:aspect-[5/4]">
              <Image
                src="/images/solar-city-apo.jpg"
                alt="Femorade Prestige Properties Ltd Official Masterplan Header Banner"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-forest-dark/95 via-brand-forest-dark/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <div>
                  <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                    <span className="h-px w-6 bg-brand-gold" />
                    A place to build your future
                  </span>
                  <h3 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">Solar City Apo</h3>
                  <p className="mt-1 text-xs font-medium text-emerald-50/80">Sherretti Kabusa, Apo & Wasa</p>
                </div>
                <div className="shrink-0 rounded-xl border border-white/20 bg-brand-forest-dark/70 px-3 py-2 text-right text-white backdrop-blur-sm">
                  <span className="block text-[10px] font-semibold text-emerald-50/70">Plots from</span>
                  <span className="text-sm font-black sm:text-base">₦7,000,000</span>
                </div>
              </div>
            </div>

            {/* Floating Shield */}
            <div className="absolute -left-5 top-8 hidden items-center gap-3 rounded-2xl border border-white/60 bg-white p-3.5 shadow-xl sm:flex lg:-left-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold-light text-brand-gold">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <span className="block text-xs font-extrabold text-text-primary">FCDA Title Verified</span>
                <span className="text-[11px] font-semibold text-text-muted">Documentation you can inspect</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modular Abuja District Search Bar */}
        <div className="mt-12 rounded-2xl border border-white/70 bg-white p-5 text-text-primary shadow-2xl shadow-black/20 sm:p-6 lg:mt-16">
          <div className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-forest">
            <Search className="h-4 w-4 text-brand-gold" />
            <span>Find a property in Abuja</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Filter 1: District */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-1.5 text-xs font-bold text-text-secondary">
                <MapPin className="h-3.5 w-3.5 text-brand-forest" /> Target District
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-surface-border bg-surface-canvas px-3.5 py-2.5 text-sm font-bold text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-forest"
              >
                <option value="all">All Abuja Districts</option>
                <option value="kabusa">Sherretti, Kabusa–Abuja</option>
                <option value="apo">Burum West District, Apo</option>
                <option value="wasa">Wasa District Corridor</option>
                <option value="guzape">Guzape II Enclave</option>
                <option value="katampe">Katampe Extension</option>
              </select>
            </div>

            {/* Filter 2: Typology */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-1.5 text-xs font-bold text-text-secondary">
                <Building className="h-3.5 w-3.5 text-brand-forest" /> Property Typology
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-surface-border bg-surface-canvas px-3.5 py-2.5 text-sm font-bold text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-forest"
              >
                <option value="all">All Typologies</option>
                <option value="plot">Residential Plot (150-1,000 SqM)</option>
                <option value="duplex">Terrace / Semi-Detached Duplex</option>
                <option value="fully-detached">Fully Detached Duplex + BQ</option>
                <option value="commercial">Commercial Plot</option>
              </select>
            </div>

            {/* Filter 3: Budget Range */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-1.5 text-xs font-bold text-text-secondary">
                <Banknote className="h-3.5 w-3.5 text-brand-forest" /> Budget Range (NGN)
              </label>
              <select
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-surface-border bg-surface-canvas px-3.5 py-2.5 text-sm font-bold text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-forest"
              >
                <option value="all">Any Price Range</option>
                <option value="under10m">Under ₦10,000,000</option>
                <option value="10m-20m">₦10,000,000 - ₦20,000,000</option>
                <option value="20m-35m">₦20,000,000 - ₦35,000,000</option>
                <option value="above35m">Above ₦35,000,000</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="flex flex-col justify-end">
              <Link
                href={`/properties?district=${selectedDistrict}&type=${selectedType}&budget=${selectedBudget}`}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-forest px-5 py-2.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-brand-forest-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
              >
                <Search className="w-4 h-4 text-brand-gold" />
                <span>Search Properties</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
