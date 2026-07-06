"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface DumpsterPricing {
  id: string;
  name: string;
  threeDayPrice: string;
  sevenDayPrice: string;
  dimensions: string;
  weightLimit: string;
  description: string;
  image: string;
}

const pricingOptions: DumpsterPricing[] = [
  {
    id: "15-yard",
    name: "15 Yard Dumpster",
    threeDayPrice: "$325",
    sevenDayPrice: "$375",
    dimensions: "14' L x 8' W x 4.5' H",
    weightLimit: "2 Tons (4,000 lbs)",
    description: "Compact footprint. Fits standard single-car driveway. Great for basement/garage cleanouts and small bathroom remodels.",
    image: "/images/dumpster_15_yard.png",
  },
  {
    id: "20-yard",
    name: "20 Yard Dumpster",
    threeDayPrice: "$375",
    sevenDayPrice: "$425",
    dimensions: "14' L x 8' W x 6' H",
    weightLimit: "3 Tons (6,000 lbs)",
    description: "Taller walls for maximum capacity. Ideal for whole-house siding jobs, roofing shingles, and major kitchen renovations.",
    image: "/images/dumpster_20_yard.png",
  },
];

const recentBookings = [
  { city: "Jacksonville", size: "15 Yard", time: "2 hours ago", street: "Western Blvd" },
  { city: "Richlands", size: "20 Yard", time: "5 hours ago", street: "Kinston Hwy" },
  { city: "Jacksonville", size: "Load & Go", time: "1 day ago", street: "Piney Green Rd" },
  { city: "Hubert", size: "15 Yard", time: "1 day ago", street: "Freedom Way" },
];

