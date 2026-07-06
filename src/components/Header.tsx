"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <svg
            className="w-9 h-9 text-orange-primary transition-transform group-hover:scale-110"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M3 7h18l-2 9H5L3 7z"
              fill="currentColor"
              fillOpacity="0.15"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7v9M12 7v9M16 7v9M2 7h20"
            />
            <circle cx="6" cy="19" r="1.5" fill="currentColor" />
            <circle cx="18" cy="19" r="1.5" fill="currentColor" />
          </svg>
          <span className="font-bold text-xl tracking-wider text-white">
            TITAN <span className="text-orange-primary">DUMPSTERS</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          <Link href="/" className="text-sm font-medium text-white/80 hover:text-orange-primary transition-colors">
            Home
          </Link>
          <Link href="/#pricing" className="text-sm font-medium text-white/80 hover:text-orange-primary transition-colors">
            Dumpsters
          </Link>
          <Link href="/service-area/onslow-county-nc/jacksonville" className="text-sm font-medium text-white/80 hover:text-orange-primary transition-colors">
            Jacksonville, NC
          </Link>
          <Link href="/#what-we-take" className="text-sm font-medium text-white/80 hover:text-orange-primary transition-colors">
            What We Take
          </Link>
          <Link href="/#reviews" className="text-sm font-medium text-white/80 hover:text-orange-primary transition-colors">
            Our Reviews
          </Link>
          <Link href="/about" className="text-sm font-medium text-white/80 hover:text-orange-primary transition-colors">
            About
          </Link>
          <Link href="/contact-us" className="text-sm font-medium text-white/80 hover:text-orange-primary transition-colors">
            Contact Us
          </Link>
        </nav>

        {/* Desktop CTA & Contact */}
        <div className="hidden lg:flex items-center space-x-6">
          <a
            href="tel:9105550199"
            className="flex items-center space-x-2 text-white/95 hover:text-orange-primary transition-colors"
          >
            <svg
              className="w-4 h-4 text-orange-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className="font-semibold text-sm">(910) 555-0199</span>
          </a>
          <Link
            href="/cart"
            className="bg-orange-primary hover:bg-orange-hover text-white text-sm font-bold tracking-wide uppercase px-5 py-2.5 rounded transition-all duration-200 shadow-lg shadow-orange-primary/20"
          >
            Rent A Dumpster
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white hover:text-orange-primary transition-colors focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[73px] bg-background z-40 border-t border-white/5 animate-fade-in">
          <nav className="flex flex-col space-y-6 p-6 h-full bg-background">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-white/80 hover:text-orange-primary transition-colors border-b border-white/5 pb-2"
            >
              Home
            </Link>
            <Link
              href="/#pricing"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-white/80 hover:text-orange-primary transition-colors border-b border-white/5 pb-2"
            >
              Dumpsters
            </Link>
            <Link
              href="/service-area/onslow-county-nc/jacksonville"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-white/80 hover:text-orange-primary transition-colors border-b border-white/5 pb-2"
            >
              Jacksonville, NC
            </Link>
            <Link
              href="/#what-we-take"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-white/80 hover:text-orange-primary transition-colors border-b border-white/5 pb-2"
            >
              What We Take
            </Link>
            <Link
              href="/#reviews"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-white/80 hover:text-orange-primary transition-colors border-b border-white/5 pb-2"
            >
              Our Reviews
            </Link>
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-white/80 hover:text-orange-primary transition-colors border-b border-white/5 pb-2"
            >
              About
            </Link>
            <Link
              href="/contact-us"
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-white/80 hover:text-orange-primary transition-colors border-b border-white/5 pb-2"
            >
              Contact Us
            </Link>
            
            <div className="flex flex-col space-y-4 pt-4">
              <a
                href="tel:9105550199"
                className="flex items-center space-x-2 text-white/95 hover:text-orange-primary transition-colors"
              >
                <svg
                  className="w-5 h-5 text-orange-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span className="font-semibold text-base">(910) 555-0199</span>
              </a>
              <Link
                href="/cart"
                onClick={() => setIsOpen(false)}
                className="bg-orange-primary hover:bg-orange-hover text-white text-center font-bold tracking-wide uppercase py-3 rounded transition-all duration-200 shadow-lg shadow-orange-primary/20"
              >
                Rent A Dumpster
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
