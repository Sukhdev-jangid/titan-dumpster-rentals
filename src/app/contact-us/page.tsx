"use client";

import { useState } from "react";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "15-yard",
    city: "",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setFormSubmitted(true);
    }, 400);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "15-yard",
      city: "",
      details: "",
    });
    setFormSubmitted(false);
  };

  return (
    <div className="bg-background text-white select-none">
      {/* Page Header */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-neutral-950 border-b border-white/5 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-orange-primary text-xs md:text-sm font-bold uppercase tracking-wider block mb-3">
            GET IN TOUCH
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wide text-white">
            CONTACT TITAN DUMPSTERS
          </h1>
          <p className="text-sm md:text-base text-muted-text mt-4 max-w-xl mx-auto leading-relaxed">
            Have questions about sizes, weight limits, or local permits? Reach out directly. Our veteran team is here to assist.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          {/* Left Column - Details */}
          <div className="w-full lg:w-1/2 flex flex-col space-y-8">
            <div>
              <span className="text-orange-primary text-xs font-bold uppercase tracking-wider block mb-2">
                REACH US DIRECTLY
              </span>
              <h2 className="text-3xl font-black uppercase text-white tracking-wide">
                DISPATCH & SUPPORT
              </h2>
            </div>

            <p className="text-sm text-muted-text leading-relaxed">
              We operate 6 days a week out of Jacksonville, NC. Our delivery trucks service a 50-mile radius spanning Onslow County and neighbouring areas. Whether you are a homeowner cleaning out a garage, or a contractor running a commercial job site, we offer fast delivery and transparent rates.
            </p>

            <div className="space-y-6 pt-4 border-t border-white/5">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-orange-primary/10 text-orange-primary flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white uppercase tracking-wider">Phone Support</h3>
                  <a href="tel:9105550199" className="text-orange-primary font-bold text-lg hover:underline">
                    (910) 555-0199
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-orange-primary/10 text-orange-primary flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white uppercase tracking-wider">Email Address</h3>
                  <a href="mailto:info@titandumsterrentals.com" className="text-muted-text hover:text-white transition-colors">
                    info@titandumsterrentals.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-orange-primary/10 text-orange-primary flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white uppercase tracking-wider">Office Location</h3>
                  <p className="text-muted-text">Jacksonville, NC (Onslow County)</p>
                </div>
              </div>
            </div>

            {/* Business Hours Table */}
            <div className="bg-card-bg border border-white/5 rounded-lg p-6 pt-4 mt-8">
              <h3 className="font-bold text-white uppercase tracking-wider text-sm mb-4">Business Hours</h3>
              <div className="space-y-2.5 text-sm text-white/80">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-muted-text">Monday - Friday:</span>
                  <span className="font-semibold text-white">7:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-muted-text">Saturday:</span>
                  <span className="font-semibold text-white">7:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-muted-text">Sunday:</span>
                  <span className="text-orange-primary font-bold">CLOSED</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="w-full lg:w-1/2">
            <div className="bg-card-bg border border-white/5 p-8 rounded-xl shadow-2xl relative overflow-hidden">
              {formSubmitted ? (
                /* Success Message */
                <div className="text-center py-16 flex flex-col items-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-orange-primary/10 border-2 border-orange-primary text-orange-primary flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-wide mb-2">Quote Request Sent!</h3>
                    <p className="text-sm text-muted-text max-w-sm mx-auto leading-relaxed">
                      Thank you. Our veteran dispatchers are reviewing your request. We will contact you at the phone number provided within 1 hour.
                    </p>
                  </div>
                  <button
                    onClick={handleReset}
                    className="bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider py-2.5 px-6 rounded border border-white/10 transition-colors cursor-pointer"
                  >
                    Submit Another Quote
                  </button>
                </div>
              ) : (
                /* The Form */
                <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
                  <div className="mb-2">
                    <span className="text-orange-primary text-xs font-bold uppercase tracking-wider block mb-1">
                      GET AN ESTIMATE
                    </span>
                    <h3 className="text-2xl font-black text-white uppercase tracking-wide">
                      REQUEST A FREE QUOTE
                    </h3>
                  </div>

                  {/* Name */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold uppercase text-white/80">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                    />
                  </div>

                  {/* Phone & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-bold uppercase text-white/80">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        placeholder="(910) 555-0100"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                      />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold uppercase text-white/80">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                      />
                    </div>
                  </div>

                  {/* Service Needed */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="service" className="text-xs font-bold uppercase text-white/80">
                      Service Needed
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors cursor-pointer"
                    >
                      <option value="15-yard">15 Yard Dumpster Rental</option>
                      <option value="20-yard">20 Yard Dumpster Rental</option>
                      <option value="load-go">Load & Go (Full Service)</option>
                      <option value="other">Other Junk Hauling</option>
                    </select>
                  </div>

                  {/* Delivery City */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="city" className="text-xs font-bold uppercase text-white/80">
                      Delivery City / Town
                    </label>
                    <input
                      type="text"
                      id="city"
                      required
                      placeholder="e.g. Jacksonville, Richlands, Hubert"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20"
                    />
                  </div>

                  {/* Project Details */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="details" className="text-xs font-bold uppercase text-white/80">
                      Project Details
                    </label>
                    <textarea
                      id="details"
                      rows={4}
                      placeholder="Tell us what you are hauling, approximate weight/volume, and preferred drop-off date."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="bg-neutral-900 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-primary transition-colors placeholder:text-white/20 resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-orange-primary hover:bg-orange-hover text-white text-center font-bold tracking-wider uppercase py-4 rounded transition-all duration-200 shadow-lg shadow-orange-primary/20 text-sm mt-2 cursor-pointer"
                  >
                    Get My Free Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
