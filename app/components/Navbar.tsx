'use client';

import WhatsAppIcon from "./WhatsAppIcon";
import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="bg-[#EEE9FD] relative z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" onClick={closeMenu} className="flex flex-col items-start">
          <Image src="/logo.png" alt="POF NG by Clearato Global Logo" width={159} height={71} priority className="h-8 md:h-9 w-auto" />
          <span className="text-[10px] md:text-[11px] font-bold tracking-wider uppercase text-[#2E1499] mt-0.5 leading-none">
            by Clearato Global
          </span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-4 text-base font-medium text-slate-800">
          <Link href="/" className="hover:text-[#2E1499] px-2.5 xl:px-3 py-2 transition-colors">Home</Link>
          <Link href="/see-requirements" className="hover:text-[#2E1499] px-2.5 xl:px-3 py-2 transition-colors">POF Requirements</Link>
          <Link href="/step-guides" className="hover:text-[#2E1499] px-2.5 xl:px-3 py-2 transition-colors">How We Work</Link>
          <Link href="/guides" className="hover:text-[#2E1499] px-2.5 xl:px-3 py-2 transition-colors">Insights & Updates</Link>
          <Link href="/proof-of-fund-calculator" className="hover:text-[#2E1499] px-2.5 xl:px-3 py-2 transition-colors">POF Calculator</Link>
        </div>

        {/* Desktop CTA */}
        <Link 
          href="https://wa.link/a8pskc" 
          target="_blank" 
          rel="noreferrer" 
          className="hidden lg:inline-flex items-center gap-2 whitespace-nowrap bg-[#120E00] hover:bg-black text-white px-6 py-3 rounded-full font-medium text-sm transition-colors"
        >
          <WhatsAppIcon className="w-5 h-5" />CHAT OUR REP
        </Link>

        {/* Mobile Hamburger Button */}
        <button 
          className="lg:hidden text-slate-800 p-2 focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#EEE9FD] shadow-xl border-t border-[#120E00]/10 flex flex-col py-4 px-6 gap-6">
          <Link href="/" className="text-lg font-medium text-slate-800 hover:text-[#2E1499]" onClick={closeMenu}>Home</Link>
          <Link href="/see-requirements" className="text-lg font-medium text-slate-800 hover:text-[#2E1499]" onClick={closeMenu}>POF Requirements</Link>
          <Link href="/step-guides" className="text-lg font-medium text-slate-800 hover:text-[#2E1499]" onClick={closeMenu}>How We Work</Link>
          <Link href="/guides" className="text-lg font-medium text-slate-800 hover:text-[#2E1499]" onClick={closeMenu}>Insights & Updates</Link>
          <Link href="/proof-of-fund-calculator" className="text-lg font-medium text-slate-800 hover:text-[#2E1499]" onClick={closeMenu}>POF Calculator</Link>
          
          <div className="pt-4 border-t border-[#120E00]/10">
            <Link 
              href="https://wa.link/a8pskc" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center justify-center gap-2 bg-[#120E00] hover:bg-black text-white px-6 py-4 rounded-full font-medium text-lg transition-colors"
              onClick={closeMenu}
            >
              <WhatsAppIcon className="w-5 h-5" />CHAT OUR REP
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
