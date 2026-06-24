'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function AboutPage() {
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

  return (
    <div className="bg-black text-white w-full py-24 select-none">
      <div className="content-wrapper">
        
        {/* Header */}
        <div className="mb-20 fade-up-entry">
          <span className="label-eyebrow block mb-2">mission</span>
          <h1 className="display-heading-section text-white mb-6">THE PROBLEM WE ARE SOLVING</h1>
          <p className="font-sans text-[16px] text-text-muted leading-relaxed max-w-[600px]">
            India currently has over 50 million pending court cases. Our goal is to empower small practice lawyers and litigants who navigate this system alone.
          </p>
        </div>

        {/* Story Section (2 column split) */}
        <div className="flex flex-col md:flex-row items-stretch gap-16 mb-20 fade-up-entry">
          
          <div className="w-full md:w-[50%] flex flex-col gap-6 font-sans text-[15px] text-text-muted leading-relaxed justify-between">
            <div className="flex flex-col gap-6">
              <h3 className="font-display text-[22px] font-bold text-white uppercase tracking-tight">
                LITIGATION WITHOUT ACCESS IS INJUSTICE.
              </h3>
              <p>
                Every day, thousands of ordinary citizens fail to appear in court because they were unaware of their scheduled dates. Small lawyers spend hours manually auditing handwritten registry logs instead of analyzing law.
              </p>
              <p>
                We built CaseWatch because institutional legal technology has ignored the grassroots. We compile records, format document lists, and translate complicated orders into clean plain language.
              </p>
            </div>
            <div className="mt-8">
              <Link href="/contact" className="btn-pill-cta">
                CONTACT THE TEAM
              </Link>
            </div>
          </div>

          {/* CSS Gradient Placeholder instead of external image */}
          <div className="w-full md:w-[50%] relative min-h-[350px] border border-border">
            <div className="placeholder-portrait"></div>
          </div>

        </div>

      </div>
    </div>
  );
}
