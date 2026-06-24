'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function FeaturesPage() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.fade-up-entry');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const featureDetails = [
    {
      num: "01",
      title: "HEARING DATE TRACKING & AUTOMATED ALERTS",
      tagline: "KNOW WHEN TO SHOW UP, EVERY TIME.",
      desc: "Our surgical polling engine monitors 3,000+ establishments. When a court listing updates, we alert you via WhatsApp, SMS, and Email immediately. Zero delay, zero missed hearings."
    },
    {
      num: "02",
      title: "HEARING SUMMARIES & DISPOSITION INSIGHTS",
      tagline: "SEE TRANSCRIBED HIGHLIGHTS OF WHAT HAPPENED.",
      desc: "Missing court doesn't mean missing context. CaseWatch synthesizes long PDF orders and clerk proceedings into simple, actionable summaries, outlining next steps, orders reserved, and key directives."
    },
    {
      num: "03",
      title: "INTELLIGENT DOCUMENT CHECKLISTS",
      tagline: "PREPARE YOUR PAPERS BEFORE THE DAY BEGINS.",
      desc: "Based on previous proceedings and upcoming hearing categories, CaseWatch generates a strict list of checklists. Learn exactly what applications, affidavits, and evidence files are required."
    }
  ];

  return (
    <div className="bg-black text-white w-full py-24 select-none">
      <div className="content-wrapper">
        
        {/* Header */}
        <div className="mb-20 fade-up-entry">
          <span className="label-eyebrow block mb-2">features</span>
          <h1 className="display-heading-section text-white mb-6">PRODUCT CAPABILITIES</h1>
          <p className="font-sans text-[16px] text-text-muted leading-relaxed max-w-[600px]">
            Engineered to bridge the gap between complex legal registries and the lawyers and litigants managing active matters.
          </p>
        </div>

        {/* Detailed List */}
        <div className="flex flex-col gap-24">
          {featureDetails.map((feat) => (
            <div key={feat.num} className="border-t border-border pt-12 flex flex-col md:flex-row justify-between gap-12 fade-up-entry">
              
              {/* Left Column (50%) */}
              <div className="w-full md:w-[50%] flex flex-col items-start justify-between">
                <div className="flex flex-col gap-6">
                  <span className="mono-num">{feat.num}</span>
                  <h2 className="font-display text-[28px] md:text-[36px] font-bold text-white uppercase tracking-tight leading-tight">
                    {feat.title}
                  </h2>
                  <span className="font-sans text-[13px] uppercase tracking-wider text-text-muted">
                    {feat.tagline}
                  </span>
                  <p className="font-sans text-[15px] text-text-muted leading-relaxed max-w-[480px] mt-2">
                    {feat.desc}
                  </p>
                </div>
                <div className="mt-8">
                  <Link href="/get-started" className="btn-pill-cta">
                    ACTIVATE FEATURE
                  </Link>
                </div>
              </div>

              {/* Right Column (45%) — CSS Placeholder */}
              <div className="w-full md:w-[45%] relative aspect-[4/3] border border-border">
                <div className="placeholder-portrait"></div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
