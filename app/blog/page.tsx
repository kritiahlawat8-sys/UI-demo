'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function BlogPage() {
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

  const blogs = [
    { num: "001", cat: "THE BACKLOG", title: "50.6 MILLION CASES. ONE REGISTER. NO ALERTS.", author: "CaseWatch Team" },
    { num: "002", cat: "LEGAL TECH", title: "WHY INDIA'S SMALL LAWYERS DESERVE BETTER TOOLS", author: "CaseWatch Team" },
    { num: "003", cat: "ACCESS TO JUSTICE", title: "THE HEARING YOU MISSED COULD HAVE CHANGED EVERYTHING.", author: "CaseWatch Team" }
  ];

  return (
    <div className="bg-black text-white w-full py-24 select-none">
      <div className="content-wrapper">
        
        {/* Header */}
        <div className="mb-20 fade-up-entry">
          <span className="label-eyebrow block mb-2">journal</span>
          <h1 className="display-heading-section text-white mb-6">LATEST THINKING</h1>
          <p className="font-sans text-[16px] text-text-muted leading-relaxed max-w-[600px]">
            Analysis and reports detailing the scale of India's judicial backlog, access obstacles, and tech-driven legal solutions.
          </p>
        </div>

        {/* Grid of posts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-border pt-16 fade-up-entry">
          {blogs.map((post) => (
            <Link 
              key={post.num} 
              href={`/blog/${post.num}`}
              className="flex flex-col gap-4 group cursor-pointer"
            >
              
              {/* Header */}
              <div className="flex justify-between items-center text-[11px] font-sans font-medium text-text-muted uppercase tracking-wider">
                <span>{post.author}</span>
                <span>{post.cat}</span>
              </div>

              {/* Photo Frame Placeholder */}
              <div className="aspect-[3/4] relative overflow-hidden grayscale border border-border">
                <div className="placeholder-portrait"></div>
              </div>

              {/* Title & Index */}
              <div className="flex flex-col gap-2">
                <h4 className="font-display text-[18px] font-bold text-white uppercase tracking-tight leading-[1.3] group-hover:text-text-muted transition-colors">
                  {post.title}
                </h4>
                <span className="mono-num">{post.num}</span>
              </div>

            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
