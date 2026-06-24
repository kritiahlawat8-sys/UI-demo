'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

export default function HowItWorksPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const corridorRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);

  // Refs to store target and current values for interpolation (damping)
  const mouseTarget = useRef({ x: 0, y: 0 });
  const mouseCurrent = useRef({ x: 0, y: 0 });
  const scrollTargetZ = useRef(0);
  const scrollCurrentZ = useRef(0);

  // Particles coordinates
  const particles = [
    { x: -350, y: -200, z: -400 },
    { x: 380, y: 150, z: -700 },
    { x: -280, y: 250, z: -1100 },
    { x: 420, y: -180, z: -1500 },
    { x: -400, y: -100, z: -1900 },
    { x: 300, y: 220, z: -2300 },
    { x: -180, y: -260, z: -2700 },
    { x: 220, y: -80, z: -3100 },
    { x: -320, y: 180, z: -3400 },
    { x: 350, y: -150, z: -3800 },
  ];

  // Track mouse coordinates
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseTarget.current.x = (e.clientX / window.innerWidth) - 0.5;
      mouseTarget.current.y = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Track scroll coordinates
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalHeight = rect.height - window.innerHeight;
      
      // Calculate scroll progress (0 to 1) for the sticky corridor container
      const scrolled = -rect.top;
      let progress = scrolled / totalHeight;
      progress = Math.max(0, Math.min(1, progress));
      
      scrollTargetZ.current = progress * 3800; // Total depth travel
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation frame loop for smooth inertia (lerping)
  useEffect(() => {
    let animFrameId: number;

    const updateScene = () => {
      // Lerp mouse angles
      mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * 0.06;
      mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * 0.06;

      // Lerp Z travel
      scrollCurrentZ.current += (scrollTargetZ.current - scrollCurrentZ.current) * 0.06;

      // Apply transformations to the 3D scene element
      if (corridorRef.current) {
        corridorRef.current.style.transform = `
          rotateY(${mouseCurrent.current.x * 12}deg)
          rotateX(${-mouseCurrent.current.y * 12}deg)
          translateZ(${scrollCurrentZ.current}px)
        `;
      }

      // Configure steps with their Z position
      const cards = [
        { ref: card1Ref, z: -700, xOffset: '-280px', yOffset: '-30px' },
        { ref: card2Ref, z: -1800, xOffset: '280px', yOffset: '30px' },
        { ref: card3Ref, z: -2900, xOffset: '-180px', yOffset: '-20px' }
      ];

      // Update card styles dynamically based on distance to camera
      cards.forEach((card) => {
        if (!card.ref.current) return;

        const localZ = card.z + scrollCurrentZ.current;

        let opacity = 0;
        let scale = 0.8;
        let blur = 15;
        let pointerEvents = 'none';

        if (localZ < -900) {
          // In the darkness
          opacity = 0;
          scale = 0.8;
          blur = 15;
        } else if (localZ >= -900 && localZ < -300) {
          // Fading in
          const pct = (localZ + 900) / 600; // 0 to 1
          opacity = pct;
          scale = 0.8 + pct * 0.2; // 0.8 to 1.0
          blur = 15 - pct * 15; // 15px to 0
        } else if (localZ >= -300 && localZ <= 100) {
          // Peak focal depth
          opacity = 1;
          scale = 1.0;
          blur = 0;
          pointerEvents = 'auto';
        } else if (localZ > 100 && localZ <= 400) {
          // Fading out as it flies past camera
          const pct = (localZ - 100) / 300; // 0 to 1
          opacity = 1 - pct;
          scale = 1.0 + pct * 0.15; // 1.0 to 1.15
          blur = pct * 8; // 0 to 8px
        } else {
          // Behind camera
          opacity = 0;
          scale = 1.15;
          blur = 8;
        }

        card.ref.current.style.opacity = `${opacity}`;
        card.ref.current.style.filter = blur > 0 ? `blur(${blur}px)` : 'none';
        card.ref.current.style.transform = `
          translate3d(${card.xOffset}, ${card.yOffset}, ${card.z}px)
          scale(${scale})
        `;
        card.ref.current.style.pointerEvents = pointerEvents;
      });

      animFrameId = requestAnimationFrame(updateScene);
    };

    updateScene();

    return () => cancelAnimationFrame(animFrameId);
  }, []);

  return (
    <div className="bg-black text-white w-full select-none overflow-hidden relative">
      {/* Scope CSS Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .command-center-container {
          position: relative;
          background: #000;
          width: 100%;
        }

        .scene-frame {
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          perspective: 1000px;
          background: #000000;
          transform-style: preserve-3d;
        }

        .scene-3d {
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

        /* Glass Corridor Flooring */
        .glass-floor {
          position: absolute;
          width: 900px;
          height: 4800px;
          background: 
            repeating-linear-gradient(90deg, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.01) 60px, rgba(255,255,255,0.03) 61px, rgba(255,255,255,0.03) 120px),
            linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(212,175,55,0.06) 50%, rgba(0,0,0,0.9) 100%);
          border-left: 2px solid rgba(212, 175, 55, 0.15);
          border-right: 2px solid rgba(212, 175, 55, 0.15);
          transform: translateY(280px) rotateX(90deg) translateZ(-2000px);
          transform-origin: top center;
          opacity: 0.8;
          box-shadow: 0 0 100px rgba(212,175,55,0.05);
        }

        /* Glowing Side Rails */
        .glow-rail {
          position: absolute;
          width: 2px;
          height: 4800px;
          transform-origin: top center;
        }
        .glow-rail-left {
          background: linear-gradient(to bottom, transparent, #c5a059 40%, #ffffff 60%, transparent);
          transform: translate3d(-450px, 278px, -2000px) rotateX(90deg);
          box-shadow: 0 0 15px #c5a059;
        }
        .glow-rail-right {
          background: linear-gradient(to bottom, transparent, #c5a059 40%, #ffffff 60%, transparent);
          transform: translate3d(450px, 278px, -2000px) rotateX(90deg);
          box-shadow: 0 0 15px #c5a059;
        }

        /* Holographic drift nodes */
        .holo-node {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #c5a059;
          box-shadow: 0 0 10px #c5a059, 0 0 20px #c5a059;
        }

        /* Holographic glass cards */
        .holo-glass-card {
          width: 420px;
          height: 490px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.005) 60%, rgba(197, 160, 89, 0.02) 100%);
          backdrop-filter: blur(25px) saturate(120%);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-top: 1px solid rgba(212, 175, 55, 0.25);
          border-left: 1px solid rgba(212, 175, 55, 0.15);
          border-radius: 24px;
          padding: 36px;
          position: absolute;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transform-style: preserve-3d;
          box-shadow: 
            0 40px 100px rgba(0,0,0,0.85), 
            inset 0 1px 0 rgba(255,255,255,0.05),
            0 0 40px rgba(212,175,55,0.01);
          overflow: hidden;
          will-change: transform, opacity, filter;
        }

        /* Rivet details on card corners */
        .card-rivet {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          border: 1px solid rgba(212, 175, 55, 0.3);
          background: rgba(197, 160, 89, 0.1);
        }

        /* Radar animations & flow display elements */
        .radar-container {
          position: relative;
          width: 100%;
          height: 140px;
          display: flex;
          justify-content: center;
          align-items: center;
          border: 1px solid rgba(255,255,255,0.02);
          background: rgba(0,0,0,0.2);
          border-radius: 12px;
          overflow: hidden;
        }

        .radar-sweep {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 1px dashed rgba(197,160,89,0.2);
          position: relative;
          animation: spin-radar 6s linear infinite;
        }
        .radar-sweep::after {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          width: 50%;
          height: 50%;
          background: conic-gradient(from 0deg, rgba(197,160,89,0.15) 0%, transparent 50%);
          transform-origin: bottom left;
          border-radius: 100% 0 0 0;
        }

        .radar-target {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 0 10px #ffffff;
          animation: blink-target 2s infinite alternate;
        }

        @keyframes spin-radar {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes blink-target {
          0% { opacity: 0.1; }
          100% { opacity: 0.9; }
        }

        /* Scanning laser */
        .scanner-container {
          position: relative;
          width: 100%;
          height: 140px;
          background: rgba(0,0,0,0.25);
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.02);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 16px;
          font-family: monospace;
          font-size: 9px;
          color: #a1a1aa;
        }

        .laser-line {
          position: absolute;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(to right, transparent, #c5a059 30%, #ffffff 50%, #c5a059 70%, transparent);
          box-shadow: 0 0 8px #c5a059;
          animation: scan-laser 4s ease-in-out infinite;
        }

        @keyframes scan-laser {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }

        /* Golden alert HUD */
        .alert-shield {
          width: 100%;
          height: 140px;
          background: rgba(197, 160, 89, 0.02);
          border: 1px solid rgba(197, 160, 89, 0.08);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 12px;
          position: relative;
        }
        .alert-ring {
          position: absolute;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 1px solid rgba(197,160,89,0.1);
          animation: pulse-ring 3s infinite;
        }

        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(1.3); opacity: 0; }
        }

        /* HUD elements */
        .hud-border {
          border: 1px solid rgba(255,255,255,0.03);
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(10px);
          padding: 8px 16px;
          border-radius: 8px;
          font-family: monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          color: #cbd5e1;
        }

        .hud-line {
          position: absolute;
          background: rgba(255, 255, 255, 0.03);
        }

        /* Floating Intro Area styling */
        .intro-title-glow {
          text-shadow: 0 0 40px rgba(197, 160, 89, 0.2);
        }

        .btn-gold-outline {
          border: 1px solid rgba(197, 160, 89, 0.3);
          padding: 16px 36px;
          border-radius: 100px;
          background: rgba(197, 160, 89, 0.02);
          color: #ffffff;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: all 0.3s ease;
          box-shadow: 0 0 20px rgba(197, 160, 89, 0.05);
        }
        .btn-gold-outline:hover {
          background: #c5a059;
          color: #000000;
          box-shadow: 0 0 30px rgba(197, 160, 89, 0.3);
          transform: translateY(-2px);
        }
      `}} />

      {/* INTRO HERO SECTION (Scrollable) */}
      <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center text-center px-6 border-b border-zinc-900 bg-gradient-to-b from-[#000] to-[#050505] z-20">
        {/* Abstract Gold Background Glow */}
        <div className="absolute w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(197,160,89,0.06)_0%,transparent_70%)] top-1/4 left-1/4 pointer-events-none" />
        <div className="absolute w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,255,255,0.03)_0%,transparent_70%)] bottom-1/4 right-1/4 pointer-events-none" />

        <div className="max-w-[800px] flex flex-col items-center gap-6 mt-16">
          <span className="font-sans text-[11px] font-semibold text-[#c5a059] tracking-[0.2em] uppercase border border-gold/10 px-4 py-1.5 rounded-full bg-gold/5">
            command infrastructure
          </span>
          <h1 className="font-display text-[48px] md:text-[64px] font-extrabold uppercase tracking-tight text-white leading-none intro-title-glow">
            how it works
          </h1>
          <p className="font-sans text-[16px] text-zinc-400 leading-relaxed max-w-[620px] mb-8">
            CaseWatch utilizes a highly secure, automated crawler backend to bridge court records directly into your dashboard. Scroll to enter our virtual legal corridor.
          </p>
          <div className="animate-bounce mt-4">
            <span className="text-zinc-600 font-mono text-[9px] tracking-[0.15em] uppercase block">
              scroll down to descend
            </span>
            <svg className="w-4 h-4 text-zinc-600 mx-auto mt-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* 3D SCENE STICKY WRAPPER */}
      <div ref={containerRef} className="command-center-container h-[420vh]">
        
        {/* Sticky viewport frame */}
        <div className="scene-frame">

          {/* BACKGROUND DEPTH & GHOST GRID LINES */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.03)_0%,transparent_70%)] z-0" />
          
          {/* HUD Heads-up Display overlay */}
          <div className="absolute inset-0 pointer-events-none z-30 p-10 flex flex-col justify-between">
            
            {/* Top HUD Row */}
            <div className="flex justify-between items-center w-full">
              <div className="hud-border flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c5a059] rounded-full animate-ping" />
                <span>CASEWATCH // CORE-AUTONOMOUS.SYS</span>
              </div>
              <div className="hud-border hidden md:block">
                <span>EST: DELHI COURT COMPLEX // 28.6139° N</span>
              </div>
            </div>

            {/* Left Timeline Indicator */}
            <div className="absolute left-10 top-1/3 flex flex-col gap-8 select-none pointer-events-auto">
              <div className={`flex items-center gap-3 transition-opacity duration-300 ${scrollProgress >= 0 && scrollProgress < 0.4 ? 'opacity-100' : 'opacity-30'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${scrollProgress >= 0 && scrollProgress < 0.4 ? 'bg-[#c5a059] shadow-[0_0_8px_#c5a059]' : 'bg-zinc-700'}`} />
                <span className="font-mono text-[9px] uppercase tracking-wider text-white">01 / INGESTION</span>
              </div>
              <div className={`flex items-center gap-3 transition-opacity duration-300 ${scrollProgress >= 0.4 && scrollProgress < 0.75 ? 'opacity-100' : 'opacity-30'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${scrollProgress >= 0.4 && scrollProgress < 0.75 ? 'bg-[#c5a059] shadow-[0_0_8px_#c5a059]' : 'bg-zinc-700'}`} />
                <span className="font-mono text-[9px] uppercase tracking-wider text-white">02 / INTERPRETER</span>
              </div>
              <div className={`flex items-center gap-3 transition-opacity duration-300 ${scrollProgress >= 0.75 ? 'opacity-100' : 'opacity-30'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${scrollProgress >= 0.75 ? 'bg-[#c5a059] shadow-[0_0_8px_#c5a059]' : 'bg-zinc-700'}`} />
                <span className="font-mono text-[9px] uppercase tracking-wider text-white">03 / EXECUTING</span>
              </div>
            </div>

            {/* Right HUD Progress Bar */}
            <div className="absolute right-10 top-1/3 flex flex-col items-end gap-1 font-mono text-[10px] text-zinc-500 uppercase">
              <span>TRAVEL DEPTH</span>
              <span className="text-[#c5a059] font-bold text-sm tracking-widest">
                {Math.round(scrollProgress * 100)}%
              </span>
              <div className="w-20 h-1 bg-zinc-900 mt-1 relative overflow-hidden">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#c5a059]" 
                  style={{ width: `${scrollProgress * 100}%` }}
                />
              </div>
            </div>

            {/* Bottom Tech HUD Row */}
            <div className="flex justify-between items-end w-full">
              <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">
                AUTOMATED CRAWLER ENGINE V4.9 // INDIA REGISTRY CORE
              </div>
              <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest hidden md:block">
                Z-COORD TRAVEL: {(scrollProgress * 3800).toFixed(0)}m
              </div>
            </div>

          </div>

          {/* 3D SCENE CONTAINER */}
          <div ref={corridorRef} className="scene-3d">
            
            {/* Glass floor stretching back */}
            <div className="glass-floor" />
            <div className="glow-rail glow-rail-left" />
            <div className="glow-rail glow-rail-right" />

            {/* Drift Nodes (Background 3D objects) */}
            {particles.map((p, idx) => (
              <div 
                key={idx} 
                className="holo-node" 
                style={{
                  transform: `translate3d(${p.x}px, ${p.y}px, ${p.z}px)`
                }}
              />
            ))}

            {/* STEP 1: HOLOGRAPHIC CARD */}
            <div ref={card1Ref} className="holo-glass-card" data-x="-280px" data-y="-40px">
              {/* Corner rivets */}
              <div className="card-rivet top-2 left-2" />
              <div className="card-rivet top-2 right-2" />
              <div className="card-rivet bottom-2 left-2" />
              <div className="card-rivet bottom-2 right-2" />

              {/* Decorative brackets */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#c5a059]/40" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#c5a059]/40" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#c5a059]/40" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#c5a059]/40" />

              <div className="flex justify-between items-start">
                <span className="font-mono text-[11px] text-[#c5a059] tracking-wider font-semibold">
                  01 / DATA INGESTION
                </span>
                <span className="font-mono text-[8px] border border-zinc-700 px-2 py-0.5 rounded text-zinc-500 uppercase tracking-widest">
                  SYS: UP
                </span>
              </div>

              {/* Skeuomorphic visual radar */}
              <div className="radar-container my-6">
                <div className="radar-sweep">
                  <div className="radar-target" style={{ top: '30px', left: '70px' }} />
                  <div className="radar-target" style={{ top: '80px', left: '20px', animationDelay: '0.5s' }} />
                </div>
                <div className="absolute bottom-2 left-3 font-mono text-[8px] text-[#c5a059]/80 uppercase">
                  establishing connection...
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-display text-[22px] font-bold text-white uppercase tracking-tight leading-tight">
                  INPUT CASE NUMBER & ESTABLISHMENT
                </h3>
                <p className="font-sans text-[13px] text-zinc-400 leading-relaxed">
                  Specify your case identifiers and designate which court or regulatory bench (e.g. Pune District Court or Allahabad High Court) handles your matter.
                </p>
              </div>

              <div className="border-t border-zinc-900 pt-4 flex justify-between items-center">
                <span className="font-mono text-[9px] text-zinc-600 uppercase">
                  subsystem // uploader.dll
                </span>
                <span className="font-mono text-[9px] text-zinc-400">
                  REF: INPUT.SYS
                </span>
              </div>
            </div>

            {/* STEP 2: HOLOGRAPHIC CARD */}
            <div ref={card2Ref} className="holo-glass-card" data-x="280px" data-y="40px">
              {/* Corner rivets */}
              <div className="card-rivet top-2 left-2" />
              <div className="card-rivet top-2 right-2" />
              <div className="card-rivet bottom-2 left-2" />
              <div className="card-rivet bottom-2 right-2" />

              {/* Decorative brackets */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#c5a059]/40" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#c5a059]/40" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#c5a059]/40" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#c5a059]/40" />

              <div className="flex justify-between items-start">
                <span className="font-mono text-[11px] text-[#c5a059] tracking-wider font-semibold">
                  02 / COGNITIVE PARSER
                </span>
                <span className="font-mono text-[8px] border border-zinc-700 px-2 py-0.5 rounded text-zinc-500 uppercase tracking-widest">
                  SYS: SYNCING
                </span>
              </div>

              {/* Skeuomorphic visual scanning list */}
              <div className="scanner-container my-6">
                <div className="laser-line" />
                <div className="z-10 leading-relaxed font-semibold text-[#c5a059]">
                  CRAWLING IN/DL/2026/00142...
                </div>
                <div className="z-10 text-[8px] text-zinc-500">
                  {`> REGISTRIES INDEXED: 12 MATTERS`}
                </div>
                <div className="z-10 text-[8px] text-zinc-500">
                  {`> STATUS: GENERATING master case record`}
                </div>
                <div className="z-10 text-[8px] text-zinc-500">
                  {`> PARSE COMPLETED IN 412ms`}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-display text-[22px] font-bold text-white uppercase tracking-tight leading-tight">
                  SYSTEM PARSES REGISTRIES
                </h3>
                <p className="font-sans text-[13px] text-zinc-400 leading-relaxed">
                  Our software automatically crawls court websites, indexes hearing history, retrieves listing details, and creates a synchronized master case register.
                </p>
              </div>

              <div className="border-t border-zinc-900 pt-4 flex justify-between items-center">
                <span className="font-mono text-[9px] text-zinc-600 uppercase">
                  subsystem // crawler_core.exe
                </span>
                <span className="font-mono text-[9px] text-zinc-400">
                  SYNC: 100%
                </span>
              </div>
            </div>

            {/* STEP 3: HOLOGRAPHIC CARD */}
            <div ref={card3Ref} className="holo-glass-card" data-x="-180px" data-y="-20px">
              {/* Corner rivets */}
              <div className="card-rivet top-2 left-2" />
              <div className="card-rivet top-2 right-2" />
              <div className="card-rivet bottom-2 left-2" />
              <div className="card-rivet bottom-2 right-2" />

              {/* Decorative brackets */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#c5a059]/40" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#c5a059]/40" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#c5a059]/40" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#c5a059]/40" />

              <div className="flex justify-between items-start">
                <span className="font-mono text-[11px] text-[#c5a059] tracking-wider font-semibold">
                  03 / ALERT TERMINAL
                </span>
                <span className="font-mono text-[8px] border border-[#c5a059]/40 px-2 py-0.5 rounded text-[#c5a059] uppercase tracking-widest bg-[#c5a059]/5 animate-pulse">
                  ACTIVE
                </span>
              </div>

              {/* Skeuomorphic Alert indicator */}
              <div className="alert-shield my-6">
                <div className="alert-ring" />
                <div className="alert-ring" style={{ animationDelay: '1.5s' }} />
                <svg className="w-10 h-10 text-[#c5a059] z-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div className="font-mono text-[9px] text-white uppercase font-bold tracking-widest z-10">
                  HEARING detected: 3 days left
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-display text-[22px] font-bold text-white uppercase tracking-tight leading-tight">
                  RECEIVE WARNS & PREPARATION GUIDES
                </h3>
                <p className="font-sans text-[13px] text-zinc-400 leading-relaxed">
                  CaseWatch sends push updates to your mobile device days before the date, along with list requirements, so you always arrive fully prepared.
                </p>
              </div>

              <div className="border-t border-zinc-900 pt-4 flex justify-between items-center">
                <span className="font-mono text-[9px] text-zinc-600 uppercase">
                  subsystem // messenger_api
                </span>
                <span className="font-mono text-[9px] text-zinc-400">
                  GATEWAY: UP
                </span>
              </div>
            </div>

          </div>

          {/* Cinematic black transition screen when scroll reaches near 100% */}
          <div 
            className="absolute inset-0 bg-black pointer-events-none z-40 transition-opacity duration-300"
            style={{ 
              opacity: scrollProgress > 0.9 ? (scrollProgress - 0.9) * 10 : 0 
            }}
          />

        </div>

      </div>

      {/* FOOTER CTA SECTION */}
      <section className="relative w-full py-32 border-t border-zinc-900 bg-gradient-to-b from-[#000] to-[#030303] flex justify-center items-center z-20">
        <div className="content-wrapper text-center flex flex-col items-center gap-8 max-w-[800px]">
          
          {/* Elegant Gold Accented CTA glass panel */}
          <div className="w-full border border-zinc-800 bg-[#080808]/60 backdrop-blur-md p-16 rounded-3xl relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />
            <div className="absolute bottom-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />
            
            <div className="flex flex-col items-center gap-6">
              <span className="font-sans text-[11px] font-semibold text-[#c5a059] uppercase tracking-widest">
                infrastructure sync
              </span>
              <h2 className="font-display text-[32px] md:text-[42px] font-bold text-white uppercase tracking-tight max-w-[500px]">
                NO CREDIT CARD REQUIRED. START IN SECONDS.
              </h2>
              <p className="font-sans text-[14px] text-zinc-400 max-w-[460px] mb-4">
                Instantly track Pune District Court, Lucknow Bench, Mumbai High Court, Delhi Bar records, and more bar establishment entities automatically.
              </p>
              <div>
                <Link href="/get-started" className="btn-gold-outline inline-block">
                  START FOR FREE NOW
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
