import { useState, useEffect } from 'react';
import { Play, Sparkles, Sliders, Zap } from 'lucide-react';

export default function Hero() {
  const [beamColor, setBeamColor] = useState<'violet' | 'red' | 'gold' | 'stealth'>('violet');
  const [stats, setStats] = useState({ shows: 0, cities: 0, audience: 0 });

  // Custom beam styling maps
  const beamStyles = {
    violet: {
      grad1: 'linear-gradient(to bottom, rgba(139,92,246,0.6), rgba(139,92,246,0))',
      grad2: 'linear-gradient(to bottom, rgba(255,59,84,0.3), rgba(255,59,84,0))',
      grad3: 'linear-gradient(to bottom, rgba(139,92,246,0.4), rgba(139,92,246,0))',
      bg: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(139,92,246,0.22), transparent 60%)'
    },
    red: {
      grad1: 'linear-gradient(to bottom, rgba(255,59,84,0.6), rgba(255,59,84,0))',
      grad2: 'linear-gradient(to bottom, rgba(255,100,50,0.4), rgba(255,100,50,0))',
      grad3: 'linear-gradient(to bottom, rgba(255,59,84,0.5), rgba(255,59,84,0))',
      bg: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,59,84,0.25), transparent 60%)'
    },
    gold: {
      grad1: 'linear-gradient(to bottom, rgba(216,178,92,0.6), rgba(216,178,92,0))',
      grad2: 'linear-gradient(to bottom, rgba(251,191,36,0.4), rgba(251,191,36,0))',
      grad3: 'linear-gradient(to bottom, rgba(216,178,92,0.5), rgba(216,178,92,0))',
      bg: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(216,178,92,0.22), transparent 60%)'
    },
    stealth: {
      grad1: 'linear-gradient(to bottom, transparent, transparent)',
      grad2: 'linear-gradient(to bottom, transparent, transparent)',
      grad3: 'linear-gradient(to bottom, transparent, transparent)',
      bg: 'none'
    }
  };

  // Parallax effect on mouse move
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      setMouseOffset({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Stats counting animation
  useEffect(() => {
    let showCount = 0;
    let cityCount = 0;
    let audienceCount = 0;

    const interval = setInterval(() => {
      let updated = false;
      if (showCount < 187) {
        showCount = Math.min(187, showCount + 3);
        updated = true;
      }
      if (cityCount < 42) {
        cityCount = Math.min(42, cityCount + 1);
        updated = true;
      }
      if (audienceCount < 950) {
        audienceCount = Math.min(950, audienceCount + 15);
        updated = true;
      }

      setStats({ shows: showCount, cities: cityCount, audience: audienceCount });

      if (!updated) {
        clearInterval(interval);
      }
    }, 20);

    return () => clearInterval(interval);
  }, []);

  const currentTheme = beamStyles[beamColor];

  return (
    <header
      id="top"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-32"
      style={{
        background: `
          ${currentTheme.bg},
          radial-gradient(ellipse 50% 40% at 80% 100%, rgba(255,59,84,0.12), transparent 60%),
          var(--black)
        `,
        transition: 'background 0.8s ease'
      }}
    >
      {/* Immersive 3D Parallax Background Image Layer (Rotated as Landscape and Sized to Fit Screen) */}
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none transition-transform duration-300 ease-out"
        style={{
          transform: `translateX(${mouseOffset.x * -0.4}px) translateY(${mouseOffset.y * -0.4}px)`
        }}
      >
        <div
          className="absolute top-1/2 left-1/2 w-[100vh] h-[100vw] bg-cover bg-center opacity-25 md:opacity-35"
          style={{
            backgroundImage: `url('https://res.cloudinary.com/yhvhziyd/image/upload/f_auto,q_auto/Brook___One_Piece_1_burdct')`,
            transform: 'translate(-50%, -50%) rotate(-90deg) scale(1.6)',
            mixBlendMode: 'luminosity'
          }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Swaying Beam Light Rig */}
      <div
        className="absolute inset-0 z-0 pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translateX(${mouseOffset.x}px) translateY(${mouseOffset.y}px)`,
          perspective: '1200px'
        }}
      >
        <div
          className="swaying-beam absolute top-[-10%] w-[3px] h-[130%] origin-top filter blur-[2px] opacity-60"
          style={{
            left: '18%',
            background: currentTheme.grad1,
            animationDuration: '7s'
          }}
        />
        <div
          className="swaying-beam absolute top-[-10%] w-[3px] h-[130%] origin-top filter blur-[2px] opacity-50"
          style={{
            left: '42%',
            background: currentTheme.grad2,
            animationDuration: '9s',
            animationDelay: '-2s'
          }}
        />
        <div
          className="swaying-beam absolute top-[-10%] w-[3px] h-[130%] origin-top filter blur-[2px] opacity-40"
          style={{
            left: '64%',
            background: currentTheme.grad3,
            animationDuration: '8s',
            animationDelay: '-4s'
          }}
        />
        <div
          className="swaying-beam absolute top-[-10%] w-[3px] h-[130%] origin-top filter blur-[2px] opacity-50"
          style={{
            left: '84%',
            background: currentTheme.grad1,
            animationDuration: '11s',
            animationDelay: '-1s'
          }}
        />
      </div>

      <div className="grain-overlay" />

      {/* Hero Core Content */}
      <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col items-start">
        <div className="hero-eyebrow eyebrow mb-6 opacity-0 animate-[rise_0.8s_ease_forwards_0.2s]">
          Live Sound & Performance Co.
        </div>

        <h1 className="font-display text-[min(64px,12vw)] md:text-[clamp(64px,10vw,140px)] uppercase tracking-wide leading-[0.95] text-brand-bone mb-6">
          <span className="block shimmer-text font-display">DIVINE</span>
          <span
            className="block text-transparent font-display"
            style={{ WebkitTextStroke: '1px rgba(241, 237, 228, 0.4)' }}
          >
            ON STAGE
          </span>
        </h1>

        <p className="max-w-xl text-brand-bone-dim text-base md:text-lg leading-relaxed mb-8 opacity-0 animate-[rise_0.9s_ease_forwards_0.6s]">
          A professional, full-production touring band powered by advanced line-array rigs, customized DMX lighting setups, and an audio engineering crew that makes every arena respond with pristine, studio-grade detail.
        </p>

        {/* Live Rig Color Controls - Interactivity */}
        <div className="mb-8 opacity-0 animate-[rise_0.9s_ease_forwards_0.75s] flex flex-col gap-3">
          <span className="font-mono text-[10px] tracking-widest text-brand-gold uppercase flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-brand-gold fill-brand-gold" />
            Stage Rig Console (Live Light Controls)
          </span>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => setBeamColor('violet')}
              className={`font-mono text-[11px] tracking-wider px-3.5 py-1.5 border transition-all duration-300 ${
                beamColor === 'violet'
                  ? 'bg-brand-violet text-brand-bone border-brand-violet'
                  : 'bg-brand-black-2 text-brand-bone-dim border-brand-line hover:text-brand-bone'
              }`}
            >
              VIOLET FLOOD
            </button>
            <button
              onClick={() => setBeamColor('red')}
              className={`font-mono text-[11px] tracking-wider px-3.5 py-1.5 border transition-all duration-300 ${
                beamColor === 'red'
                  ? 'bg-brand-signal text-brand-bone border-brand-signal'
                  : 'bg-brand-black-2 text-brand-bone-dim border-brand-line hover:text-brand-bone'
              }`}
            >
              CYBERPUNK RED
            </button>
            <button
              onClick={() => setBeamColor('gold')}
              className={`font-mono text-[11px] tracking-wider px-3.5 py-1.5 border transition-all duration-300 ${
                beamColor === 'gold'
                  ? 'bg-brand-gold text-brand-black border-brand-gold font-medium'
                  : 'bg-brand-black-2 text-brand-bone-dim border-brand-line hover:text-brand-bone'
              }`}
            >
              GOLDEN FLARE
            </button>
            <button
              onClick={() => setBeamColor('stealth')}
              className={`font-mono text-[11px] tracking-wider px-3.5 py-1.5 border transition-all duration-300 ${
                beamColor === 'stealth'
                  ? 'bg-brand-bone-dim text-brand-black border-brand-bone-dim font-medium'
                  : 'bg-brand-black-2 text-brand-bone-dim border-brand-line hover:text-brand-bone'
              }`}
            >
              STEALTH BLACK
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 opacity-0 animate-[rise_0.9s_ease_forwards_0.9s]">
          <a
            href="#soundcheck"
            className="font-mono text-xs tracking-widest uppercase bg-brand-bone text-brand-black px-8 py-4 border border-brand-bone hover:-translate-y-1 transition-all duration-300 shadow-lg flex items-center gap-2 font-semibold"
          >
            <Play className="w-3.5 h-3.5 fill-brand-black text-brand-black" />
            Soundcheck Mixer
          </a>
          <a
            href="#booking"
            className="font-mono text-xs tracking-widest uppercase text-brand-bone hover:bg-brand-bone hover:text-brand-black px-8 py-4 border border-brand-bone/30 hover:border-brand-bone hover:-translate-y-1 transition-all duration-300"
          >
            Calculate Rig Quote
          </a>
        </div>
      </div>

      {/* Downward Scroll indicator */}
      <div className="absolute bottom-32 left-6 md:left-12 z-10 flex items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-brand-bone-dim uppercase">
        <div className="relative w-[1px] h-10 bg-brand-bone/20 overflow-hidden">
          <div className="drip-animation absolute top-0 left-0 w-full h-full bg-brand-gold" />
        </div>
        SCROLL SYSTEM
      </div>

      {/* High contrast statistic values */}
      <div className="absolute bottom-0 left-0 right-0 z-10 glass-panel border-t border-brand-line bg-brand-black/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-2 md:grid-cols-4">
          <div className="px-6 py-5 border-r border-brand-line/60">
            <b className="font-display text-2xl md:text-3xl text-brand-bone block leading-none mb-1">
              {stats.shows}+
            </b>
            <span className="font-mono text-[10px] text-brand-bone-dim uppercase tracking-widest block">
              Shows Performed
            </span>
          </div>
          <div className="px-6 py-5 border-r border-brand-line/60">
            <b className="font-display text-2xl md:text-3xl text-brand-bone block leading-none mb-1">
              {stats.cities}+
            </b>
            <span className="font-mono text-[10px] text-brand-bone-dim uppercase tracking-widest block">
              Cities Toured
            </span>
          </div>
          <div className="px-6 py-5 border-r border-brand-line/60">
            <b className="font-display text-2xl md:text-3xl text-brand-bone block leading-none mb-1">
              {stats.audience}K+
            </b>
            <span className="font-mono text-[10px] text-brand-bone-dim uppercase tracking-widest block">
              Audience Crowds
            </span>
          </div>
          <div className="px-6 py-5">
            <b className="font-display text-2xl md:text-3xl text-brand-gold block leading-none mb-1">
              4.92<span className="text-xs text-brand-bone-dim font-sans font-normal">/5</span>
            </b>
            <span className="font-mono text-[10px] text-brand-bone-dim uppercase tracking-widest block">
              Avg Venue Rating
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