export default function JacksonvilleServiceArea() {
  const [activeDuration, setActiveDuration] = useState<"3" | "7">("7");

  return (
    <div className="bg-background text-white select-none">
      {/* Localized Hero */}
      <section className="relative py-20 md:py-32 px-6 md:px-12 bg-neutral-950 border-b border-white/5 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-primary/5 rounded-full filter blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Text */}
          <div className="w-full lg:w-2/3 flex flex-col space-y-6">
            <span className="text-orange-primary text-xs md:text-sm font-black uppercase tracking-widest">
              ★ LOCAL DELIVERIES IN ONSLOW COUNTY ★
            </span>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none text-white">
              YOUR DUMPSTER. <br />
              YOUR DRIVEWAY. <br />
              <span className="text-orange-primary">JACKSONVILLE.</span>
            </h1>
            <p className="text-base md:text-lg text-muted-text max-w-2xl leading-relaxed">
              Serving the Jacksonville community with premium dumpster rentals and logistics. We support homeowners, remodelers, and local businesses with on-time drop-offs and driveway-safe protection boards.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/cart"
                className="bg-orange-primary hover:bg-orange-hover text-white text-center font-bold tracking-wider uppercase py-4 px-8 rounded transition-all duration-200 shadow-lg text-sm"
              >
                Reserve A Dumpster
              </Link>
              <a
                href="tel:9105550199"
                className="bg-white/5 hover:bg-white/10 text-white text-center font-bold tracking-wider uppercase py-4 px-8 rounded border border-white/10 transition-all duration-200 text-sm"
              >
                Call (910) 555-0199
              </a>
            </div>
          </div>

          {/* Right Stats Grid */}
          <div className="w-full lg:w-1/3 grid grid-cols-2 gap-4">
            <div className="bg-card-bg border border-white/5 p-6 rounded-lg text-center">
              <div className="text-3xl font-black text-orange-primary mb-1">50 MI</div>
              <div className="text-[10px] text-muted-text font-bold uppercase tracking-wider">Delivery Radius</div>
            </div>
            <div className="bg-card-bg border border-white/5 p-6 rounded-lg text-center">
              <div className="text-3xl font-black text-orange-primary mb-1">12 YRS</div>
              <div className="text-[10px] text-muted-text font-bold uppercase tracking-wider">USMC Backed</div>
            </div>
            <div className="bg-card-bg border border-white/5 p-6 rounded-lg text-center">
              <div className="text-3xl font-black text-orange-primary mb-1">6 DAYS</div>
              <div className="text-[10px] text-muted-text font-bold uppercase tracking-wider">A Week Delivery</div>
            </div>
            <div className="bg-card-bg border border-white/5 p-6 rounded-lg text-center">
              <div className="text-3xl font-black text-orange-primary mb-1">$325</div>
              <div className="text-[10px] text-muted-text font-bold uppercase tracking-wider">Starting Price</div>
            </div>
          </div>
        </div>
      </section>

      {/* Moving Marquee */}
      <section className="bg-orange-primary py-3 overflow-hidden select-none border-y border-orange-primary/30">
        <div className="flex whitespace-nowrap text-xs font-black tracking-widest text-white uppercase justify-center space-x-12">
          <span>★ SAME-DAY DELIVERY AVAILABLE</span>
          <span className="hidden md:inline">★ DRIVEWAY PROTECTION INCLUDED</span>
          <span>★ VETERAN-OWNED & OPERATED</span>
          <span className="hidden lg:inline">★ 100% TRANSPARENT PRICING</span>
          <span className="hidden md:inline">★ JACKSONVILLE, NC LOCAL DEPLOYMENT</span>
        </div>
      </section>

      {/* Transparent Pricing Section */}
      <section className="py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          {/* Left Column: Pricing Info */}
          <div className="w-full lg:w-2/3 flex flex-col space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
              <div>
                <span className="text-orange-primary text-xs font-bold uppercase tracking-wider block mb-2">
                  TRANSPARENT RATES
                </span>
                <h2 className="text-3xl font-black uppercase text-white tracking-wide">
                  PRICING & SIZES IN JACKSONVILLE
                </h2>
              </div>

              {/* Pricing Sub-Tabs for Duration */}
              <div className="flex bg-neutral-900 border border-white/5 p-1 rounded-lg self-start">
                <button
                  onClick={() => setActiveDuration("3")}
                  className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeDuration === "3" ? "bg-orange-primary text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  3-Day Rental
                </button>
                <button
                  onClick={() => setActiveDuration("7")}
                  className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activeDuration === "7" ? "bg-orange-primary text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  7-Day Rental
                </button>
              </div>
            </div>

            {/* Price Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pricingOptions.map((opt) => (
                <div
                  key={opt.id}
                  className="bg-card-bg border border-white/5 rounded-xl overflow-hidden shadow-xl flex flex-col justify-between"
                >
                  <div className="p-6 md:p-8">
                    <div className="relative aspect-[16/10] bg-neutral-950 rounded-lg overflow-hidden border border-white/5 mb-6">
                      <Image src={opt.image} alt={opt.name} fill className="object-cover" />
                    </div>

                    <div className="flex justify-between items-baseline mb-4">
                      <h3 className="text-xl font-bold text-white uppercase tracking-wide">{opt.name}</h3>
                      <span className="text-2xl font-black text-orange-primary">
                        {activeDuration === "3" ? opt.threeDayPrice : opt.sevenDayPrice}
                      </span>
                    </div>

                    <p className="text-xs text-muted-text mb-6 leading-relaxed">{opt.description}</p>

                    <div className="space-y-2.5 border-t border-white/5 pt-4 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-text">Dimensions:</span>
                        <span className="text-white font-semibold">{opt.dimensions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-text">Weight Included:</span>
                        <span className="text-white font-semibold">{opt.weightLimit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-text">Extension Rate:</span>
                        <span className="text-white font-semibold">$15/Day</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 border-t border-white/5 bg-neutral-950 flex gap-4">
                    <Link
                      href={`/cart?size=${opt.id}&days=${activeDuration}`}
                      className="flex-1 bg-orange-primary hover:bg-orange-hover text-white text-center font-bold tracking-wider uppercase py-3 rounded text-xs transition-colors"
                    >
                      Reserve Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Recent Bookings Sidebar */}
          <div className="w-full lg:w-1/3 self-start sticky top-28">
            <div className="bg-card-bg border border-white/5 p-6 rounded-xl shadow-xl">
              <h3 className="text-base font-bold text-white uppercase tracking-wider mb-6 flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></span>
                <span>Recent Bookings</span>
              </h3>

              <div className="space-y-4">
                {recentBookings.map((b, idx) => (
                  <div key={idx} className="border-b border-white/5 pb-4 last:border-0 last:pb-0 text-xs">
                    <div className="flex justify-between font-semibold text-white mb-1">
                      <span>{b.size} Dumpster</span>
                      <span className="text-orange-primary">{b.city}, NC</span>
                    </div>
                    <div className="flex justify-between text-muted-text">
                      <span>Delivery: {b.street}</span>
                      <span>{b.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/5 pt-6 mt-6">
                <Link
                  href="/cart"
                  className="block w-full bg-white/5 hover:bg-white/10 text-white text-center font-bold tracking-wider uppercase py-3.5 rounded border border-white/10 transition-colors text-xs"
                >
                  Start Your Booking
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Localized FAQ/Process */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-neutral-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-primary text-xs font-bold uppercase tracking-wider block mb-2">
              HELPFUL INFORMATION
            </span>
            <h2 className="text-3xl font-black uppercase text-white tracking-wide">
              JACKSONVILLE DUMPSTER GUIDELINES
            </h2>
          </div>

          <div className="space-y-6 text-sm">
            <div className="bg-card-bg border border-white/5 p-6 rounded-lg">
              <h3 className="font-bold text-white mb-2">Do I need a city permit for my dumpster?</h3>
              <p className="text-xs text-muted-text leading-relaxed">
                If the dumpster is placed entirely on your private property (such as a driveway), no permit is required in Jacksonville. If you plan to place it on a public street or easement, you may need to coordinate with the Jacksonville Public Works department. Contact us and we will help you figure it out.
              </p>
            </div>
            <div className="bg-card-bg border border-white/5 p-6 rounded-lg">
              <h3 className="font-bold text-white mb-2">How do you protect driveways?</h3>
              <p className="text-xs text-muted-text leading-relaxed">
                Roll-off dumpsters have heavy steel wheels that can scrape or dent driveways during loading and unloading. To prevent this, our drivers place heavy-duty wooden planks (driveway protective boards) on the ground before setting down the dumpster, separating the steel from your driveway.
              </p>
            </div>
            <div className="bg-card-bg border border-white/5 p-6 rounded-lg">
              <h3 className="font-bold text-white mb-2">What cannot go into the dumpsters?</h3>
              <p className="text-xs text-muted-text leading-relaxed">
                Due to federal and state environmental laws, we cannot accept hazardous materials. This includes motor oils, wet paint, batteries, tires, asbestos, flammable liquids, and chemical waste. General household waste, construction debris, roofing materials, and yard waste are fully accepted.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
