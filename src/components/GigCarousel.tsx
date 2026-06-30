import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Users, Calendar, Sliders, Sparkles } from 'lucide-react';
import { gigsData } from '../data';

export default function GigCarousel() {
  const [current, setCurrent] = useState(0);
  const total = gigsData.length;
  const autoPlayRef = useRef<any>(null);

  const resetAutoplay = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      goTo(current + 1);
    }, 6000);
  };

  const goTo = (index: number) => {
    setCurrent((index + total) % total);
  };

  useEffect(() => {
    resetAutoplay();
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [current]);

  const activeGig = gigsData[current];

  // Helper to compute inline styles for the 3D stack
  const getGigStyles = (index: number) => {
    let offset = index - current;
    // Circular calculations
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);

    // If completely outside visual field
    if (abs > 2) {
      return {
        opacity: 0,
        pointerEvents: 'none' as const,
        transform: `translateX(${offset > 0 ? 300 : -300}px) translateZ(-900px) rotateY(${offset * -40}deg) scale(0.6)`,
        zIndex: 1
      };
    }

    const isCenter = offset === 0;
    // Math to match the original layout proportions beautifully
    const x = offset * 280;
    const z = -abs * 240;
    const rotY = offset * -32;
    const scale = isCenter ? 1.0 : 0.82;
    const opacity = isCenter ? 1.0 : (abs === 1 ? 0.55 : 0.22);
    const blur = isCenter ? '0px' : '1.5px';

    return {
      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg) scale(${scale})`,
      opacity,
      zIndex: 100 - abs,
      filter: `blur(${blur})`,
      pointerEvents: isCenter ? ('auto' as const) : ('none' as const)
    };
  };

  return (
    <section id="concerts" className="bg-brand-black border-t border-brand-line py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="eyebrow mb-3">CONCERTS & SCENOGRAPHY</span>
            <h2 className="font-display text-4xl md:text-6xl text-brand-bone tracking-wide uppercase leading-none">
              Concerts We've<br />Lit Up
            </h2>
          </div>
          <p className="max-w-md text-brand-bone-dim text-sm leading-relaxed">
            Every card represents a bespoke live sound and visual design production. Click, swipe, or use indicators to explore the detailed gig backline reports.
          </p>
        </div>

        {/* 3D Theatre Stage Container */}
        <div className="relative h-[480px] md:h-[560px] flex items-center justify-center w-full" style={{ perspective: '1600px' }}>
          <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            {gigsData.map((gig, idx) => {
              const isCenter = idx === current;
              return (
                <div
                  key={gig.id}
                  onClick={() => goTo(idx)}
                  className="absolute w-[290px] h-[390px] md:w-[340px] md:h-[460px] cursor-pointer bg-brand-black-3 border border-brand-line/60 rounded-sm overflow-hidden shadow-2xl transition-all duration-700 ease-out flex flex-col justify-end p-6 md:p-8"
                  style={{
                    ...getGigStyles(idx),
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* Backdrop Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                    style={{ backgroundImage: `url('${gig.img}')` }}
                    referrerPolicy="no-referrer"
                  />
                  {/* Overlay Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent opacity-95" />

                  {/* Gig Contents */}
                  <div className="relative z-10 text-left">
                    <span className="font-mono text-[10px] uppercase text-brand-gold tracking-widest block mb-1.5 font-medium">
                      {gig.tag}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl text-brand-bone mb-2 tracking-wide uppercase leading-tight">
                      {gig.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-brand-bone-dim font-mono text-[11px] mb-3">
                      <MapPin className="w-3.5 h-3.5 text-brand-signal" />
                      {gig.city}
                    </div>

                    <div className="flex gap-4 border-t border-brand-line/40 pt-3 text-[10px] font-mono text-brand-bone-dim">
                      <span>{gig.date}</span>
                      <span>•</span>
                      <span>{gig.crowd} audience</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Manual Stage Arrows and Dot Trackers */}
        <div className="flex flex-col items-center justify-center gap-6 mt-8">
          <div className="flex items-center gap-6">
            <button
              onClick={() => goTo(current - 1)}
              className="w-12 h-12 rounded-full border border-brand-line hover:border-brand-bone flex items-center justify-center text-brand-bone hover:bg-brand-bone hover:text-brand-black transition-all duration-300"
              aria-label="Previous Concert"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {gigsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goTo(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === current ? 'bg-brand-signal scale-125' : 'bg-brand-line'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(current + 1)}
              className="w-12 h-12 rounded-full border border-brand-line hover:border-brand-bone flex items-center justify-center text-brand-bone hover:bg-brand-bone hover:text-brand-black transition-all duration-300"
              aria-label="Next Concert"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic Selected Gig Specifications Drawer Panel */}
        <div className="mt-16 bg-brand-black-2 border border-brand-line p-6 md:p-8 rounded-sm text-left grid grid-cols-1 lg:grid-cols-3 gap-8 shadow-xl">
          <div className="lg:border-r lg:border-brand-line/40 pr-0 lg:pr-8">
            <span className="font-mono text-[10px] tracking-widest text-brand-gold uppercase flex items-center gap-1.5 mb-2">
              <Sliders className="w-3.5 h-3.5 text-brand-gold" />
              Venue Specifications
            </span>
            <h4 className="font-display text-2xl text-brand-bone mb-3 tracking-wide uppercase leading-tight">
              {activeGig.venueName}
            </h4>
            <div className="flex flex-wrap gap-4 font-mono text-[11px] text-brand-bone-dim">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-brand-signal" />
                {activeGig.date}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-brand-violet" />
                {activeGig.crowd} CAPACITY
              </span>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-brand-gold uppercase flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                Rig Scenography & Backline Notes
              </span>
              <p className="text-brand-bone-dim text-sm leading-relaxed mb-5">
                {activeGig.description}
              </p>
            </div>

            <div>
              <span className="font-mono text-[10px] tracking-widest text-brand-bone-dim uppercase block mb-3">
                HIGHLIGHT ENGINEERING RECONSTRUCTS:
              </span>
              <div className="flex flex-wrap gap-2">
                {activeGig.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="font-mono text-[10px] px-3 py-1.5 bg-brand-black border border-brand-line text-brand-gold"
                  >
                    {h.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
