"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import PricingWidget from "@/components/PricingWidget";

// Dummy Reviews Data
const reviews = [
  {
    name: "John D.",
    location: "Jacksonville, NC",
    rating: 5,
    text: "Titan Dumpster Rentals was fantastic! They delivered the 15-yard dumpster exactly when they said they would. The driveway protection was excellent, and the pickup was seamless. Highly recommend this veteran-owned business!",
  },
  {
    name: "Sarah M.",
    location: "Hubert, NC",
    rating: 5,
    text: "Super friendly service and transparent pricing. No hidden fees or surprise charges. The online booking process was quick and easy. I'll definitely be using them again for my next remodel project.",
  },
  {
    name: "Robert K.",
    location: "Richlands, NC",
    rating: 5,
    text: "Excellent communication throughout the rental. The dumpster was clean, drop-off was precise, and they accommodated my schedule for pickup. Supporting our local veterans is a huge plus too!",
  },
];

export default function Home() {
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  const nextReview = () => {
    setActiveReviewIdx((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveReviewIdx((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div className="bg-background text-white select-none">
      {/* 1. HERO SECTION */}
      <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Hero Column */}
          <div className="w-full lg:w-1/2 flex flex-col space-y-6">
            <span className="text-orange-primary text-xs md:text-sm font-black uppercase tracking-widest">
              ★ VETERAN-OWNED & OPERATED ★
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-white">
              RENT IT. <br />
              FILL IT. <br />
              <span className="text-orange-primary">DONE.</span>
            </h1>
            <p className="text-base md:text-lg text-muted-text max-w-lg leading-relaxed">
              Premium driveway-safe roll-off dumpsters delivered on-time to{" "}
              <span className="text-white font-bold underline decoration-orange-primary decoration-2 underline-offset-4">
                JACKSONVILLE, NC
              </span>{" "}
              and surrounding areas. Upfront pricing, zero hassle.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/cart"
                className="bg-orange-primary hover:bg-orange-hover text-white text-center font-bold tracking-wider uppercase py-4 px-8 rounded transition-all duration-200 shadow-lg shadow-orange-primary/20 text-sm"
              >
                Get A Free Quote
              </Link>
              <a
                href="tel:9105550199"
                className="bg-white/5 hover:bg-white/10 text-white text-center font-bold tracking-wider uppercase py-4 px-8 rounded border border-white/10 transition-all duration-200 text-sm"
              >
                Call (910) 555-0199
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/5">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-primary/10 rounded-lg text-orange-primary">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Licensed & Insured</h4>
                  <p className="text-xs text-muted-text">Fully certified crew</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-primary/10 rounded-lg text-orange-primary">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Same-Day Delivery</h4>
                  <p className="text-xs text-muted-text">Call before 10:00 AM</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-primary/10 rounded-lg text-orange-primary">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Locally Owned</h4>
                  <p className="text-xs text-muted-text">Based in Jacksonville</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-primary/10 rounded-lg text-orange-primary">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0s.37-3.07 2-4c1.62-1.08 5 0 5 0s.37-3.07 2-4c1.62-1.08 5 0 5 0h-5" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V4M8 14v-4M17 14v-4" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Veteran Pride</h4>
                  <p className="text-xs text-muted-text">Honesty & integrity</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Column - Interactive Widget */}
          <div id="pricing" className="w-full lg:w-1/2 scroll-mt-24">
            <PricingWidget />
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-neutral-950 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col space-y-6">
            <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider">
              BUILT DIFFERENT
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-wide">
              WHY JACKSONVILLE CHOOSES <br />
              <span className="text-orange-primary">TITAN DUMPSTERS</span>
            </h2>
            <p className="text-sm text-muted-text leading-relaxed">
              We know you have choices when it comes to dumpster rentals. That's why we build our reputation on transparent pricing, guaranteed delivery windows, and driveway protection. We do what we say we'll do. Every single time.
            </p>

            {/* Grid of features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="bg-card-bg border border-white/5 p-5 rounded-lg">
                <h3 className="font-bold text-white text-base mb-2 flex items-center space-x-2">
                  <span className="text-orange-primary">✔</span>
                  <span>Driveway Protection</span>
                </h3>
                <p className="text-xs text-muted-text">We place protective wooden boards under every dumpster to shield your asphalt or concrete.</p>
              </div>
              <div className="bg-card-bg border border-white/5 p-5 rounded-lg">
                <h3 className="font-bold text-white text-base mb-2 flex items-center space-x-2">
                  <span className="text-orange-primary">✔</span>
                  <span>Transparent Pricing</span>
                </h3>
                <p className="text-xs text-muted-text">No environmental surcharges or hidden drop-off fees. What you quote is what you pay.</p>
              </div>
              <div className="bg-card-bg border border-white/5 p-5 rounded-lg">
                <h3 className="font-bold text-white text-base mb-2 flex items-center space-x-2">
                  <span className="text-orange-primary">✔</span>
                  <span>Military Integrity</span>
                </h3>
                <p className="text-xs text-muted-text">As veterans, we operate with honor, dedication, and strict adherence to schedules.</p>
              </div>
              <div className="bg-card-bg border border-white/5 p-5 rounded-lg">
                <h3 className="font-bold text-white text-base mb-2 flex items-center space-x-2">
                  <span className="text-orange-primary">✔</span>
                  <span>Flexible Rentals</span>
                </h3>
                <p className="text-xs text-muted-text">Need it longer? No problem. We offer easy daily extensions at affordable rates.</p>
              </div>
            </div>
          </div>

          {/* Right Image Display */}
          <div className="w-full lg:w-1/2 relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src="/images/dumpster_truck.png"
              alt="Titan Dumpster Delivery Truck"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Overlay Badge */}
            <div className="absolute bottom-4 right-4 bg-orange-primary text-white text-xs font-black uppercase px-4 py-2 rounded shadow-md tracking-wider">
              ★ 12+ Years Military Service ★
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE HAUL (SERVICES) */}
      <section id="what-we-take" className="py-20 md:py-28 px-6 md:px-12 border-b border-white/5 scroll-mt-24">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider block mb-3">
            WHAT WE TAKE
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-wide text-white uppercase">
            JUNK & WASTE HAULING SERVICES
          </h2>
          <p className="text-sm text-muted-text max-w-xl mx-auto mt-4">
            We handle garbage, debris, and materials across residential, commercial, and construction spaces. If you need it gone, we'll haul it.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Residential */}
          <div className="bg-card-bg border border-white/5 rounded-xl overflow-hidden group hover:border-orange-primary/30 transition-all duration-300">
            <div className="relative h-56 bg-neutral-900 overflow-hidden">
              <Image
                src="/images/dumpster_15_yard.png"
                alt="Residential Dumpster Rental"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-black text-white uppercase tracking-wider mb-3">Residential Cleanouts</h3>
              <p className="text-xs text-muted-text mb-6 leading-relaxed">
                Perfect for decluttering projects. We take furniture, mattresses, carpets, yard waste, old appliances, and general household trash. Ideal for DIYers and homeowners.
              </p>
              <span className="text-xs text-orange-primary font-bold uppercase tracking-wider flex items-center">
                <span>View Details</span>
                <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </div>

          {/* Card 2: Commercial */}
          <div className="bg-card-bg border border-white/5 rounded-xl overflow-hidden group hover:border-orange-primary/30 transition-all duration-300">
            <div className="relative h-56 bg-neutral-900 overflow-hidden">
              <Image
                src="/images/dumpster_truck.png"
                alt="Commercial Debris Removal"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-black text-white uppercase tracking-wider mb-3">Commercial Waste</h3>
              <p className="text-xs text-muted-text mb-6 leading-relaxed">
                Keep your business clean. We manage retail inventory cleanouts, restaurant junk removal, warehouse cleanups, office furniture relocation waste, and cardboard packaging disposal.
              </p>
              <span className="text-xs text-orange-primary font-bold uppercase tracking-wider flex items-center">
                <span>View Details</span>
                <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </div>

          {/* Card 3: Construction */}
          <div className="bg-card-bg border border-white/5 rounded-xl overflow-hidden group hover:border-orange-primary/30 transition-all duration-300">
            <div className="relative h-56 bg-neutral-900 overflow-hidden">
              <Image
                src="/images/dumpster_20_yard.png"
                alt="Construction Dumpster Rental"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-black text-white uppercase tracking-wider mb-3">Construction Debris</h3>
              <p className="text-xs text-muted-text mb-6 leading-relaxed">
                Heavy-duty dumpsters for contractors. Toss roofing shingles, wood, metal framing, drywall, ceramic tiles, concrete blocks, and insulation. Built to handle weight.
              </p>
              <span className="text-xs text-orange-primary font-bold uppercase tracking-wider flex items-center">
                <span>View Details</span>
                <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-neutral-950 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Column Image */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1 relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src="/images/dumpster_15_yard.png"
              alt="Delivering Roll-Off Dumpster"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Right Column Steps */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 flex flex-col space-y-8">
            <div>
              <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider block mb-2">
                HASSLE-FREE PROCESS
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight uppercase tracking-wide">
                HOW TO RENT IN 3 STEPS
              </h2>
            </div>

            <div className="space-y-6">
              {/* Step 1 */}
              <div className="flex space-x-4">
                <div className="w-10 h-10 rounded-full bg-orange-primary flex items-center justify-center font-black text-white text-base shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-1 uppercase tracking-wide">Select Your Dumpster</h3>
                  <p className="text-xs text-muted-text leading-relaxed">
                    Choose from our driveway-friendly 15-yard or 20-yard options. Or pick Load & Go if you prefer our veteran crew load it for you.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex space-x-4">
                <div className="w-10 h-10 rounded-full bg-orange-primary flex items-center justify-center font-black text-white text-base shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-1 uppercase tracking-wide">Schedule Delivery</h3>
                  <p className="text-xs text-muted-text leading-relaxed">
                    Tell us when and where you need it. We will place it exactly where you specify, using protective boards to guard your driveway surface.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex space-x-4">
                <div className="w-10 h-10 rounded-full bg-orange-primary flex items-center justify-center font-black text-white text-base shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-1 uppercase tracking-wide">We Pick Up & Haul</h3>
                  <p className="text-xs text-muted-text leading-relaxed">
                    Once the dumpster is full or your rental period is up, we'll swing by, pick it up, and sweep the area clean. Your job is complete!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHO WE ARE (ABOUT INTRO) */}
      <section className="py-20 md:py-28 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-2/3 flex flex-col space-y-6">
            <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider">
              LOCAL VETERANS YOU CAN TRUST
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wide">
              WHO WE ARE
            </h2>
            <p className="text-sm text-muted-text leading-relaxed">
              Titan Dumpster Rentals was founded by local veterans with a single mission: to bring military discipline, work ethic, and integrity to the dumpster rental industry. Headquartered in Jacksonville, NC, we serve residential and commercial customers within a 50-mile radius.
            </p>
            <p className="text-sm text-muted-text leading-relaxed">
              We treat your property like our own, ensuring timely delivery, driveway protection, and clean drop-offs. If you want a dumpster service that arrives when scheduled and charges exactly what was quoted, you're in the right place.
            </p>
            <div>
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 text-xs font-bold text-orange-primary uppercase tracking-widest hover:text-orange-hover transition-colors"
              >
                <span>Read Our Full Story</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          <div className="w-full md:w-1/3 flex flex-col items-center justify-center text-center p-8 bg-card-bg border border-white/5 rounded-xl relative overflow-hidden">
            {/* Background USMC thematic badge */}
            <div className="w-24 h-24 rounded-full border-4 border-orange-primary flex items-center justify-center text-orange-primary font-black text-2xl mb-4 relative z-10">
              USMC
            </div>
            <h3 className="font-black text-lg text-white uppercase tracking-wide mb-1 z-10">HONOR & SERVICE</h3>
            <p className="text-[11px] text-muted-text max-w-xs z-10 uppercase tracking-wider">
              Applying Marine Corps core values to junk removal and logistics daily.
            </p>
            <div className="absolute inset-0 bg-orange-primary/5 pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* 6. OUR REVIEWS */}
      <section id="reviews" className="py-20 md:py-28 px-6 md:px-12 bg-neutral-950 scroll-mt-24">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider block mb-3">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wide mb-12">
            WHAT OUR CUSTOMERS SAY
          </h2>

          {/* Slider Container */}
          <div className="bg-card-bg border border-white/5 p-8 md:p-12 rounded-xl relative flex flex-col justify-between min-h-[300px] shadow-2xl">
            {/* Quotes Mark */}
            <div className="absolute top-6 left-6 text-6xl text-white/5 font-serif select-none pointer-events-none">
              “
            </div>

            {/* Stars */}
            <div className="flex justify-center space-x-1 mb-6">
              {Array.from({ length: reviews[activeReviewIdx].rating }).map((_, idx) => (
                <span key={idx} className="text-orange-primary text-xl">★</span>
              ))}
            </div>

            {/* Review text */}
            <p className="text-base md:text-lg text-white/90 leading-relaxed italic mb-8">
              "{reviews[activeReviewIdx].text}"
            </p>

            {/* Reviewer Details */}
            <div>
              <h4 className="font-bold text-white text-base">{reviews[activeReviewIdx].name}</h4>
              <p className="text-xs text-orange-primary tracking-widest uppercase mt-0.5">
                {reviews[activeReviewIdx].location}
              </p>
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={prevReview}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-orange-primary hover:text-orange-primary transition-all text-white flex items-center justify-center cursor-pointer"
              >
                ←
              </button>
              <button
                onClick={nextReview}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-orange-primary hover:text-orange-primary transition-all text-white flex items-center justify-center cursor-pointer"
              >
                →
              </button>
            </div>

            {/* Bullet Indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveReviewIdx(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeReviewIdx === idx ? "bg-orange-primary scale-125" : "bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
