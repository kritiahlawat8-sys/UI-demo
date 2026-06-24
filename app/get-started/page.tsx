'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function GetStartedPage() {
  const [step, setStep] = useState(1);
  const [caseNo, setCaseNo] = useState('');
  const [court, setCourt] = useState('Pune District Court');
  const [contactNo, setContactNo] = useState('');
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState('whatsapp');

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="bg-black text-white w-full py-24 select-none">
      <div className="max-w-[600px] mx-auto px-6">
        
        {/* Onboarding steps tracker */}
        <div className="flex justify-between items-center mb-16 border-b border-border pb-6">
          <span className="label-eyebrow block">setup wizard</span>
          <span className="mono-num text-white">STEP {step} / 3</span>
        </div>

        {step === 1 && (
          <form onSubmit={handleNext} className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-[24px] font-bold text-white uppercase tracking-tight leading-tight">
                ENTER YOUR PRIMARY LITIGATION DETAILS
              </h2>
              <p className="font-sans text-[14px] text-text-muted leading-relaxed">
                Provide an active case number or registry ID to initialize index scraping.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="label-eyebrow text-text-dim">CASE NUMBER *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. W.P.(C) No. 123/2024"
                  value={caseNo}
                  onChange={(e) => setCaseNo(e.target.value)}
                  className="bg-black border border-border h-12 px-4 font-sans text-[15px] outline-none focus:border-white transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="label-eyebrow text-text-dim">COURT / BENCH *</label>
                <select 
                  value={court}
                  onChange={(e) => setCourt(e.target.value)}
                  className="bg-black border border-border h-12 px-4 font-sans text-[15px] outline-none focus:border-white transition-colors cursor-pointer text-white"
                >
                  <option value="Supreme Court of India">Supreme Court of India</option>
                  <option value="High Court of Delhi">High Court of Delhi</option>
                  <option value="High Court of Mumbai">High Court of Mumbai</option>
                  <option value="Pune District Court">Pune District Court</option>
                  <option value="District Court Pune">District Court Pune</option>
                  <option value="Lucknow Bench">Lucknow Bench</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <button type="submit" className="btn-pill-cta w-full">
                CONTINUE SETUP
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleNext} className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-[24px] font-bold text-white uppercase tracking-tight leading-tight">
                SET UP ALERT DESTINATIONS
              </h2>
              <p className="font-sans text-[14px] text-text-muted leading-relaxed">
                Where should CaseWatch route automatic listings, date alerts, and document lists?
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="label-eyebrow text-text-dim">MOBILE NUMBER (FOR SMS/WHATSAPP) *</label>
                <input 
                  type="tel" 
                  required
                  placeholder="e.g. +91 99999 99999"
                  value={contactNo}
                  onChange={(e) => setContactNo(e.target.value)}
                  className="bg-black border border-border h-12 px-4 font-sans text-[15px] outline-none focus:border-white transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="label-eyebrow text-text-dim">EMAIL ADDRESS</label>
                <input 
                  type="email" 
                  placeholder="e.g. counsel@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black border border-border h-12 px-4 font-sans text-[15px] outline-none focus:border-white transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="label-eyebrow text-text-dim">PRIMARY ALERT CHANNEL</label>
                <div className="flex gap-4">
                  {['whatsapp', 'sms', 'email'].map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setMethod(ch)}
                      className={`flex-1 border h-12 font-sans text-[13px] uppercase tracking-wider transition-colors cursor-pointer ${
                        method === ch ? 'border-white text-white' : 'border-border text-text-muted'
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-4">
              <button type="button" onClick={handlePrev} className="border border-border text-white rounded-full px-6 py-3 cursor-pointer hover:border-white transition-colors">
                BACK
              </button>
              <button type="submit" className="btn-pill-cta flex-grow">
                CONTINUE SETUP
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4 text-center">
              <h2 className="font-display text-[28px] font-bold text-white uppercase tracking-tight leading-tight">
                CASEWATCH INTEGRATION CONFIRMED
              </h2>
              <p className="font-sans text-[14px] text-text-muted leading-relaxed max-w-[480px] mx-auto">
                Case indexer has successfully queued your tracking request. Alerts will launch shortly.
              </p>
            </div>

            <div className="border border-border p-6 bg-surface flex flex-col gap-4 font-sans text-[14px]">
              <div className="flex justify-between">
                <span className="text-text-muted">CASE ID:</span>
                <span className="text-white font-medium">{caseNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">BENCH:</span>
                <span className="text-white font-medium">{court}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">ALERTS DESTINATION:</span>
                <span className="text-white font-medium uppercase">{method} ({contactNo || email})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">REGISTRY INDEX STATUS:</span>
                <span className="text-white font-medium">INDEXING QUEUED</span>
              </div>
            </div>

            <div className="flex justify-center mt-4">
              <Link href="/" className="btn-pill-cta">
                RETURN TO DASHBOARD
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
