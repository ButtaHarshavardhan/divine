import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SoundcheckMixer from './components/SoundcheckMixer';
import GigCarousel from './components/GigCarousel';
import TourLog from './components/TourLog';
import BookingWizard from './components/BookingWizard';
import { Speaker, Lightbulb, Sliders, Headphones, Music, Flame, Mail, Phone, MapPin, ExternalLink, Instagram, Youtube, Radio } from 'lucide-react';
import { equipmentData } from './data';

// Map icon names to Lucide icons
const iconMap = {
  'eq-1': Speaker,
  'eq-2': Lightbulb,
  'eq-3': Sliders,
  'eq-4': Headphones,
  'eq-5': Music,
  'eq-6': Flame,
};

export default function App() {
  return (
    <div className="bg-brand-black text-brand-bone min-h-screen relative font-sans antialiased selection:bg-brand-signal selection:text-brand-black">
      {/* Fixed Navigation */}
      <Navbar />

      {/* Cinematic Spotlight Hero */}
      <Hero />

      {/* The Rig / Equipment section */}
      <section id="about" className="bg-brand-black-2 border-t border-brand-line py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full">
          {/* Section title */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="eyebrow mb-3">PROFESSIONAL HARDWARE</span>
              <h2 className="font-display text-4xl md:text-6xl text-brand-bone tracking-wide uppercase leading-none">
                The Stage Rig
              </h2>
            </div>
            <p className="max-w-md text-brand-bone-dim text-sm leading-relaxed">
              Every Divine performance runs on our dedicated, studio-caliber backline touring hardware — no last-minute rentals, no compromised frequencies.
            </p>
          </div>

          {/* Equipment Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-line">
            {equipmentData.map(eq => {
              const IconComp = iconMap[eq.id as keyof typeof iconMap] || Speaker;
              return (
                <div
                  key={eq.id}
                  className="bg-brand-black-2 p-8 md:p-10 hover:bg-brand-black-3 transition-all duration-400 group flex flex-col justify-between h-80 text-left border border-brand-line/20 hover:-translate-y-1"
                >
                  <div>
                    <span className="font-mono text-xs text-brand-gold tracking-widest block mb-4 uppercase">
                      {eq.num}
                    </span>
                    <IconComp className="w-10 h-10 text-brand-violet group-hover:text-brand-signal group-hover:rotate-6 transition-all duration-300 mb-6 stroke-[1.2]" />
                    <h3 className="font-display text-2xl text-brand-bone tracking-wide uppercase mb-3">
                      {eq.title}
                    </h3>
                  </div>
                  <p className="text-brand-bone-dim text-xs leading-relaxed">
                    {eq.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive live pre-show soundcheck synthesizer console */}
      <SoundcheckMixer />

      {/* Immersive 3D Concert Showcase */}
      <GigCarousel />

      {/* Tour log schedule list with live guest pass ticket creator */}
      <TourLog />

      {/* Venue Rig Calculator and Booking Wizard */}
      <BookingWizard />

      {/* Contact & Booking Direct Panel */}
      <section id="contact" className="bg-brand-black py-24 px-6 md:px-12 relative overflow-hidden">
        {/* Ambient radial lighting flares */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(139,92,246,0.12),transparent_70%)]" />

        <div className="max-w-5xl mx-auto w-full text-center relative z-10">
          <span className="eyebrow justify-center mb-4">LET'S DESIGN THE SHOW</span>
          <h2 className="font-display text-5xl md:text-8xl text-brand-bone tracking-wide uppercase leading-none mb-6">
            Book Divine
          </h2>
          <p className="max-w-md mx-auto text-brand-bone-dim text-sm md:text-base leading-relaxed mb-10">
            Tell us the date, the city, and the size of your venue — our sound engineering team will prepare a high-output touring system built to fill it perfectly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
            <a
              href="mailto:book@divinebandco.com"
              className="w-full sm:flex-1 font-mono text-xs tracking-widest uppercase bg-brand-bone text-brand-black py-4.5 px-6 border border-brand-bone hover:bg-brand-gold hover:border-brand-gold transition-all duration-300 font-bold flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4 text-brand-black" />
              book@divinebandco.com
            </a>
            <a
              href="tel:+910000000000"
              className="w-full sm:flex-1 font-mono text-xs tracking-widest uppercase bg-transparent text-brand-bone py-4.5 px-6 border border-brand-line hover:border-brand-gold transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-brand-gold" />
              +91 98765 43210
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6 font-mono text-[10px] text-brand-bone-dim uppercase tracking-widest">
            <span>MUMBAI HQ</span>
            <span>•</span>
            <span>AVAILABLE WORLDWIDE</span>
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-brand-black-2 border-t border-brand-line py-16 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          
          <div className="flex flex-col lg:flex-row justify-between gap-12 mb-12">
            <div>
              <a href="#top" className="font-display text-4xl tracking-widest text-brand-bone block mb-3 hover:text-brand-gold transition-colors">
                DIVINE
              </a>
              <p className="max-w-xs text-brand-bone-dim text-xs leading-relaxed">
                A high-fidelity live music band and sound engineering collective delivering premium acoustic sceneries worldwide.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-10 lg:gap-16 text-left">
              <div>
                <h5 className="font-mono text-[10px] tracking-widest text-brand-gold uppercase mb-4">
                  Navigate
                </h5>
                <ul className="space-y-2 text-xs font-mono text-brand-bone-dim">
                  <li>
                    <a href="#about" className="hover:text-brand-bone transition-colors">The Rig</a>
                  </li>
                  <li>
                    <a href="#soundcheck" className="hover:text-brand-bone transition-colors">Soundcheck</a>
                  </li>
                  <li>
                    <a href="#concerts" className="hover:text-brand-bone transition-colors">Concerts</a>
                  </li>
                  <li>
                    <a href="#booking" className="hover:text-brand-bone transition-colors">Rig Quote</a>
                  </li>
                </ul>
              </div>

              <div>
                <h5 className="font-mono text-[10px] tracking-widest text-brand-gold uppercase mb-4">
                  Connect
                </h5>
                <ul className="space-y-2 text-xs font-mono text-brand-bone-dim">
                  <li>
                    <a href="#" className="hover:text-brand-bone transition-colors flex items-center gap-1">
                      <Instagram className="w-3 h-3 text-brand-gold" /> Instagram
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-brand-bone transition-colors flex items-center gap-1">
                      <Youtube className="w-3 h-3 text-brand-gold" /> YouTube
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-brand-bone transition-colors flex items-center gap-1">
                      <Radio className="w-3 h-3 text-brand-gold" /> Spotify
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h5 className="font-mono text-[10px] tracking-widest text-brand-gold uppercase mb-4">
                  Inquiries
                </h5>
                <ul className="space-y-2 text-xs font-mono text-brand-bone-dim">
                  <li>
                    <span className="block text-brand-bone font-medium">Administration</span>
                    <a href="mailto:book@divinebandco.com" className="hover:text-brand-bone text-[11px]">book@divinebandco.com</a>
                  </li>
                  <li>
                    <span className="block text-brand-bone font-medium">Technical Crew</span>
                    <a href="mailto:foh@divinebandco.com" className="hover:text-brand-bone text-[11px]">foh@divinebandco.com</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-brand-line/40 pt-8 flex flex-col md:flex-row justify-between gap-4 font-mono text-[10px] text-brand-bone-dim">
            <span>© 2026 DIVINE BAND CO. ALL RIGHTS RESERVED.</span>
            <span className="flex items-center gap-1">
              ENGINEERED IN MUMBAI, IN <ExternalLink className="w-3 h-3" />
            </span>
          </div>

        </div>
      </footer>
    </div>
  );
}
