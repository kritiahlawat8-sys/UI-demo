'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('lawyer');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-black text-white w-full py-24 select-none">
      <div className="max-w-[800px] mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16">
          <span className="label-eyebrow block mb-2">contact</span>
          <h1 className="display-heading-section text-white mb-6">GET IN TOUCH</h1>
          <p className="font-sans text-[16px] text-text-muted leading-relaxed">
            Have questions about alert integration, court coverage, or custom features for bar associations? Message our team directly.
          </p>
        </div>

        {submitted ? (
          <div className="border border-border p-8 bg-surface text-center flex flex-col items-center gap-6">
            <h3 className="font-display text-[22px] font-bold text-white uppercase tracking-tight">
              THANK YOU. MESSAGE RECEIVED.
            </h3>
            <p className="font-sans text-[14px] text-text-muted max-w-[480px]">
              We will review your request and contact you via email within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            
            {/* Input Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="label-eyebrow text-text-dim">FULL NAME *</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-black border border-border h-12 px-4 font-sans text-[15px] outline-none focus:border-white transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="label-eyebrow text-text-dim">EMAIL ADDRESS *</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black border border-border h-12 px-4 font-sans text-[15px] outline-none focus:border-white transition-colors"
                />
              </div>
            </div>

            {/* Select Input */}
            <div className="flex flex-col gap-2">
              <label className="label-eyebrow text-text-dim">I AM A *</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-black border border-border h-12 px-4 font-sans text-[15px] outline-none focus:border-white transition-colors cursor-pointer text-white"
              >
                <option value="lawyer">Lawyer (managing active cases)</option>
                <option value="litigant">Litigant (tracking personal case)</option>
                <option value="firm">Law Firm / Institution</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Textarea */}
            <div className="flex flex-col gap-2">
              <label className="label-eyebrow text-text-dim">MESSAGE</label>
              <textarea 
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="bg-black border border-border p-4 font-sans text-[15px] outline-none focus:border-white transition-colors resize-none"
              ></textarea>
            </div>

            {/* Submit */}
            <div>
              <button type="submit" className="btn-pill-cta">
                SEND MESSAGE
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
