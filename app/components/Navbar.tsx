'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Features', href: '/features' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-16 z-[1000] bg-black/85 backdrop-blur-md border-b border-border flex items-center justify-between px-5 md:px-[48px] select-none">
        
        {/* Logo */}
        <Link href="/" className="font-display text-[20px] font-bold tracking-tight text-white lowercase">
          casewatch
        </Link>

        {/* Desktop Nav Links (Hidden for minimalist design) */}
        <nav className="hidden items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className={`font-sans text-[12px] uppercase font-medium tracking-[0.06em] transition-colors duration-300 ${
                  isActive ? 'text-white font-semibold' : 'text-text-muted hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Social Links (Desktop) (Hidden for minimalist design) */}
        <div className="hidden items-center gap-5">
        </div>

        {/* Hamburger Button (Universally displayed) */}
        <button 
          onClick={toggleMenu}
          className="flex flex-col justify-between w-6 h-4 cursor-pointer z-[1001] group relative"
          aria-label="Toggle Navigation Menu"
        >
          <span className={`w-full h-[1.5px] bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[7.5px]' : 'group-hover:scale-x-90'}`}></span>
          <span className={`w-full h-[1.5px] bg-white transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'group-hover:translate-x-1'}`}></span>
          <span className={`w-full h-[1.5px] bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[7.5px]' : 'group-hover:scale-x-110'}`}></span>
        </button>

      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <div className={`fixed inset-0 z-[999] bg-black flex flex-col items-center justify-center transition-all duration-300 ease-in-out select-none ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <nav className="flex flex-col items-center gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={toggleMenu}
              className="font-display text-3xl font-bold tracking-tight text-text-muted hover:text-white uppercase transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/get-started"
            onClick={toggleMenu}
            className="font-display text-3xl font-bold tracking-tight text-white hover:text-text-muted uppercase transition-colors"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </>
  );
}
