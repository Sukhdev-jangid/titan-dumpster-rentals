"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";


// Mock address suggestions
const addressSuggestions = [
  "120 Western Blvd, Jacksonville, NC 28546",
  "450 Piney Green Rd, Jacksonville, NC 28544",
  "102 Richlands Hwy, Richlands, NC 28574",
  "340 Freedom Way, Hubert, NC 28539",
  "890 Marine Boulevard, Jacksonville, NC 28540",
];

function CartContent() {
  const searchParams = useSearchParams();
  
  // URL Pre-selections
  const sizeParam = searchParams.get("size");
  const daysParam = searchParams.get("days");

  // Step state: 1 = Address/Material, 2 = Dumpster select, 3 = Customize, 4 = Checkout, 5 = Success
  const [currentStep, setCurrentStep] = useState(1);
  
  // Selection States
  const [material, setMaterial] = useState("household");
  const [addressInput, setAddressInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState("");
  
  const [selectedSize, setSelectedSize] = useState(sizeParam || "15-yard");
  const [durationDays, setDurationDays] = useState(daysParam === "3" ? "3" : "7");
  
  const [deliveryDate, setDeliveryDate] = useState("");
  const [isAsap, setIsAsap] = useState(true);
  const [deliveryNotes, setDeliveryNotes] = useState("");
  const [gatecode, setGatecode] = useState("");
  
  const [personalInfo, setPersonalInfo] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    smsOptIn: true,
  });

  // Handle URL Params change
  useEffect(() => {
    if (sizeParam) {
      setSelectedSize(sizeParam);
      setCurrentStep(2); // Jump to Step 2 if size pre-selected
    }
    if (daysParam) {
      setDurationDays(daysParam);
    }
  }, [sizeParam, daysParam]);

  // Autocomplete filter
  const filteredSuggestions = addressSuggestions.filter((addr) =>
    addr.toLowerCase().includes(addressInput.toLowerCase())
  );

  // Pricing helper
  const getDumpsterPrice = (size: string, days: string) => {
    if (size === "15-yard") {
      return days === "3" ? 325 : 375;
    } else if (size === "20-yard") {
      return days === "3" ? 375 : 425;
    } else if (size === "load-go") {
      return 295;
    }
    return 0;
  };

  const getDumpsterName = (size: string) => {
    if (size === "15-yard") return "15 Yard Dumpster";
    if (size === "20-yard") return "20 Yard Dumpster";
    if (size === "load-go") return "Load & Go (Full Service)";
    return "";
  };

  const getDumpsterImage = (size: string) => {
    if (size === "15-yard") return "/images/dumpster_15_yard.png";
    if (size === "20-yard") return "/images/dumpster_20_yard.png";
    if (size === "load-go") return "/images/dumpster_truck.png";
    return "";
  };

  const basePrice = getDumpsterPrice(selectedSize, durationDays);

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!selectedAddress) {
        alert("Please enter and select a delivery address.");
        return;
      }
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSelectAddress = (addr: string) => {
    setSelectedAddress(addr);
    setAddressInput(addr);
    setShowSuggestions(false);
  };

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(5); // Success step
  };

  return (
    <div className="bg-background text-white py-12 px-6 md:px-12 select-none">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        
        {/* Left Column: Form & Step Content */}
        <div className="w-full lg:w-2/3 flex flex-col space-y-8">
          
          {/* Progress Indicators */}
          {currentStep <= 4 && (
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              {[
                { step: 1, label: "Address & Material" },
                { step: 2, label: "Select Dumpster" },
                { step: 3, label: "Customize" },
                { step: 4, label: "Checkout" },
              ].map((s) => (
                <div key={s.step} className="flex items-center space-x-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                      currentStep >= s.step
                        ? "bg-orange-primary text-white"
                        : "bg-white/10 text-white/50"
                    }`}
                  >
                    {s.step}
                  </div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider hidden sm:inline ${
                      currentStep === s.step ? "text-white" : "text-white/40"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* STEP 1: ADDRESS & MATERIAL */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <span className="text-orange-primary text-xs font-bold uppercase tracking-wider block mb-1">
                  Step 1 of 4
                </span>
                <h2 className="text-2xl font-black uppercase text-white tracking-wide">
                  WHERE IS THE DUMPSTER GOING?
                </h2>
              </div>

              {/* Material Dropdown */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-bold uppercase text-white/80">Expected Material</label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="bg-neutral-900 border border-white/10 rounded px-4 py-3.5 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors cursor-pointer"
                >
                  <option value="household">Household Junk / Garbage</option>
                  <option value="construction">Construction Debris (Drywall, Wood)</option>
                  <option value="roofing">Roofing Shingles / Tiles</option>
                  <option value="yard-waste">Yard Waste / Branches</option>
                  <option value="heavy">Concrete / Dirt / Brick</option>
                </select>
              </div>

              {/* Address Auto-suggest */}
              <div className="flex flex-col space-y-1.5 relative">
                <label className="text-xs font-bold uppercase text-white/80">Delivery Address</label>
                <input
                  type="text"
                  placeholder="Start typing your delivery address..."
                  value={addressInput}
                  onChange={(e) => {
                    setAddressInput(e.target.value);
                    setShowSuggestions(true);
                    setSelectedAddress("");
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  className="bg-neutral-900 border border-white/10 rounded px-4 py-3.5 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                />

                {/* Suggestions List */}
                {showSuggestions && addressInput.length > 2 && (
                  <div className="absolute top-[72px] left-0 right-0 bg-neutral-900 border border-white/10 rounded-lg shadow-2xl z-20 overflow-hidden divide-y divide-white/5">
                    {filteredSuggestions.length > 0 ? (
                      filteredSuggestions.map((addr, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectAddress(addr)}
                          className="w-full text-left px-4 py-3.5 text-xs text-white/80 hover:bg-orange-primary hover:text-white transition-colors cursor-pointer"
                        >
                          {addr}
                        </button>
                      ))
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSelectAddress(addressInput)}
                        className="w-full text-left px-4 py-3.5 text-xs text-white/80 hover:bg-orange-primary hover:text-white transition-colors cursor-pointer"
                      >
                        Use "{addressInput}"
                      </button>
                    )}
                  </div>
                )}
              </div>

              {selectedAddress && (
                <div className="p-4 bg-green-500/10 border border-green-500/30 text-green-400 text-xs rounded flex items-center space-x-2">
                  <span>✔ Verified service address in North Carolina.</span>
                </div>
              )}

              <div className="pt-6">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-orange-primary hover:bg-orange-hover text-white font-bold tracking-wider uppercase py-4 px-8 rounded transition-all duration-200 shadow-lg text-sm w-full sm:w-auto cursor-pointer"
                >
                  Continue to Sizes
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: SELECT DUMPSTER */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <span className="text-orange-primary text-xs font-bold uppercase tracking-wider block mb-1">
                  Step 2 of 4
                </span>
                <h2 className="text-2xl font-black uppercase text-white tracking-wide">
                  SELECT YOUR DUMPSTER SIZE
                </h2>
              </div>

              {/* Dumpster List Cards */}
              <div className="space-y-4">
                {[
                  {
                    id: "15-yard",
                    name: "15 Yard Dumpster",
                    desc: "Perfect for cleanouts and remodeling. 2 Tons included.",
                    tags: ["Driveway Friendly", "Fits 1 Car Space"],
                  },
                  {
                    id: "20-yard",
                    name: "20 Yard Dumpster",
                    desc: "Taller walls for bulky waste. 3 Tons included.",
                    tags: ["Best Value", "For Roofing & Cleanouts"],
                  },
                  {
                    id: "load-go",
                    name: "Load & Go (Full Service)",
                    desc: "No dumpster left on driveway. Crew loads and hauls immediately. 1.5 Tons included.",
                    tags: ["Fast Haul", "No Driveway Blocking"],
                  },
                ].map((d) => (
                  <div
                    key={d.id}
                    onClick={() => setSelectedSize(d.id)}
                    className={`bg-card-bg border rounded-xl p-5 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-200 cursor-pointer ${
                      selectedSize === d.id
                        ? "border-orange-primary ring-1 ring-orange-primary"
                        : "border-white/5 hover:border-white/15"
                    }`}
                  >
                    <div className="flex gap-4 items-center">
                      <div className="relative w-16 h-16 bg-neutral-900 rounded overflow-hidden border border-white/5 shrink-0">
                        <Image src={getDumpsterImage(d.id)} alt={d.name} fill className="object-cover" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base mb-1">{d.name}</h3>
                        <p className="text-xs text-muted-text max-w-md">{d.desc}</p>
                        <div className="flex gap-2 mt-2">
                          {d.tags.map((t, i) => (
                            <span key={i} className="bg-white/5 text-[9px] font-semibold text-white/60 px-2 py-0.5 rounded border border-white/5">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="text-right self-stretch md:self-auto flex md:flex-col justify-between md:justify-center items-center md:items-end border-t md:border-t-0 border-white/5 pt-3 md:pt-0">
                      <span className="text-xs text-muted-text block md:hidden">Price:</span>
                      <span className="text-xl font-black text-orange-primary">
                        ${getDumpsterPrice(d.id, durationDays)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Rental Duration Selector (Only show for standard dumpsters) */}
              {selectedSize !== "load-go" && (
                <div className="bg-card-bg border border-white/5 rounded-xl p-6 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Rental Duration</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setDurationDays("3")}
                      className={`py-3.5 rounded-lg border font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                        durationDays === "3"
                          ? "bg-orange-primary text-white border-orange-primary"
                          : "bg-neutral-900 border-white/5 text-white/60 hover:text-white"
                      }`}
                    >
                      3-Day Rental
                    </button>
                    <button
                      type="button"
                      onClick={() => setDurationDays("7")}
                      className={`py-3.5 rounded-lg border font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                        durationDays === "7"
                          ? "bg-orange-primary text-white border-orange-primary"
                          : "bg-neutral-900 border-white/5 text-white/60 hover:text-white"
                      }`}
                    >
                      7-Day Rental
                    </button>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-6">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="bg-white/5 hover:bg-white/10 text-white font-bold tracking-wider uppercase py-4 px-8 rounded border border-white/10 transition-colors text-sm cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="flex-1 bg-orange-primary hover:bg-orange-hover text-white font-bold tracking-wider uppercase py-4 px-8 rounded transition-all duration-200 shadow-lg text-sm cursor-pointer"
                >
                  Continue to Customize
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: CUSTOMIZE RENTAL */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <span className="text-orange-primary text-xs font-bold uppercase tracking-wider block mb-1">
                  Step 3 of 4
                </span>
                <h2 className="text-2xl font-black uppercase text-white tracking-wide">
                  CUSTOMIZE YOUR DUMPSTER RENTAL
                </h2>
              </div>

              {/* Delivery Date Selection */}
              <div className="bg-card-bg border border-white/5 p-6 rounded-xl space-y-4">
                <h3 className="font-bold text-sm text-white uppercase tracking-wider">Drop Off Date</h3>
                
                <div className="flex items-center space-x-2 py-2 border-b border-white/5">
                  <input
                    type="checkbox"
                    id="asap"
                    checked={isAsap}
                    onChange={(e) => {
                      setIsAsap(e.target.checked);
                      if (e.target.checked) setDeliveryDate("");
                    }}
                    className="w-4 h-4 accent-orange-primary rounded border-white/15 cursor-pointer"
                  />
                  <label htmlFor="asap" className="text-xs font-semibold text-white/80 cursor-pointer">
                    Deliver ASAP (Veteran crew will contact you with next slot, typically same/next day)
                  </label>
                </div>

                {!isAsap && (
                  <div className="flex flex-col space-y-1.5 pt-2 animate-fade-in">
                    <label htmlFor="date" className="text-xs font-bold uppercase text-white/80">Select Specific Date</label>
                    <input
                      type="date"
                      id="date"
                      required
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors cursor-pointer"
                    />
                  </div>
                )}
              </div>

              {/* Delivery Instructions */}
              <div className="bg-card-bg border border-white/5 p-6 rounded-xl space-y-4">
                <h3 className="font-bold text-sm text-white uppercase tracking-wider">Delivery Notes & Details</h3>
                
                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="gate" className="text-xs font-bold uppercase text-white/80">Gatecode / Access Code (Optional)</label>
                  <input
                    type="text"
                    id="gate"
                    placeholder="e.g. #1234"
                    value={gatecode}
                    onChange={(e) => setGatecode(e.target.value)}
                    className="bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                  />
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="notes" className="text-xs font-bold uppercase text-white/80">Placement Instructions</label>
                  <textarea
                    id="notes"
                    rows={3}
                    placeholder="e.g. Place dumpster on the left side of the driveway. Use boards to protect concrete. Thank you!"
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    className="bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20 resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="bg-white/5 hover:bg-white/10 text-white font-bold tracking-wider uppercase py-4 px-8 rounded border border-white/10 transition-colors text-sm cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="flex-1 bg-orange-primary hover:bg-orange-hover text-white font-bold tracking-wider uppercase py-4 px-8 rounded transition-all duration-200 shadow-lg text-sm cursor-pointer"
                >
                  Continue to Checkout
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CHECKOUT FORM */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <span className="text-orange-primary text-xs font-bold uppercase tracking-wider block mb-1">
                  Step 4 of 4
                </span>
                <h2 className="text-2xl font-black uppercase text-white tracking-wide">
                  PERSONAL INFORMATION
                </h2>
              </div>

              <form onSubmit={handleCompleteBooking} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="first" className="text-xs font-bold uppercase text-white/80">First Name</label>
                    <input
                      type="text"
                      id="first"
                      required
                      placeholder="John"
                      value={personalInfo.firstName}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, firstName: e.target.value })}
                      className="bg-neutral-900 border border-white/10 rounded px-4 py-3.5 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                    />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="last" className="text-xs font-bold uppercase text-white/80">Last Name</label>
                    <input
                      type="text"
                      id="last"
                      required
                      placeholder="Doe"
                      value={personalInfo.lastName}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, lastName: e.target.value })}
                      className="bg-neutral-900 border border-white/10 rounded px-4 py-3.5 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="emailCheckout" className="text-xs font-bold uppercase text-white/80">Email Address</label>
                  <input
                    type="email"
                    id="emailCheckout"
                    required
                    placeholder="john@example.com"
                    value={personalInfo.email}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                    className="bg-neutral-900 border border-white/10 rounded px-4 py-3.5 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                  />
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="phoneCheckout" className="text-xs font-bold uppercase text-white/80">Phone Number</label>
                  <input
                    type="tel"
                    id="phoneCheckout"
                    required
                    placeholder="(910) 555-0100"
                    value={personalInfo.phone}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                    className="bg-neutral-900 border border-white/10 rounded px-4 py-3.5 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                  />
                </div>

                <div className="flex items-start space-x-2 py-3 border-t border-b border-white/5 mt-4">
                  <input
                    type="checkbox"
                    id="sms"
                    checked={personalInfo.smsOptIn}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, smsOptIn: e.target.checked })}
                    className="w-4 h-4 accent-orange-primary rounded border-white/15 mt-0.5 cursor-pointer"
                  />
                  <label htmlFor="sms" className="text-xs text-muted-text leading-relaxed cursor-pointer">
                    I agree to receive SMS updates from Titan Dumpster Rentals regarding my delivery slot and dispatch updates. (Standard messaging rates may apply).
                  </label>
                </div>

                <div className="flex gap-4 pt-6">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="bg-white/5 hover:bg-white/10 text-white font-bold tracking-wider uppercase py-4 px-8 rounded border border-white/10 transition-colors text-sm cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-orange-primary hover:bg-orange-hover text-white font-bold tracking-wider uppercase py-4 px-8 rounded transition-all duration-200 shadow-lg text-sm cursor-pointer"
                  >
                    Complete Booking
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 5: SUCCESS STATE */}
          {currentStep === 5 && (
            <div className="bg-card-bg border border-white/5 rounded-xl p-8 md:p-12 text-center flex flex-col items-center space-y-6 shadow-2xl">
              <div className="w-20 h-20 rounded-full bg-orange-primary/10 border-2 border-orange-primary text-orange-primary flex items-center justify-center">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <div>
                <span className="text-orange-primary text-xs font-black uppercase tracking-wider block mb-1">
                  ORDER RESERVED
                </span>
                <h2 className="text-3xl font-black uppercase text-white tracking-wide mb-3">
                  THANK YOU FOR YOUR BOOKING!
                </h2>
                <p className="text-sm text-muted-text max-w-md mx-auto leading-relaxed">
                  Your reservation is complete. Order Number: <span className="text-white font-bold">#TT-{Math.floor(10000 + Math.random() * 90000)}</span>. A veteran dispatch driver will call you shortly to confirm the exact delivery window.
                </p>
              </div>

              <div className="w-full max-w-sm border-t border-b border-white/5 py-4 space-y-2 text-xs text-left">
                <div className="flex justify-between">
                  <span className="text-muted-text">Dumpster:</span>
                  <span className="text-white font-bold">{getDumpsterName(selectedSize)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-text">Address:</span>
                  <span className="text-white font-semibold truncate max-w-[240px]">{selectedAddress}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-text">Delivery Date:</span>
                  <span className="text-white font-bold">{isAsap ? "ASAP (Same/Next Day)" : deliveryDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-text">Base Price:</span>
                  <span className="text-orange-primary font-black">${basePrice}</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/"
                  className="bg-orange-primary hover:bg-orange-hover text-white font-bold tracking-wider uppercase py-3.5 px-8 rounded transition-all text-sm shadow-md"
                >
                  Return to Homepage
                </Link>
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Order Summary (Visible on steps 1-4) */}
        {currentStep <= 4 && (
          <div className="w-full lg:w-1/3 self-start sticky top-28">
            <div className="bg-card-bg border border-white/5 p-6 rounded-xl shadow-xl space-y-6">
              <h3 className="text-base font-bold text-white uppercase tracking-wider border-b border-white/5 pb-4">
                Order Summary
              </h3>

              <div className="flex items-center space-x-3 pb-4 border-b border-white/5">
                <div className="relative w-14 h-14 bg-neutral-900 rounded border border-white/5 overflow-hidden shrink-0">
                  <Image src={getDumpsterImage(selectedSize)} alt={selectedSize} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{getDumpsterName(selectedSize)}</h4>
                  <p className="text-[10px] text-muted-text uppercase tracking-wider">{material} material</p>
                </div>
              </div>

              <div className="space-y-3 text-xs border-b border-white/5 pb-4">
                <div className="flex justify-between">
                  <span className="text-muted-text">Delivery:</span>
                  <span className="text-white font-semibold truncate max-w-[180px]">
                    {selectedAddress || "Not specified"}
                  </span>
                </div>
                {selectedSize !== "load-go" && (
                  <div className="flex justify-between">
                    <span className="text-muted-text">Rental Duration:</span>
                    <span className="text-white font-semibold">{durationDays} Days</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-text">Drop Off Date:</span>
                  <span className="text-white font-semibold">
                    {isAsap ? "ASAP" : deliveryDate || "Not selected"}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-2">
                <span className="text-sm font-bold text-white">Estimated Total</span>
                <span className="text-2xl font-black text-orange-primary">${basePrice}</span>
              </div>

              <div className="text-[10px] text-muted-text leading-relaxed border-t border-white/5 pt-4">
                * Final pricing includes local drop-off, pickup, driveway-protection boards, and specified tonnage limits. No hidden fees.
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function Cart() {
  return (
    <Suspense fallback={
      <div className="min-h-[500px] flex items-center justify-center text-white bg-background">
        <div className="flex flex-col items-center space-y-4">
          <span className="w-12 h-12 rounded-full border-4 border-orange-primary border-t-transparent animate-spin"></span>
          <span className="text-sm font-bold uppercase tracking-wider text-muted-text">Loading cart details...</span>
        </div>
      </div>
    }>
      <CartContent />
    </Suspense>
  );
}
