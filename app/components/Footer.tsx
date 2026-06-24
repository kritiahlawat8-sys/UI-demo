'use client';

import Link from 'next/link';
import Marquee from './Marquee';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-transparent pt-0 pb-0 flex flex-col items-center relative z-10 w-full select-none">
      
      {/* Top Row Marquee Ticker */}
      <div className="w-full">
        <Marquee text="NEVER MISS A HEARING DATE AGAIN. · KNOW YOUR DOCUMENTS. · KNOW WHAT HAPPENED. · CASEWATCH. ·" />
      </div>

      {/* Central Section */}
      <div className="w-full max-w-[1320px] px-6 md:px-12 py-16 flex flex-col items-center text-center">
        
        {/* Tagline */}
        <span className="font-sans text-[13px] tracking-[0.06em] text-text-muted uppercase mb-8">
          TRACK HEARINGS. KNOW YOUR DATES. NEVER MISS A COURT DAY.
        </span>

        {/* Giant Centered casewatch Title */}
        <h2 className="font-display text-[72px] md:text-[100px] font-extrabold text-white lowercase tracking-[-0.04em] mb-12">
          casewatch
        </h2>

        <div className="w-full h-[1px] bg-border mb-12"></div>

        {/* 3-Column Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-32 justify-center mb-12 max-w-[600px] mx-auto w-full text-center">
          
          <div className="flex flex-col gap-3">
            <Link href="/features" className="font-sans text-[13px] uppercase font-medium tracking-[0.04em] text-text-muted hover:text-white transition-colors duration-300">
              Features
            </Link>
            <Link href="/how-it-works" className="font-sans text-[13px] uppercase font-medium tracking-[0.04em] text-text-muted hover:text-white transition-colors duration-300">
              How It Works
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <Link href="/blog" className="font-sans text-[13px] uppercase font-medium tracking-[0.04em] text-text-muted hover:text-white transition-colors duration-300">
              Blog
            </Link>
            <Link href="/about" className="font-sans text-[13px] uppercase font-medium tracking-[0.04em] text-text-muted hover:text-white transition-colors duration-300">
              About Us
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <Link href="/contact" className="font-sans text-[13px] uppercase font-medium tracking-[0.04em] text-text-muted hover:text-white transition-colors duration-300">
              Contact
            </Link>
            <Link href="/get-started" className="font-sans text-[13px] uppercase font-medium tracking-[0.04em] text-text-muted hover:text-white transition-colors duration-300">
              Get Started
            </Link>
          </div>

        </div>

        <div className="w-full h-[1px] bg-border mb-8"></div>

        {/* Social Links Row */}
        <div className="flex items-center gap-6 justify-center mb-8">
          {/* X (Twitter) */}
          <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors duration-300">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors duration-300">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors duration-300">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
            </svg>
          </a>
        </div>

        <div className="w-full h-[1px] bg-border mb-6"></div>

        {/* Bottom Bar */}
        <span className="font-sans text-[11px] tracking-[0.1em] text-text-dim uppercase">
          © 2026 CASEWATCH. ALL RIGHTS RESERVED.
        </span>

      </div>

    </footer>
  );
}
