import { useState, useEffect } from 'react';
import { Menu, X, Sliders, Music } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 md:px-12 flex items-center justify-between ${
          scrolled
            ? 'bg-brand-black/90 backdrop-blur-md border-b border-brand-line py-3 shadow-xl'
            : 'bg-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2 group">
          <Sliders className="w-5 h-5 text-brand-gold group-hover:rotate-45 transition-transform duration-300" />
          <span className="font-display text-2xl tracking-widest text-brand-bone group-hover:text-brand-gold transition-colors duration-300">
            DIVINE
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wider uppercase text-brand-bone-dim">
          <a href="#about" className="hover:text-brand-bone transition-colors relative py-1 group">
            The Rig
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
          </a>
          <a href="#soundcheck" className="hover:text-brand-bone transition-colors relative py-1 group flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-signal animate-pulse" />
            Soundcheck Mixer
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
          </a>
          <a href="#concerts" className="hover:text-brand-bone transition-colors relative py-1 group">
            Concerts
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
          </a>
          <a href="#tourlog" className="hover:text-brand-bone transition-colors relative py-1 group">
            Tour Log
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
          </a>
          <a href="#booking" className="hover:text-brand-bone transition-colors relative py-1 group">
            Booking Wizard
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
          </a>
          <a
            href="#contact"
            className="border border-brand-bone/30 hover:border-brand-gold px-4 py-2 hover:bg-brand-gold hover:text-brand-black transition-all duration-300"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center gap-2 font-mono text-xs tracking-wider text-brand-bone border border-brand-bone/20 px-3 py-1.5 rounded-sm hover:border-brand-gold"
          id="navToggle"
        >
          {isOpen ? <X className="w-4 h-4 text-brand-gold" /> : <Menu className="w-4 h-4" />}
          <span>{isOpen ? 'CLOSE' : 'MENU'}</span>
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-brand-black-2/98 backdrop-blur-lg flex flex-col justify-center px-10 transition-transform duration-500 ease-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-8 font-display text-4xl tracking-wider text-brand-bone">
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="hover:text-brand-gold transition-colors flex items-center gap-4"
          >
            <span className="font-mono text-xs text-brand-gold/50">01 /</span> THE RIG
          </a>
          <a
            href="#soundcheck"
            onClick={() => setIsOpen(false)}
            className="hover:text-brand-gold transition-colors flex items-center gap-4"
          >
            <span className="font-mono text-xs text-brand-signal">02 /</span> MIXER LIVE
          </a>
          <a
            href="#concerts"
            onClick={() => setIsOpen(false)}
            className="hover:text-brand-gold transition-colors flex items-center gap-4"
          >
            <span className="font-mono text-xs text-brand-gold/50">03 /</span> CONCERTS
          </a>
          <a
            href="#tourlog"
            onClick={() => setIsOpen(false)}
            className="hover:text-brand-gold transition-colors flex items-center gap-4"
          >
            <span className="font-mono text-xs text-brand-gold/50">04 /</span> TOUR LOG
          </a>
          <a
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="hover:text-brand-gold transition-colors flex items-center gap-4"
          >
            <span className="font-mono text-xs text-brand-gold/50">05 /</span> VENUE WIZARD
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="hover:text-brand-gold transition-colors flex items-center gap-4"
          >
            <span className="font-mono text-xs text-brand-gold/50">06 /</span> CONTACT
          </a>
        </div>

        <div className="absolute bottom-10 left-10 font-mono text-xs text-brand-bone-dim flex flex-col gap-2">
          <span>DIVINE LIVE BAND CO.</span>
          <span className="text-brand-gold">MUMBAI, INDIA</span>
        </div>
      </div>
    </>
  );
}
