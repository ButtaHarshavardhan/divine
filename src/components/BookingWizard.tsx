import React, { useState } from 'react';
import { Sliders, Zap, Check, Music, Calendar, MapPin, Calculator, Mail, User } from 'lucide-react';
import { servicesData } from '../data';

export default function BookingWizard() {
  const [eventType, setEventType] = useState('Concert');
  const [capacity, setCapacity] = useState('1k-5k');
  const [usePyro, setUsePyro] = useState(false);
  const [useVideo, setUseVideo] = useState(false);
  const [useIem, setUseIem] = useState(true);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [date, setDate] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  // Dynamically calculate rig specifications
  const getCalculatedRig = () => {
    let speakers = '8 Line-Array Boxes (4 per side)';
    let subs = '4 Cardioid Subwoofers';
    let lighting = '12 DMX Moving Heads';
    let power = '32A Three-Phase Feed';
    let crew = '4 Audio/Visual Technicians';
    let setupTime = '4 Hours Load-In';

    if (capacity === 'under-1k') {
      speakers = '8 Line-Array Boxes (4 per side)';
      subs = '4 High-Excursion Subwoofers';
      lighting = '12 Intelligent Moving Heads';
      power = '32A Single-Phase';
      crew = '3 Audio/Visual Technicians';
      setupTime = '3 Hours Setup';
    } else if (capacity === '1k-5k') {
      speakers = '16 Line-Array Boxes (8 per side)';
      subs = '10 Cardioid Subwoofer Arrays';
      lighting = '28 DMX Moving Heads & Lasers';
      power = '63A Three-Phase Feed';
      crew = '6 Riggers & Systems Engineers';
      setupTime = '5 Hours Load-In';
    } else if (capacity === '5k-15k') {
      speakers = '24 Flying Line-Array Boxes + Sidefills';
      subs = '16 Cardioid Ground Stack Subs';
      lighting = '48 Profile/Beam Fixtures & CO2 jets';
      power = '125A Three-Phase Feed';
      crew = '12 Professional Crew Members';
      setupTime = '8 Hours Rigging';
    } else if (capacity === 'over-15k') {
      speakers = '36 Flying Boxes, Delay Towers & Outfills';
      subs = '24 Flyable Cardioid Sub Arrays';
      lighting = '84 Pixel-Mapped Heads, High-Intensity Pyro';
      power = 'Dual redundant 125A Feeds';
      crew = '22 Specialist Engineers & Certified Pyro Team';
      setupTime = '14 Hours Advanced Rigging';
    }

    return { speakers, subs, lighting, power, crew, setupTime };
  };

  const rig = getCalculatedRig();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !city || !date) {
      alert("Please fill in all details to run the projection calculation.");
      return;
    }
    const rand = Math.floor(1000 + Math.random() * 9000);
    setBookingId(`DVN-2026-${rand}`);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setName('');
    setEmail('');
    setCity('');
    setDate('');
  };

  return (
    <section id="booking" className="bg-brand-black-2 border-t border-brand-line py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="eyebrow mb-3">SYSTEM CONFIGURATOR</span>
            <h2 className="font-display text-4xl md:text-6xl text-brand-bone tracking-wide uppercase leading-none">
              Rig Calculator & Booking
            </h2>
          </div>
          <p className="max-w-md text-brand-bone-dim text-sm leading-relaxed">
            Specify the scope of your concert and immediately generate a synchronized sound, lighting, and power distribution quote tailored to your venue footprint.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* LEFT: Rig Selection Control Console */}
          <div className="bg-brand-black border border-brand-line p-6 md:p-8 rounded-sm">
            <h3 className="font-display text-2xl text-brand-bone tracking-wide uppercase mb-6 flex items-center gap-2 border-b border-brand-line/30 pb-3">
              <Calculator className="w-5 h-5 text-brand-gold" />
              Rig Selector Controls
            </h3>

            {/* Event Category Selector */}
            <div className="mb-6">
              <label className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block mb-3">
                01 / Event Category
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Concert / Tour', value: 'Concert' },
                  { label: 'Corporate Gala', value: 'Corporate' },
                  { label: 'Private Event', value: 'Private' },
                  { label: 'Studio Multitrack', value: 'Studio' }
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setEventType(opt.value)}
                    className={`font-mono text-xs py-3 border tracking-wider transition-all duration-300 rounded-xs ${
                      eventType === opt.value
                        ? 'border-brand-violet text-brand-violet bg-brand-violet/5'
                        : 'border-brand-line text-brand-bone-dim hover:text-brand-bone'
                    }`}
                  >
                    {opt.label.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Capacity Footprint Selector */}
            <div className="mb-6">
              <label className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block mb-3">
                02 / Venue Crowd Footprint
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: '<1K', value: 'under-1k' },
                  { label: '1K-5K', value: '1k-5k' },
                  { label: '5K-15K', value: '5k-15k' },
                  { label: '15K+', value: 'over-15k' }
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setCapacity(opt.value)}
                    className={`font-mono text-xs py-2.5 border transition-all duration-300 rounded-xs ${
                      capacity === opt.value
                        ? 'border-brand-signal text-brand-signal bg-brand-signal/5 font-semibold'
                        : 'border-brand-line text-brand-bone-dim hover:text-brand-bone'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scenography Extras */}
            <div className="mb-8">
              <label className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block mb-3">
                03 / Production Integrations
              </label>
              <div className="flex flex-col gap-3">
                {/* Pyro Toggle */}
                <button
                  onClick={() => setUsePyro(!usePyro)}
                  className={`flex items-center justify-between p-4 border rounded-xs transition-all duration-300 text-left ${
                    usePyro ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-line'
                  }`}
                >
                  <div>
                    <span className="font-mono text-xs text-brand-bone block font-semibold">
                      PYROTECHNICS & ATMOSPHERICS
                    </span>
                    <span className="text-[11px] text-brand-bone-dim">
                      Active DMX CO2 burst units, low-fog modules, cold spark jets
                    </span>
                  </div>
                  <div className={`w-5 h-5 border flex items-center justify-center ${
                    usePyro ? 'border-brand-gold text-brand-gold' : 'border-brand-line'
                  }`}>
                    {usePyro && <Check className="w-3.5 h-3.5" />}
                  </div>
                </button>

                {/* 4K Multi-angle Video */}
                <button
                  onClick={() => setUseVideo(!useVideo)}
                  className={`flex items-center justify-between p-4 border rounded-xs transition-all duration-300 text-left ${
                    useVideo ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-line'
                  }`}
                >
                  <div>
                    <span className="font-mono text-xs text-brand-bone block font-semibold">
                      MULTITRACK MASTER RECORDING
                    </span>
                    <span className="text-[11px] text-brand-bone-dim">
                      Up to 96 dry audio stems + 4K multi-camera synchronized outputs
                    </span>
                  </div>
                  <div className={`w-5 h-5 border flex items-center justify-center ${
                    useVideo ? 'border-brand-gold text-brand-gold' : 'border-brand-line'
                  }`}>
                    {useVideo && <Check className="w-3.5 h-3.5" />}
                  </div>
                </button>

                {/* Wireless IEMs */}
                <button
                  onClick={() => setUseIem(!useIem)}
                  className={`flex items-center justify-between p-4 border rounded-xs transition-all duration-300 text-left ${
                    useIem ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-line'
                  }`}
                >
                  <div>
                    <span className="font-mono text-xs text-brand-bone block font-semibold">
                      WIRELESS BAND MONITORS (IEM)
                    </span>
                    <span className="text-[11px] text-brand-bone-dim">
                      Ultra low-latency dual wireless monitor feeds for musicians
                    </span>
                  </div>
                  <div className={`w-5 h-5 border flex items-center justify-center ${
                    useIem ? 'border-brand-gold text-brand-gold' : 'border-brand-line'
                  }`}>
                    {useIem && <Check className="w-3.5 h-3.5" />}
                  </div>
                </button>
              </div>
            </div>

            {/* Generated Rig Specifications Sheet */}
            <div className="border border-brand-line bg-brand-black-2 p-5 rounded-sm">
              <span className="font-mono text-[9px] tracking-widest text-brand-gold uppercase block mb-3">
                LIVE SPEC PROJECTION:
              </span>
              <ul className="space-y-2 font-mono text-[11px] text-brand-bone-dim">
                <li className="flex justify-between border-b border-brand-line/20 pb-2">
                  <span>LINE ARRAY SOUND:</span>
                  <span className="text-brand-bone text-right font-medium">{rig.speakers}</span>
                </li>
                <li className="flex justify-between border-b border-brand-line/20 pb-2">
                  <span>SUBWOOFER ARRANGEMENT:</span>
                  <span className="text-brand-bone text-right font-medium">{rig.subs}</span>
                </li>
                <li className="flex justify-between border-b border-brand-line/20 pb-2">
                  <span>DMX LIGHTING FIXTURES:</span>
                  <span className="text-brand-bone text-right font-medium">{rig.lighting}</span>
                </li>
                <li className="flex justify-between border-b border-brand-line/20 pb-2">
                  <span>POWER INPUT SPEC:</span>
                  <span className="text-brand-bone text-right font-medium text-brand-signal">{rig.power}</span>
                </li>
                <li className="flex justify-between border-b border-brand-line/20 pb-2">
                  <span>SETUP CREW ALLOCATED:</span>
                  <span className="text-brand-bone text-right font-medium">{rig.crew}</span>
                </li>
                <li className="flex justify-between">
                  <span>CREW SETUP DURATION:</span>
                  <span className="text-brand-gold text-right font-semibold">{rig.setupTime}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT: Dynamic Enquiry / Booking Confirmation Module */}
          <div className="bg-brand-black border border-brand-line p-6 md:p-8 rounded-sm relative h-full">
            {!isSubmitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-5 flex flex-col justify-between h-full">
                <div>
                  <h3 className="font-display text-2xl text-brand-bone tracking-wide uppercase mb-3 flex items-center gap-2 border-b border-brand-line/30 pb-3">
                    <Mail className="w-5 h-5 text-brand-gold" />
                    Enquire Rig Specs
                  </h3>
                  <p className="text-brand-bone-dim text-xs leading-relaxed mb-6">
                    Enter your tour information below to lock in these projected sound/lighting setups. Our systems administrator will follow up with complete pricing quotes.
                  </p>

                  <div className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="font-mono text-[10px] tracking-widest text-brand-bone-dim uppercase block mb-1.5">
                        Your Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-bone-dim/40" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Devin Jones"
                          className="w-full bg-brand-black-2 border border-brand-line/60 rounded-sm py-3 pl-11 pr-4 text-sm text-brand-bone focus:outline-none focus:border-brand-gold font-sans"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="font-mono text-[10px] tracking-widest text-brand-bone-dim uppercase block mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-bone-dim/40" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="dj@eventproduction.com"
                          className="w-full bg-brand-black-2 border border-brand-line/60 rounded-sm py-3 pl-11 pr-4 text-sm text-brand-bone focus:outline-none focus:border-brand-gold font-sans"
                        />
                      </div>
                    </div>

                    {/* Date and City */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="font-mono text-[10px] tracking-widest text-brand-bone-dim uppercase block mb-1.5">
                          Target Gig Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-bone-dim/40" />
                          <input
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full bg-brand-black-2 border border-brand-line/60 rounded-sm py-3 pl-11 pr-4 text-sm text-brand-bone focus:outline-none focus:border-brand-gold font-sans"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="font-mono text-[10px] tracking-widest text-brand-bone-dim uppercase block mb-1.5">
                          Venue City, State
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-bone-dim/40" />
                          <input
                            type="text"
                            required
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Mumbai, MH"
                            className="w-full bg-brand-black-2 border border-brand-line/60 rounded-sm py-3 pl-11 pr-4 text-sm text-brand-bone focus:outline-none focus:border-brand-gold font-sans"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full font-mono text-xs tracking-widest uppercase bg-brand-bone text-brand-black py-4 border border-brand-bone hover:-translate-y-0.5 transition-all duration-300 shadow-lg font-bold mt-8"
                >
                  INQUIRE THIS RIG SPECIFICATION
                </button>
              </form>
            ) : (
              /* Success confirmation state */
              <div className="flex flex-col justify-between h-full text-left py-4">
                <div>
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400 mb-6">
                    <Check className="w-6 h-6" />
                  </div>

                  <h3 className="font-display text-3xl text-brand-bone tracking-wide uppercase mb-2">
                    Projection Created!
                  </h3>
                  <div className="font-mono text-xs text-brand-gold mb-6 tracking-wider">
                    BOOKING REFERENCE: {bookingId}
                  </div>

                  <div className="border border-emerald-500/30 bg-emerald-500/5 p-4 mb-6 rounded-sm">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block uppercase mb-1">
                      System Status: Allocated
                    </span>
                    <p className="text-[11px] text-brand-bone-dim leading-relaxed">
                      Rig configuration for <b>{name}</b> in <b>{city}</b> scheduled for review on <b>{date}</b>. A complete quotation with line-item equipment details has been synchronized to <b>{email}</b>.
                    </p>
                  </div>

                  {/* Simulated Receipt Details */}
                  <div className="bg-brand-black-2 border border-brand-line/60 p-4 rounded-xs text-[11px] font-mono space-y-2 text-brand-bone-dim">
                    <div className="flex justify-between">
                      <span>INQUIRY CODE:</span>
                      <span className="text-brand-bone">{bookingId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>AUDIENCE SCALE:</span>
                      <span className="text-brand-bone uppercase">{capacity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SOUND ARRAY:</span>
                      <span className="text-brand-bone truncate max-w-[200px]">{rig.speakers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>DMX CONTROLLER:</span>
                      <span className="text-brand-bone truncate max-w-[200px]">{rig.lighting}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>PYROTECHNICS INTEGRATED:</span>
                      <span className="text-brand-bone">{usePyro ? 'YES (DMX TRIGGERED)' : 'NO'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>RECORDING STATIONS:</span>
                      <span className="text-brand-bone">{useVideo ? 'YES (96-CH STEMS)' : 'NO'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-8">
                  <button
                    onClick={handleReset}
                    className="flex-1 font-mono text-[10px] tracking-widest uppercase border border-brand-line text-brand-bone-dim hover:text-brand-bone hover:border-brand-bone py-3.5 transition-all duration-300"
                  >
                    CALCULATE ANOTHER RIG
                  </button>
                  <a
                    href="mailto:book@divinebandco.com"
                    className="flex-1 font-mono text-[10px] tracking-widest uppercase bg-brand-gold text-brand-black py-3.5 text-center transition-all duration-300 font-bold"
                  >
                    EMAIL ADMIN DIRECT
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Section B: Grid presentation of Booking Categories */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map(svc => (
            <div key={svc.id} className="bg-brand-black border border-brand-line p-6 text-left relative group">
              <span className="font-display text-4xl text-brand-gold/20 group-hover:text-brand-gold/40 transition-colors duration-300 block mb-4">
                {svc.idx}
              </span>
              <h4 className="font-display text-xl text-brand-bone tracking-wide uppercase mb-3">
                {svc.title}
              </h4>
              <p className="text-brand-bone-dim text-xs leading-relaxed mb-4">
                {svc.description}
              </p>
              <ul className="space-y-1">
                {svc.details.map((detail, idx) => (
                  <li key={idx} className="font-mono text-[9px] text-brand-bone-dim/80 flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-brand-signal rounded-full" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
