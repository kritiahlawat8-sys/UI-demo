'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Marquee from './components/Marquee';

export default function Home() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  
  // Testimonial state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // 3D Scene Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const corridorRef = useRef<HTMLDivElement>(null);
  const heroSphereRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);

  // 6 Panel Refs
  const panel1Ref = useRef<HTMLDivElement>(null);
  const panel2Ref = useRef<HTMLDivElement>(null);
  const panel3Ref = useRef<HTMLDivElement>(null);
  const panel4Ref = useRef<HTMLDivElement>(null);
  const panel5Ref = useRef<HTMLDivElement>(null);
  const panel6Ref = useRef<HTMLDivElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);

  // Mouse and Scroll tracking targets/currents for damping/inertia lerping
  const mouseTarget = useRef({ x: 0, y: 0 });
  const mouseCurrent = useRef({ x: 0, y: 0 });
  const scrollTargetZ = useRef(0);
  const scrollCurrentZ = useRef(0);

  // Floating particles
  const particles = [
    // Standard particles for hero & problem sections
    { x: -380, y: -220, z: -500 },
    { x: 410, y: 180, z: -900 },
    { x: -290, y: 280, z: -1400 },
    { x: 360, y: -190, z: -2000 },
    { x: -420, y: -120, z: -2600 },
    { x: 290, y: 240, z: -3200 },
    { x: -210, y: -240, z: -3800 },
    { x: 320, y: -90, z: -4400 },

    // Galaxy section particles (Z depth -4500 to -8500)
    { x: -550, y: -300, z: -4600, size: 1, animClass: 'float-slow', glow: false, opacity: 0.5 },
    { x: 580, y: 250, z: -4700, size: 2, animClass: 'float-medium', glow: true, opacity: 0.9 },
   
    { x: 320, y: -350, z: -4900, size: 1, animClass: 'float-fast', glow: false, opacity: 0.8 },
    
    { x: 150, y: -200, z: -5100, size: 3, animClass: 'float-slow', glow: true, opacity: 1.0 },
    { x: -100, y: 380, z: -5200, size: 1, animClass: 'float-fast', glow: false, opacity: 0.9 },
    { x: 480, y: -150, z: -5300, size: 2, animClass: 'float-slow', glow: true, opacity: 0.95 },
    { x: -300, y: -280, z: -5400, size: 3, animClass: 'float-medium', glow: false, opacity: 0.7 },
    { x: 250, y: 330, z: -5500, size: 1, animClass: 'float-slow', glow: false, opacity: 0.4 },
    
    { x: 380, y: -100, z: -5700, size: 3, animClass: 'float-medium', glow: true, opacity: 1.0 },
    { x: -120, y: -390, z: -5800, size: 1, animClass: 'float-slow', glow: false, opacity: 0.8 },
    { x: 510, y: 120, z: -5900, size: 2, animClass: 'float-slow', glow: true, opacity: 0.95 },
    { x: -400, y: 300, z: -6000, size: 3, animClass: 'float-medium', glow: false, opacity: 0.6 },
    { x: 220, y: -320, z: -6100, size: 1, animClass: 'float-fast', glow: false, opacity: 0.5 },
    
    { x: 450, y: -250, z: -6300, size: 3, animClass: 'float-medium', glow: true, opacity: 1.0 },
    { x: -500, y: -150, z: -6400, size: 1, animClass: 'float-slow', glow: false, opacity: 0.9 },
   
    { x: -150, y: -350, z: -6600, size: 3, animClass: 'float-medium', glow: true, opacity: 0.9 },
    { x: 390, y: 220, z: -6700, size: 1, animClass: 'float-slow', glow: false, opacity: 0.8 },
    
    { x: 280, y: 260, z: -6900, size: 3, animClass: 'float-slow', glow: true, opacity: 1.0 },
    { x: -520, y: 350, z: -7000, size: 1, animClass: 'float-medium', glow: false, opacity: 0.6 },
    
    { x: -220, y: -260, z: -7200, size: 3, animClass: 'float-medium', glow: true, opacity: 1.0 },
    { x: 310, y: 190, z: -7300, size: 1, animClass: 'float-fast', glow: false, opacity: 0.8 },
    { x: -480, y: -380, z: -7400, size: 2, animClass: 'float-slow', glow: true, opacity: 0.9 },
    { x: 190, y: -150, z: -7500, size: 3, animClass: 'float-medium', glow: false, opacity: 0.7 },
    { x: -360, y: 240, z: -7600, size: 1, animClass: 'float-slow', glow: false, opacity: 0.4 },
    { x: 540, y: -290, z: -7700, size: 2, animClass: 'float-fast', glow: true, opacity: 0.95 },
    { x: -160, y: 310, z: -7800, size: 3, animClass: 'float-slow', glow: true, opacity: 1.0 },
    { x: 490, y: 160, z: -7900, size: 1, animClass: 'float-medium', glow: false, opacity: 0.8 },
    { x: -400, y: -180, z: -8000, size: 2, animClass: 'float-slow', glow: true, opacity: 0.9 },
    { x: 350, y: 150, z: -8100, size: 3, animClass: 'float-medium', glow: false, opacity: 0.6 },
    { x: -290, y: -300, z: -8200, size: 1, animClass: 'float-fast', glow: false, opacity: 0.5 },
    { x: 570, y: -120, z: -8300, size: 2, animClass: 'float-slow', glow: true, opacity: 0.9 },
    { x: -110, y: 270, z: -8400, size: 3, animClass: 'float-medium', glow: true, opacity: 1.0 },
    { x: 430, y: 330, z: -8500, size: 1, animClass: 'float-slow', glow: false, opacity: 0.9 },
  ];

  // Mousemove listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseTarget.current.x = (e.clientX / window.innerWidth) - 0.5;
      mouseTarget.current.y = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for feature cards
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const index = parseInt(id.replace('card-trigger-', ''));
          const cardEls = document.querySelectorAll(`.panel-card-${index}`);
          cardEls.forEach((el) => {
            el.classList.add('visible');
          });
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('[id^="card-trigger-"]');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Scroll listener specifically for the sticky section depth control
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalHeight = rect.height - window.innerHeight;
      
      const scrolled = -rect.top;
      let progress = scrolled / totalHeight;
      progress = Math.max(0, Math.min(1, progress));
      
      // Total travel depth down the Z corridor (from 0 to 6000px)
      scrollTargetZ.current = progress * 6000;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation frame loop for smooth inertia
  useEffect(() => {
    let animFrameId: number;

    const updateScene = () => {
      // Lerp mouse tilting angles
      mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * 0.06;
      mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * 0.06;

      // Lerp Z depth camera travel
      scrollCurrentZ.current += (scrollTargetZ.current - scrollCurrentZ.current) * 0.06;

      // Apply perspective tilts and camera translation to the 3D scene
      if (corridorRef.current) {
        corridorRef.current.style.transform = `
          rotateY(${mouseCurrent.current.x * 12}deg)
          rotateX(${-mouseCurrent.current.y * 12}deg)
          translateZ(${scrollCurrentZ.current}px)
        `;
      }

      // Fade out the Hero contents as camera moves deep past them
      const heroOpacity = Math.max(0, 1 - (scrollCurrentZ.current / 500));
      if (heroTextRef.current) {
        heroTextRef.current.style.opacity = `${heroOpacity}`;
        heroTextRef.current.style.transform = `translateZ(40px) scale(${1 + (scrollCurrentZ.current / 1500)})`;
      }
      if (heroSphereRef.current) {
        heroSphereRef.current.style.opacity = `${heroOpacity}`;
        heroSphereRef.current.style.transform = `translateZ(-50px) scale(${1 + (scrollCurrentZ.current / 2000)})`;
      }

      // Configure the Z depth layout for the 6 interactive panels
      const panels = [
        { ref: panel1Ref, z: -900, xOffset: '-300px', yOffset: '-30px' },
        { ref: panel2Ref, z: -1700, xOffset: '300px', yOffset: '30px' },
        { ref: panel3Ref, z: -2500, xOffset: '-300px', yOffset: '-20px' },
        { ref: panel4Ref, z: -3300, xOffset: '300px', yOffset: '40px' },
        { ref: panel5Ref, z: -4100, xOffset: '0px', yOffset: '0px' },
        { ref: panel6Ref, z: -4900, xOffset: '0px', yOffset: '0px' },
      ];

      // Render styles dynamically based on distance to camera lens
      panels.forEach((p) => {
        if (!p.ref.current) return;

        const localZ = p.z + scrollCurrentZ.current;

        let opacity = 0;
        let scale = 0.8;
        let blur = 15;
        let pointerEvents = 'none';

        if (localZ < -600) {
          // Beyond visible distance
          opacity = 0;
          scale = 0.8;
          blur = 15;
        } else if (localZ >= -600 && localZ < -200) {
          // Fading in
          const pct = (localZ + 600) / 400; // 0 to 1
          opacity = pct;
          scale = 0.8 + pct * 0.2; // 0.8 to 1.0
          blur = 15 - pct * 15;
        } else if (localZ >= -200 && localZ <= 100) {
          // Focal focus area
          opacity = 1;
          scale = 1.0;
          blur = 0;
          pointerEvents = 'auto';
        } else if (localZ > 100 && localZ <= 400) {
          // Fading out as it flies past lens
          const pct = (localZ - 100) / 300;
          opacity = 1 - pct;
          scale = 1.0 + pct * 0.15;
          blur = pct * 8;
        } else {
          // Past the camera viewport
          opacity = 0;
          scale = 1.15;
          blur = 8;
        }

        p.ref.current.style.opacity = `${opacity}`;
        p.ref.current.style.filter = blur > 0 ? `blur(${blur}px)` : 'none';
        p.ref.current.style.transform = `
          translate3d(${p.xOffset}, ${p.yOffset}, ${p.z}px)
          scale(${scale})
        `;
        p.ref.current.style.pointerEvents = pointerEvents;
      });

      animFrameId = requestAnimationFrame(updateScene);
    };

    updateScene();

    return () => cancelAnimationFrame(animFrameId);
  }, []);

  // Parallax Scroll trigger setup for other elements if needed
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // Auto-play Testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    { 
      quote: "I used to maintain three registers by hand for 80 active matters. Now I open my phone and everything is there — dates, documents, what happened last time. I don't know how I practised without it.", 
      author: "ADV. RAMESH KULKARNI, DISTRICT COURT PUNE",
      initials: "RK"
    },
    { 
      quote: "My husband's property case has been going on for four years. We missed two hearings because nobody told us. With CaseWatch, we get alerts three days before. We haven't missed one since.", 
      author: "SUNITA DEVI, LITIGANT, LUCKNOW",
      initials: "SD"
    },
    { 
      quote: "The judges ask why you don't have the right documents. They don't care that nobody told you. CaseWatch tells you. That alone changed how I prepare for every hearing.", 
      author: "ADV. FARAH SHEIKH, HIGH COURT PRIVY COUNCIL",
      initials: "FS"
    }
  ];

  const blogs = [
    { num: "001", cat: "THE BACKLOG", title: "50.6 MILLION CASES. ONE REGISTER. NO ALERTS.", author: "CaseWatch Team" },
    { num: "002", cat: "LEGAL TECH", title: "WHY INDIA'S SMALL LAWYERS DESERVE BETTER TOOLS", author: "CaseWatch Team" },
    { num: "003", cat: "ACCESS TO JUSTICE", title: "THE HEARING YOU MISSED COULD HAVE CHANGED EVERYTHING.", author: "CaseWatch Team" }
  ];

  const clientLogos = [
    "PUNE DISTRICT COURT", "LUCKNOW BENCH", "MUMBAI HIGH COURT", 
    "DELHI DISTRICT BAR", "ALLAHABAD HIGH COURT", "KARNATAKA BAR"
  ];

  return (
    <div ref={wrapperRef} className="bg-[#0A0A0A] text-white w-full">
      {/* Dynamic CSS styles scoping */}
      <style dangerouslySetInnerHTML={{__html: `
        .classified-system-frame {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          perspective: 1000px;
          background: #0A0A0A;
          transform-style: preserve-3d;
          z-index: 0;
        }

        .digital-grid-background {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
          background-size: 80px 80px;
          background-position: center center;
          pointer-events: none;
          z-index: 1;
        }

        .camera-scene-3d {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          transform-style: preserve-3d;
          display: flex;
          justify-content: center;
          align-items: center;
          will-change: transform;
        }

        /* 3D Legal data sphere */
        .data-sphere-3d {
          position: absolute;
          width: 460px;
          height: 460px;
          transform-style: preserve-3d;
          animation: spin-data-sphere 35s linear infinite;
          z-index: 2;
        }

        @keyframes spin-data-sphere {
          from { transform: translateZ(-50px) rotateX(15deg) rotateY(0deg); }
          to { transform: translateZ(-50px) rotateX(15deg) rotateY(360deg); }
        }

        .sphere-concentric-ring {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: 1px dashed rgba(197, 160, 89, 0.15);
          border-radius: 50%;
        }

        .ring-x { transform: rotateX(90deg); }
        .ring-y { transform: rotateY(90deg); border-color: rgba(255,255,255,0.04); }
        .ring-diag { transform: rotateX(45deg) rotateY(45deg); }

        .orbiting-data-node {
          position: absolute;
          background: rgba(10, 10, 10, 0.7);
          border: 1px solid rgba(197, 160, 89, 0.25);
          backdrop-filter: blur(12px);
          padding: 6px 12px;
          border-radius: 8px;
          color: #ffffff;
          font-family: monospace;
          font-size: 8.5px;
          letter-spacing: 0.1em;
          white-space: nowrap;
          box-shadow: 0 10px 30px rgba(0,0,0,0.6);
        }

        .node-1 { transform: rotateY(0deg) translateZ(250px) rotateY(0deg); }
        .node-2 { transform: rotateY(120deg) translateZ(250px) rotateY(-120deg); }
        .node-3 { transform: rotateY(240deg) translateZ(250px) rotateY(-240deg); }

        /* Muted Gold Particles */
        .gold-drift-particle {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #c5a059;
          box-shadow: 0 0 10px #c5a059, 0 0 20px #c5a059;
        }

        .float-slow {
          animation: floatSlow 8s ease-in-out infinite alternate;
        }
        .float-medium {
          animation: floatMedium 5s ease-in-out infinite alternate;
        }
        .float-fast {
          animation: floatFast 3s ease-in-out infinite alternate;
        }

        @keyframes floatSlow {
          from { transform: translate(0, 0); }
          to { transform: translate(15px, -15px); }
        }
        @keyframes floatMedium {
          from { transform: translate(0, 0); }
          to { transform: translate(-25px, 20px); }
        }
        @keyframes floatFast {
          from { transform: translate(0, 0); }
          to { transform: translate(30px, -30px); }
        }

        /* Glass HUD Control Telemetry */
        .glass-hud-panel {
          border: 1px solid rgba(255, 255, 255, 0.04);
          background: rgba(0, 0, 0, 0.55);
          backdrop-filter: blur(15px);
          padding: 10px 18px;
          border-radius: 8px;
          font-family: monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          color: #cbd5e1;
        }

        /* Classified glass intelligence cards */
        .intelligence-glass-card {
          width: 410px;
          height: 480px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.015) 0%, rgba(255, 255, 255, 0.005) 50%, rgba(197, 160, 89, 0.015) 100%);
          backdrop-filter: blur(30px) saturate(120%);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-top: 1px solid rgba(197, 160, 89, 0.2);
          border-left: 1px solid rgba(197, 160, 89, 0.12);
          border-radius: 20px;
          padding: 32px;
          position: absolute;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transform-style: preserve-3d;
          box-shadow: 
            0 40px 100px rgba(0, 0, 0, 0.9),
            inset 0 1px 0 rgba(255,255,255,0.05);
          overflow: hidden;
          will-change: transform, opacity, filter;
        }

        .how-it-works-text-card {
          width: 410px;
          height: 480px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transform-style: preserve-3d;
          overflow: hidden;
          will-change: transform, opacity, filter;
        }

        /* Gold corner rivets on cards */
        .rivet {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          border: 1px solid rgba(197, 160, 89, 0.35);
          background: rgba(197, 160, 89, 0.1);
        }

        /* Skeuomorphic visual modules */
        .skeuo-display-area {
          width: 100%;
          height: 120px;
          background: rgba(0,0,0,0.3);
          border: 1px solid rgba(255,255,255,0.02);
          border-radius: 12px;
          overflow: hidden;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .scanning-laser-line {
          position: absolute;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #c5a059 30%, #ffffff 50%, #c5a059 70%, transparent);
          box-shadow: 0 0 12px #c5a059;
          animation: laser-scan-loop 3.5s ease-in-out infinite;
        }

        @keyframes laser-scan-loop {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }

        /* Radar sweeps */
        .radar-sweep-module {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          border: 1px dashed rgba(197, 160, 89, 0.25);
          position: relative;
          animation: spin-radar-sweep 5s linear infinite;
        }
        .radar-sweep-module::after {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          width: 50%;
          height: 50%;
          background: conic-gradient(from 0deg, rgba(197, 160, 89, 0.2) 0%, transparent 60%);
          transform-origin: bottom left;
          border-radius: 100% 0 0 0;
        }

        @keyframes spin-radar-sweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Custom Ingest Input fields */
        .classified-input {
          width: 100%;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 8px;
          padding: 12px 16px;
          color: #ffffff;
          font-family: monospace;
          font-size: 11px;
          outline: none;
          letter-spacing: 0.05em;
          transition: border-color 0.3s ease;
        }
        .classified-input:focus {
          border-color: rgba(197, 160, 89, 0.5);
          box-shadow: 0 0 10px rgba(197, 160, 89, 0.1);
        }

        .classified-select {
          width: 100%;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 8px;
          padding: 12px 16px;
          color: #a1a1aa;
          font-family: monospace;
          font-size: 11px;
          outline: none;
          letter-spacing: 0.05em;
          cursor: pointer;
        }

        .classified-btn {
          width: 100%;
          border: 1px solid rgba(197, 160, 89, 0.3);
          background: rgba(197, 160, 89, 0.05);
          color: #ffffff;
          font-family: monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 14px;
          border-radius: 8px;
          transition: all 0.3s ease;
          cursor: pointer;
          text-align: center;
        }
        .classified-btn:hover {
          background: #c5a059;
          color: #000000;
          box-shadow: 0 0 25px rgba(197, 160, 89, 0.35);
        }

        /* Glass custom testmomials wrapper card */
        .glass-testimonial-main {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(20px);
          border-radius: 16px;
          padding: 48px;
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        .avatar-initials-blue {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, #1e3a8a, #2563eb);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-weight: 700;
          font-size: 18px;
          flex-shrink: 0;
        }

        .blue-quote-symbol {
          font-size: 80px;
          color: #2563eb;
          line-height: 1;
          font-family: serif;
          height: 40px;
          display: block;
          opacity: 0.7;
        }

        /* Bounce scroll prompt */
        .down-scroll-indicator {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-family: monospace;
          font-size: 9px;
          letter-spacing: 0.25em;
          color: #64748b;
          z-index: 25;
          animation: bounce-indicator 2s infinite alternate;
        }

        .box-header-tag {
          font-family: 'JetBrains Mono', monospace;
          font-weight: 500;
          font-size: 10px;
          color: #c5a059;
          text-transform: uppercase;
          letter-spacing: 0.15em;
        }

        .box-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 700;
          font-size: 20px;
          color: #ffffff;
          text-transform: uppercase;
          letter-spacing: -0.01em;
          line-height: 1.2;
        }

        .box-body {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 15px;
          color: #AAAAAA;
          line-height: 1.7;
          max-width: 480px;
        }

        .box-footer-text {
          font-family: 'JetBrains Mono', monospace;
          font-weight: 400;
          font-size: 11px;
          color: #555555;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .fade-up-box {
          opacity: 0;
          transform: translateY(40px);
        }

        .fade-up-box.visible {
          animation: fadeInUp 0.6s ease forwards;
        }

        .fade-up-text-line-1 {
          opacity: 0;
          transform: translateY(40px);
        }
        .fade-up-text-line-1.visible {
          animation: fadeInUp 0.6s ease forwards;
        }

        .fade-up-text-line-2 {
          opacity: 0;
          transform: translateY(40px);
        }
        .fade-up-text-line-2.visible {
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: 0.3s;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .slide-left-box-1 {
          opacity: 0;
          transform: translateX(100px);
        }
        .slide-left-box-1.visible {
          animation: slideLeft 0.6s ease forwards;
        }

        .slide-left-box-2 {
          opacity: 0;
          transform: translateX(100px);
        }
        .slide-left-box-2.visible {
          animation: slideLeft 0.6s ease forwards;
          animation-delay: 0.2s;
        }

        .slide-left-box-3 {
          opacity: 0;
          transform: translateX(100px);
        }
        .slide-left-box-3.visible {
          animation: slideLeft 0.6s ease forwards;
          animation-delay: 0.4s;
        }

        @keyframes slideLeft {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes bounce-indicator {
          from { transform: translate(-50%, 0px); }
          to { transform: translate(-50%, 8px); }
        }
      `}} />

      {/* CLASSIFIED LEGAL INTELLIGENCE 3D SYSTEM VIEWPORT */}
      <div ref={containerRef} className="relative h-[750vh] w-full bg-transparent select-none">
        
        {/* Intersection Observer Triggers */}
        <div id="card-trigger-1" className="absolute top-[17%] h-[1px] w-full pointer-events-none" />
        <div id="card-trigger-2" className="absolute top-[29%] h-[1px] w-full pointer-events-none" />
        <div id="card-trigger-3" className="absolute top-[41%] h-[1px] w-full pointer-events-none" />
        <div id="card-trigger-4" className="absolute top-[53%] h-[1px] w-full pointer-events-none" />
        <div id="card-trigger-5" className="absolute top-[65%] h-[1px] w-full pointer-events-none" />
        <div id="card-trigger-6" className="absolute top-[77%] h-[1px] w-full pointer-events-none" />

        {/* Sticky frame container locking on viewport */}
        <div className="classified-system-frame">

          {/* Holographic hud grids and lines */}
          <div className="digital-grid-background" />

          {/* HUD Status Elements Overlay */}
          <div 
            className="absolute inset-0 pointer-events-none z-30 p-10 flex flex-col justify-between transition-opacity duration-300"
            style={{ opacity: scrollProgress > 0.95 ? 0 : 1 }}
          >
            {/* Top HUD bar */}
            <div className="flex justify-between items-center w-full">
              <div className="glass-hud-panel flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c5a059] rounded-full animate-ping" />
                <span>CASEWATCH // DIGITAL COGNITIVE CORE</span>
              </div>
              <div className="glass-hud-panel hidden md:block">
                <span>INTEL-SYS READY // DEL.IN</span>
              </div>
            </div>



            {/* Right depth scroll progress tracking */}
            <div className="absolute right-10 top-1/4 flex flex-col items-end gap-1 font-mono text-[9px] text-zinc-500 uppercase">
              <span>SCAN TELEMETRY</span>
              <span className="text-[#c5a059] font-bold text-sm tracking-widest">
                {Math.round(scrollProgress * 100)}%
              </span>
              <div className="w-16 h-[2px] bg-zinc-900 mt-1 relative overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#c5a059]" 
                  style={{ width: `${scrollProgress * 100}%` }}
                />
              </div>
            </div>

            {/* Bottom HUD bar */}
            <div className="flex justify-between items-end w-full">
              <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">
                CLASSIFIED DATA CONNECTION // NJDG GATEWAY
              </div>
              <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest hidden md:block">
                SYS COORDINATES: {(scrollProgress * 6000).toFixed(0)}m // TILT MODE: ACTIVE
              </div>
            </div>
          </div>

          {/* Centered Scroll Prompt Indicator */}
          {scrollProgress < 0.08 && (
            <div className="down-scroll-indicator hidden md:flex">
              <span>SCROLL TO DESCEND INTO SYSTEM</span>
              <svg className="w-4 h-4 text-[#c5a059]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          )}

          {/* CAMERA SCENE STAGE (3D transforms applied dynamically in loop) */}
          <div ref={corridorRef} className="camera-scene-3d">
            
            {/* Ambient Background Gold Particles */}
            {particles.map((p: any, idx) => {
              const size = p.size || 4;
              return (
                <div 
                  key={idx} 
                  style={{
                    position: 'absolute',
                    transform: `translate3d(${p.x}px, ${p.y}px, ${p.z}px)`
                  }}
                >
                  <div 
                    className={`gold-drift-particle ${p.animClass || ''}`}
                    style={{
                      width: `${size}px`,
                      height: `${size}px`,
                      boxShadow: p.glow === true ? '0 0 4px rgba(212, 175, 55, 0.6)' : (p.glow === false ? 'none' : undefined),
                      opacity: p.opacity !== undefined ? p.opacity : 1
                    }}
                  />
                </div>
              );
            })}

            {/* HERO MODULE (Sphere + Central Headline) */}
            {/* The floating data sphere behind text */}
            <div ref={heroSphereRef} className="data-sphere-3d">
              <div className="sphere-concentric-ring ring-x" />
              <div className="sphere-concentric-ring ring-y" />
              <div className="sphere-concentric-ring ring-diag" />
            </div>

            {/* Central Headline */}
            <div ref={heroTextRef} className="absolute text-center z-10 w-full max-w-[900px] px-6 select-none flex flex-col items-center gap-6" style={{ transform: 'translateZ(40px)' }}>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#c5a059] font-bold uppercase bg-[#c5a059]/5 border border-[#c5a059]/15 px-4 py-1.5 rounded-full">
                autonomous case intelligence
              </span>
              <h2 className="font-display text-[44px] md:text-[76px] font-black text-white uppercase tracking-tighter leading-[0.95] text-shadow-[0_0_50px_rgba(197,160,89,0.15)]">
                THE COURT MOVES.<br />
                WE KEEP YOU AHEAD.
              </h2>
              <p className="font-sans text-xs md:text-sm text-zinc-400 uppercase tracking-widest leading-relaxed max-w-[500px]">
                built on raw court datasets. synced by code. delivered to those who practice.
              </p>
            </div>


            {/* PANEL 1: THE PROBLEM */}
            <div ref={panel1Ref} style={{ position: 'absolute', width: '410px', height: '480px', transformStyle: 'preserve-3d' }}>
              <div className="intelligence-glass-card fade-up-box panel-card-1 w-full h-full relative">
                {/* Corner rivets */}
                <div className="rivet top-2 left-2" />
                <div className="rivet top-2 right-2" />
                <div className="rivet bottom-2 left-2" />
                <div className="rivet bottom-2 right-2" />

                <div className="flex justify-between items-start mb-6">
                  <span className="box-header-tag">01 / THE PROBLEM</span>
                </div>

                <div className="flex flex-col gap-4 my-auto">
                  <h3 className="box-title">COURTS DON'T WAIT.</h3>
                  <p className="box-body">
                    Every day, thousands of hearing dates shift without warning. Lawyers miss critical dates. Clients lose trust. Cases fall apart — not because of law, but because of logistics.
                  </p>
                </div>

                <div className="border-t border-zinc-900 pt-4 flex justify-between items-center box-footer-text">
                  <span>INCIDENT: DATE COLLISION</span>
                  <span>SEVERITY: CRITICAL</span>
                </div>
              </div>
            </div>

            {/* PANEL 2: THE CHAOS */}
            <div ref={panel2Ref} style={{ position: 'absolute', width: '410px', height: '480px', transformStyle: 'preserve-3d' }}>
              <div className="intelligence-glass-card fade-up-box panel-card-2 w-full h-full relative">
                {/* Corner rivets */}
                <div className="rivet top-2 left-2" />
                <div className="rivet top-2 right-2" />
                <div className="rivet bottom-2 left-2" />
                <div className="rivet bottom-2 right-2" />

                <div className="flex justify-between items-start mb-6">
                  <span className="box-header-tag">02 / THE CHAOS</span>
                </div>

                <div className="flex flex-col gap-4 my-auto">
                  <h3 className="box-title">PAPERWORK. REGISTERS. CHAOS.</h3>
                  <p className="box-body">
                    Indian courts run on fragmented systems. Cause lists buried in PDFs. Dates scattered across portals. No single source of truth for a lawyer managing 50+ active cases.
                  </p>
                </div>

                <div className="border-t border-zinc-900 pt-4 flex justify-between items-center box-footer-text">
                  <span>AFFECTED: 1.7M ADVOCATES</span>
                  <span>STATUS: UNRESOLVED</span>
                </div>
              </div>
            </div>

            {/* PANEL 3: THE COST */}
            <div ref={panel3Ref} style={{ position: 'absolute', width: '410px', height: '480px', transformStyle: 'preserve-3d' }}>
              <div className="intelligence-glass-card fade-up-box panel-card-3 w-full h-full relative">
                {/* Corner rivets */}
                <div className="rivet top-2 left-2" />
                <div className="rivet top-2 right-2" />
                <div className="rivet bottom-2 left-2" />
                <div className="rivet bottom-2 right-2" />

                <div className="flex justify-between items-start mb-6">
                  <span className="box-header-tag">03 / THE COST</span>
                </div>

                <div className="flex flex-col gap-4 my-auto">
                  <h3 className="box-title">ONE MISSED DATE. CAREER DAMAGE.</h3>
                  <p className="box-body">
                    A missed hearing can mean contempt of court, client loss, or case dismissal. The cost of disorganization in law is not just money — it is justice delayed.
                  </p>
                </div>

                <div className="border-t border-zinc-900 pt-4 flex justify-between items-center box-footer-text">
                  <span>CASE LOSS RATE: 34%</span>
                  <span>ROOT CAUSE: MANUAL TRACKING</span>
                </div>
              </div>
            </div>

            {/* PANEL 4: THE ANSWER */}
            <div ref={panel4Ref} style={{ position: 'absolute', width: '410px', height: '480px', transformStyle: 'preserve-3d' }}>
              <div className="intelligence-glass-card fade-up-box panel-card-4 w-full h-full relative">
                {/* Corner rivets */}
                <div className="rivet top-2 left-2" />
                <div className="rivet top-2 right-2" />
                <div className="rivet bottom-2 left-2" />
                <div className="rivet bottom-2 right-2" />

                <div className="flex justify-between items-start mb-6">
                  <span className="box-header-tag">04 / THE ANSWER</span>
                </div>

                <div className="flex flex-col gap-4 my-auto">
                  <h3 className="box-title">WE BUILT CASEWATCH.</h3>
                  <p className="box-body">
                    One platform. Every court. Every hearing. Every deadline — tracked, synced, and delivered to you before it matters. Built for Indian legal professionals.
                  </p>
                </div>

                <div className="border-t border-zinc-900 pt-4 flex justify-between items-center box-footer-text">
                  <span>SOLUTION: DEPLOYED</span>
                  <span>STATUS: ACTIVE</span>
                </div>
              </div>
            </div>

            {/* PANEL 5: TRANSITION TEXT SECTION */}
            <div ref={panel5Ref} style={{ position: 'absolute', width: '90%', maxWidth: '800px', transformStyle: 'preserve-3d', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div className="flex flex-col items-center gap-6 text-center select-none">
                
                <span className="fade-up-box panel-card-5 font-mono text-[12px] font-semibold text-[#c5a059] uppercase tracking-[0.2em] mb-4">
                  YOU'VE SEEN THE PROBLEM.
                </span>
                
                <h2 className="fade-up-text-line-1 panel-card-5 font-display text-[44px] md:text-[76px] font-black text-white uppercase tracking-tighter leading-[0.95] text-shadow-[0_0_50px_rgba(197,160,89,0.15)]">
                  NOW SEE
                </h2>
                
                <h2 className="fade-up-text-line-2 panel-card-5 font-display text-[44px] md:text-[76px] font-black text-[#c5a059] uppercase tracking-tighter leading-[0.95] text-shadow-[0_0_50px_rgba(197,160,89,0.15)]">
                  HOW WE SOLVE IT.
                </h2>
                
                <p className="fade-up-box panel-card-5 font-sans text-[15px] font-normal text-[#555555] leading-relaxed max-w-[500px] mt-6" style={{ animationDelay: '0.6s' }}>
                  built on raw court datasets. synced by code. delivered to those who practice.
                </p>

              </div>
            </div>

            {/* PANEL 6: HOW IT WORKS SECTION */}
            <div ref={panel6Ref} style={{ position: 'absolute', width: '1300px', transformStyle: 'preserve-3d', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <h2 
                className="fade-up-box panel-card-6 uppercase text-center mb-12"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 700,
                  fontSize: '64px',
                  color: '#D4AF37',
                  letterSpacing: '0.08em'
                }}
              >
                HOW IT WORKS
              </h2>
              
              <div className="flex flex-row gap-6 justify-center items-center w-full">
                
                {/* STEP 1: CONNECT */}
                <div className="how-it-works-text-card slide-left-box-1 panel-card-6 relative">
                  <div>
                    <div className="flex justify-between items-start" style={{ marginBottom: '64px' }}>
                      <span 
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontWeight: 500,
                          fontSize: '14px',
                          color: '#c5a059',
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em'
                        }}
                      >
                        01 / CONNECT
                      </span>
                    </div>

                    <h3 
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontWeight: 700,
                        fontSize: '28px',
                        color: '#ffffff',
                        textTransform: 'uppercase',
                        lineHeight: '1.2',
                        whiteSpace: 'nowrap',
                        marginTop: '64px'
                      }}
                    >
                      LINK YOUR COURTS
                    </h3>
                    <p className="box-body mt-4">
                      Add the courts and case numbers you practice in. CaseWatch instantly pulls your live cause lists, bench details, and scheduled hearings.
                    </p>
                  </div>

                  <div className="border-t border-zinc-900 pt-4 flex justify-between items-center box-footer-text">
                    <span>MODULE: COURT SYNC</span>
                    <span>STATUS: INSTANT</span>
                  </div>
                </div>

                {/* STEP 2: TRACK */}
                <div className="how-it-works-text-card slide-left-box-2 panel-card-6 relative">
                  <div>
                    <div className="flex justify-between items-start" style={{ marginBottom: '64px' }}>
                      <span 
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontWeight: 500,
                          fontSize: '14px',
                          color: '#c5a059',
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em'
                        }}
                      >
                        02 / TRACK
                      </span>
                    </div>

                    <h3 
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontWeight: 700,
                        fontSize: '28px',
                        color: '#ffffff',
                        textTransform: 'uppercase',
                        lineHeight: '1.2',
                        whiteSpace: 'nowrap',
                        marginTop: '64px'
                      }}
                    >
                      GET NOTIFIED INSTANTLY
                    </h3>
                    <p className="box-body mt-4">
                      We monitor your cases in real time. Any date change, adjournment, or new order — you are notified before anyone else knows.
                    </p>
                  </div>

                  <div className="border-t border-zinc-900 pt-4 flex justify-between items-center box-footer-text">
                    <span>MODULE: LIVE TRACKER</span>
                    <span>STATUS: ALWAYS ON</span>
                  </div>
                </div>

                {/* STEP 3: NEVER MISS */}
                <div className="how-it-works-text-card slide-left-box-3 panel-card-6 relative">
                  <div>
                    <div className="flex justify-between items-start" style={{ marginBottom: '64px' }}>
                      <span 
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontWeight: 500,
                          fontSize: '14px',
                          color: '#c5a059',
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em'
                        }}
                      >
                        03 / NEVER MISS
                      </span>
                    </div>

                    <h3 
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontWeight: 700,
                        fontSize: '28px',
                        color: '#ffffff',
                        textTransform: 'uppercase',
                        lineHeight: '1.2',
                        whiteSpace: 'nowrap',
                        marginTop: '64px'
                      }}
                    >
                      NEVER MISS A DEADLINE
                    </h3>
                    <p className="box-body mt-4">
                      Smart reminders, deadline alerts, and a clear daily hearing schedule — so you walk into every courtroom prepared, confident, and on time.
                    </p>
                  </div>

                  <div className="border-t border-zinc-900 pt-4 flex justify-between items-center box-footer-text">
                    <span>MODULE: ALERT ENGINE</span>
                    <span>STATUS: RUNNING</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Smooth black out transition removed to extend background vacuum space */}

        </div>

      </div>

      {/* CLIENT TESTIMONIALS SECTION */}
      <section className="py-32 border-b border-border overflow-hidden relative bg-transparent z-20">
        
        {/* Header */}
        <div className="content-wrapper flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-16 select-none">
          <span className="label-eyebrow">our clients</span>
          <span className="label-eyebrow hidden md:block">what they say</span>
          <h3 className="font-display text-[28px] md:text-[32px] font-bold uppercase tracking-tight text-white">
            trusted by thousands
          </h3>
        </div>

        {/* Carousel Slider */}
        <div className="content-wrapper mb-16">
          <div className="glass-testimonial-main relative min-h-[380px] md:min-h-[320px]">
            {testimonials.map((test, index) => (
              <div 
                key={test.author}
                className={`absolute inset-0 p-12 flex flex-col md:flex-row items-center md:items-start gap-8 transition-opacity duration-700 ease-in-out ${
                  index === activeTestimonial ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                
                {/* CSS Initials Circle Avatar */}
                <div className="avatar-initials-blue">
                  {test.initials}
                </div>

                {/* Quote details */}
                <div className="flex-grow flex flex-col justify-start text-center md:text-left select-none relative">
                  <span className="blue-quote-symbol">“</span>
                  <p className="font-sans text-[20px] text-white leading-[1.7] mb-6">
                    {test.quote}
                  </p>
                  <span className="font-sans text-[13px] tracking-wider text-[#2563eb] font-semibold uppercase">
                    — {test.author}
                  </span>
                </div>

              </div>
            ))}
          </div>
          
          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button 
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${
                  i === activeTestimonial ? 'bg-white' : 'bg-border'
                }`}
              ></button>
            ))}
          </div>

        </div>

        {/* Client Logos Strip */}
        <div className="marquee-container marquee-fade-mask select-none">
          <div className="marquee-track">
            {[...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos].map((logo, i) => (
              <span key={i} className="font-sans text-[13px] font-medium text-[rgba(255,255,255,0.4)] uppercase tracking-[0.2em] px-8 flex items-center gap-8">
                {logo} <span className="text-[#2563eb] font-bold">•</span>
              </span>
            ))}
          </div>
        </div>

      </section>

      {/* BLOG / JOURNAL SECTION */}
      <section className="content-wrapper py-32 border-b border-border bg-transparent relative z-20">
        
        {/* Header */}
        <div className="mb-16 select-none">
          <span className="label-eyebrow block mb-2">journal</span>
          <h2 className="display-heading-section text-white">LATEST THINKING</h2>
        </div>

        {/* Blog grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto snap-x snap-mandatory">
          {blogs.map((post) => (
            <Link 
              key={post.num} 
              href={`/blog/${post.num}`}
              className="flex flex-col gap-4 snap-start cursor-pointer group"
            >
              <div className="flex justify-between items-center text-[11px] font-sans font-medium text-text-muted uppercase tracking-wider select-none">
                <span>{post.author}</span>
                <span>{post.cat}</span>
              </div>

              <div className="aspect-[3/4] relative overflow-hidden grayscale border border-border">
                <div className="placeholder-portrait"></div>
              </div>

              <div className="flex flex-col gap-2">
                <h4 className="font-display text-[18px] font-bold text-white uppercase tracking-tight leading-[1.3] group-hover:text-text-muted transition-colors select-none">
                  {post.title}
                </h4>
                <span className="mono-num select-none">{post.num}</span>
              </div>
            </Link>
          ))}
        </div>

      </section>

      {/* CTA SECTION */}
      <section className="content-wrapper py-32 border-b border-border bg-transparent relative z-20">
        
        <div className="mb-20 select-none">
          <span className="font-sans text-[14px] uppercase tracking-[0.04em] text-text-muted block mb-2">
            JUSTICE DELAYED IS JUSTICE DENIED.
          </span>
          <span className="font-sans text-[14px] uppercase tracking-[0.04em] text-text-muted block">
            WE'RE HERE TO MAKE SURE IT'S NEITHER.
          </span>
        </div>

        <div className="flex flex-col md:flex-row items-stretch gap-12 md:gap-16">
          <div className="w-full md:w-[35%] relative min-h-[300px] border border-border select-none">
            <div className="placeholder-portrait"></div>
          </div>

          <div className="w-full md:w-[60%] flex flex-col items-start justify-between gap-12">
            <div className="flex flex-col gap-4 items-start select-none">
              <div className="w-[120px] h-[120px] relative rounded-full overflow-hidden border border-border mb-2">
                <div className="placeholder-portrait"></div>
              </div>
              <div>
                <span className="font-sans text-[12px] uppercase font-medium tracking-wider text-text-muted block">CASEWATCH — FOUNDER</span>
              </div>
            </div>

            <div className="flex flex-col gap-6 select-none">
              <h2 className="font-display text-[36px] md:text-[48px] font-bold text-white uppercase tracking-tight leading-[1.1]">
                STOP MISSING<br />YOUR OWN CASE.
              </h2>
              <p className="font-sans text-[14px] uppercase tracking-[0.02em] text-text-muted leading-relaxed max-w-[500px]">
                WHETHER YOU'RE A LAWYER MANAGING 80 MATTERS OR A LITIGANT TRACKING ONE — YOU DESERVE TO KNOW WHAT'S NEXT.
              </p>
            </div>

            <div>
              <Link href="/get-started" className="btn-pill-cta">
                START TRACKING FOR FREE
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* FULL-WIDTH BANNER SECTION */}
      <section className="relative w-full h-[80vh] min-h-[500px] flex flex-col items-center justify-center overflow-hidden bg-transparent select-none border-b border-border z-20">

        <div className="relative z-10 text-center max-w-[900px] px-6 flex flex-col items-center gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-sans text-[14px] uppercase tracking-[0.04em] text-text-muted block">
              EVERY CASE STARTS HERE.
            </span>
            <span className="font-sans text-[14px] uppercase tracking-[0.04em] text-text-muted block">
              BUILT ON EVIDENCE. DRIVEN BY JUSTICE.
            </span>
          </div>

          <h2 className="font-display text-[32px] md:text-[48px] font-bold text-white uppercase tracking-tight leading-tight">
            READY TO TAKE CONTROL<br />OF YOUR CASES?
          </h2>

          <div>
            <Link href="/get-started" className="btn-pill-cta">
              GET STARTED FREE
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Banner Marquee Ticker */}
      <div className="w-full relative z-20 bg-transparent">
        <Marquee text="50.6 MILLION PENDING CASES. · YOURS SHOULDN'T BE ONE OF THEM. · TRACK. PREPARE. SHOW UP. ·" />
      </div>

    </div>
  );
}
