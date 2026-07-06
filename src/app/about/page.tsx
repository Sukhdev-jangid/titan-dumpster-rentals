"use client";

import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <div className="bg-background text-white select-none">
      {/* Page Header */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-neutral-950 border-b border-white/5 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider block mb-3">
            GET TO KNOW US
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wide text-white">
            ABOUT TITAN DUMPSTERS
          </h1>
          <p className="text-sm md:text-base text-muted-text mt-4 max-w-xl mx-auto leading-relaxed">
            Founded on military discipline, integrity, and local service, we are dedicated to providing the best waste hauling experience in North Carolina.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Text */}
          <div className="w-full lg:w-1/2 flex flex-col space-y-6">
            <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider">
              OUR JOURNEY
            </span>
            <h2 className="text-3xl font-black uppercase text-white tracking-wide">
              FROM MARINE CORPS TO LOGISTICS
            </h2>
            <p className="text-sm text-muted-text leading-relaxed">
              Titan Dumpster Rentals started after our team finished over 12 years of active duty service in the United States Marine Corps. STATIONED at Camp Lejeune in Jacksonville, NC, we fell in love with Onslow County and decided to make it our home.
            </p>
            <p className="text-sm text-muted-text leading-relaxed">
              During our time in logistics and transportation in the military, we learned the importance of exact timing, scheduling, and reliability. When we transitioned to civilian life, we realized the dumpster rental industry was plagued by hidden fees, missed delivery slots, and poor customer service. We knew we could do better.
            </p>
            <p className="text-sm text-muted-text leading-relaxed">
              Today, we apply those same strict standards of accountability to every single delivery. We show up when we promise, place dumpsters exactly where they need to go, protect your driveway, and bill you exactly what we quoted.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/cart"
                className="bg-orange-primary hover:bg-orange-hover text-white text-center font-bold tracking-wider uppercase py-3.5 px-8 rounded transition-all duration-200 shadow-lg text-sm"
              >
                Book Now
              </Link>
              <Link
                href="/contact-us"
                className="bg-white/5 hover:bg-white/10 text-white text-center font-bold tracking-wider uppercase py-3.5 px-8 rounded border border-white/10 transition-all duration-200 text-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src="/images/dumpster_truck.png"
              alt="Landfill hauling truck"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-neutral-950 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          {/* Left image of dumpster */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1 relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src="/images/dumpster_20_yard.png"
              alt="Dumpster in alley"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Right text & callout cards */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 flex flex-col space-y-6">
            <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider">
              THE TITAN ADVANTAGE
            </span>
            <h2 className="text-3xl font-black uppercase text-white tracking-wide">
              WHAT SETS US APART
            </h2>
            <p className="text-sm text-muted-text leading-relaxed">
              We aren't a national corporate broker. When you call us, you speak directly to our local dispatchers who coordinates with our veteran drivers. Here is our personal promise to you:
            </p>

            <div className="space-y-4 pt-4">
              <div className="bg-card-bg border-l-4 border-orange-primary p-5 rounded-r-lg">
                <h3 className="font-bold text-white text-base mb-1">We Show Up When We Say We Will</h3>
                <p className="text-xs text-muted-text">
                  Time is money. If we schedule your dumpster drop-off for 9:00 AM, our truck will be there at 9:00 AM. We value your schedule as much as you do.
                </p>
              </div>
              <div className="bg-card-bg border-l-4 border-white/20 p-5 rounded-r-lg">
                <h3 className="font-bold text-white text-base mb-1">Your Quote is Your Total</h3>
                <p className="text-xs text-muted-text">
                  No hidden weight surcharges, fuel costs, environmental fees, or service taxes added on at the end. The price you sign up for is the exact price you pay.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Drives Us (Values) */}
      <section className="py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider block mb-3">
            OUR CORE VALUES
          </span>
          <h2 className="text-3xl md:text-4xl font-black tracking-wide text-white uppercase">
            WHAT DRIVES US DAILY
          </h2>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Reliability */}
          <div className="bg-card-bg border border-white/5 p-8 rounded-xl text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-orange-primary/10 text-orange-primary flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-black text-white text-lg uppercase tracking-wider mb-3">RELIABILITY</h3>
            <p className="text-xs text-muted-text leading-relaxed">
              We understand construction timelines and home cleanout schedules. You can count on us to deliver and haul away promptly so your project stays on track.
            </p>
          </div>

          {/* Card 2: speed */}
          <div className="bg-card-bg border border-white/5 p-8 rounded-xl text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-orange-primary/10 text-orange-primary flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-black text-white text-lg uppercase tracking-wider mb-3">SPEED</h3>
            <p className="text-xs text-muted-text leading-relaxed">
              Quick online booking, instant delivery coordination, and same-day swap outs when you're working on tight deadlines. We move at operational speed.
            </p>
          </div>

          {/* Card 3: efficiency */}
          <div className="bg-card-bg border border-white/5 p-8 rounded-xl text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-orange-primary/10 text-orange-primary flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
              </svg>
            </div>
            <h3 className="font-black text-white text-lg uppercase tracking-wider mb-3">EFFICIENCY</h3>
            <p className="text-xs text-muted-text leading-relaxed">
              Driveway protection boards, sweeps of the pickup area, and optimized routing ensure our operations are clean, safe, and highly efficient.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
