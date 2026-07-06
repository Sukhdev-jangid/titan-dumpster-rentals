"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface DumpsterOption {
  id: string;
  name: string;
  price: string;
  dimensions: string;
  weightLimit: string;
  duration: string;
  extraDayPrice: string;
  image: string;
  description: string;
  idealFor: string[];
}

const dumpsterOptions: DumpsterOption[] = [
  {
    id: "15-yard",
    name: "15 Yard Dumpster",
    price: "$375",
    dimensions: "14' Long x 8' Wide x 4.5' High",
    weightLimit: "2 Tons (4,000 lbs) included",
    duration: "Up to 7 Days",
    extraDayPrice: "$15 per day",
    image: "/images/dumpster_15_yard.png",
    description: "Compact and highly versatile. Perfect for residential driveways, small remodels, and garage cleanouts.",
    idealFor: ["Garage cleanouts", "Basement cleanups", "Deck removals (up to 250 sq ft)", "Small kitchen/bathroom remodels"],
  },
  {
    id: "20-yard",
    name: "20 Yard Dumpster",
    price: "$425",
    dimensions: "14' Long x 8' Wide x 6' High",
    weightLimit: "3 Tons (6,000 lbs) included",
    duration: "Up to 7 Days",
    extraDayPrice: "$15 per day",
    image: "/images/dumpster_20_yard.png",
    description: "Medium capacity with higher walls. Great for larger residential cleanouts, roofing projects, and light commercial jobs.",
    idealFor: ["Roofing shingles replacement", "Whole-home cleanouts", "Carpet/flooring removal for a large house", "New home construction debris"],
  },
  {
    id: "load-go",
    name: "Load & Go (Full Service)",
    price: "$295",
    dimensions: "15 Yard capacity equivalent",
    weightLimit: "1.5 Tons included",
    duration: "Same-Day Loading & Hauling",
    extraDayPrice: "N/A",
    image: "/images/dumpster_truck.png",
    description: "No dumpster sits on your driveway. Our veteran crew drives up, loads your debris, and hauls it away immediately.",
    idealFor: ["Quick estate cleanouts", "Single large item disposal (couches, appliances)", "Curbside junk collection", "Quick yard waste removal"],
  },
];

export default function PricingWidget() {
  const [activeTab, setActiveTab] = useState(dumpsterOptions[0].id);
  const currentOption = dumpsterOptions.find((opt) => opt.id === activeTab) || dumpsterOptions[0];

  return (
    <div className="bg-card-bg border border-white/5 rounded-xl overflow-hidden shadow-2xl transition-all duration-300">
      {/* Tabs Header */}
      <div className="flex border-b border-white/5 bg-neutral-950 p-2 gap-2">
        {dumpsterOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setActiveTab(opt.id)}
            className={`flex-1 text-center py-3 px-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === opt.id
                ? "bg-orange-primary text-white shadow-md shadow-orange-primary/10"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            {opt.id === "load-go" ? "LOAD & GO" : opt.id.replace("-", " ").toUpperCase()}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center">
        {/* Dumpster Image */}
        <div className="w-full md:w-1/2 relative aspect-square md:aspect-[4/3] rounded-lg overflow-hidden border border-white/5 bg-neutral-950 group">
          <Image
            src={currentOption.image}
            alt={currentOption.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
          />
        </div>

        {/* Specifications Details */}
        <div className="w-full md:w-1/2 flex flex-col justify-between self-stretch">
          <div>
            <div className="flex justify-between items-baseline mb-4">
              <h3 className="text-2xl font-black text-white tracking-wide">{currentOption.name}</h3>
              <div className="text-right">
                <span className="text-xs text-muted-text uppercase tracking-wider block">Starting At</span>
                <span className="text-3xl font-black text-orange-primary">{currentOption.price}</span>
              </div>
            </div>

            <p className="text-sm text-muted-text mb-6 leading-relaxed">{currentOption.description}</p>

            {/* Spec Table */}
            <div className="space-y-2 border-t border-white/5 pt-4 mb-6">
              <div className="flex justify-between text-sm py-1.5 border-b border-white/5">
                <span className="text-muted-text">Dimensions:</span>
                <span className="font-semibold text-white">{currentOption.dimensions}</span>
              </div>
              <div className="flex justify-between text-sm py-1.5 border-b border-white/5">
                <span className="text-muted-text">Weight Included:</span>
                <span className="font-semibold text-white">{currentOption.weightLimit}</span>
              </div>
              <div className="flex justify-between text-sm py-1.5 border-b border-white/5">
                <span className="text-muted-text">Rental Duration:</span>
                <span className="font-semibold text-white">{currentOption.duration}</span>
              </div>
              <div className="flex justify-between text-sm py-1.5">
                <span className="text-muted-text">Extra Days Cost:</span>
                <span className="font-semibold text-white">{currentOption.extraDayPrice}</span>
              </div>
            </div>

            {/* Ideal for list */}
            <div className="mb-8">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Ideal For:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80">
                {currentOption.idealFor.map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <svg className="w-3.5 h-3.5 text-orange-primary shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={`/cart?size=${currentOption.id}`}
              className="flex-1 bg-orange-primary hover:bg-orange-hover text-white text-center font-bold tracking-wider uppercase py-3.5 rounded transition-all duration-200 shadow-lg shadow-orange-primary/10 text-sm"
            >
              Book Online
            </Link>
            <a
              href="tel:9105550199"
              className="flex-1 bg-white/5 hover:bg-white/10 text-white text-center font-bold tracking-wider uppercase py-3.5 rounded border border-white/10 transition-all duration-200 text-sm"
            >
              Call (910) 555-0199
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
