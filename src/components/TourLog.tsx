import React, { useState } from 'react';
import { Calendar, MapPin, Search, Tag, Sliders, Ticket, Check, X } from 'lucide-react';
import { tourDatesData } from '../data';
import { TourDate } from '../types';

export default function TourLog() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | 'Upcoming' | 'Completed'>('All');
  const [selectedGigForPass, setSelectedGigForPass] = useState<TourDate | null>(null);

  // VIP Reservation Form States
  const [vipName, setVipName] = useState('');
  const [vipCount, setVipCount] = useState(2);
  const [vipSubmitted, setVipSubmitted] = useState(false);
  const [vipPassCode, setVipPassCode] = useState('');

  // Handle Filtering
  const filteredDates = tourDatesData.filter(tour => {
    const matchesSearch =
      tour.title.toLowerCase().includes(search.toLowerCase()) ||
      tour.city.toLowerCase().includes(search.toLowerCase());

    if (filter === 'All') return matchesSearch;
    return matchesSearch && tour.status === filter;
  });

  const handleOpenReserve = (tour: TourDate) => {
    if (tour.status === 'Completed') return;
    setSelectedGigForPass(tour);
    setVipSubmitted(false);
    setVipName('');
    setVipCount(2);
  };

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vipName) {
      alert("Please enter a name for the guestlist.");
      return;
    }
    const rand = Math.floor(100000 + Math.random() * 900000);
    setVipPassCode(`DIVINE-VIP-${rand}`);
    setVipSubmitted(true);
  };

  return (
    <section id="tourlog" className="bg-brand-black border-t border-brand-line py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="eyebrow mb-3">ROUTE & SCHEDULE</span>
            <h2 className="font-display text-4xl md:text-6xl text-brand-bone tracking-wide uppercase">
              The Tour Log
            </h2>
          </div>
          <p className="max-w-md text-brand-bone-dim text-sm leading-relaxed">
            Every gig we've loaded, soundchecked, and played to the very last row. Check our upcoming dates or explore our complete historic run.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-brand-black-2 p-4 border border-brand-line rounded-xs">
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {(['All', 'Upcoming', 'Completed'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`font-mono text-xs px-4 py-2 border transition-all duration-300 rounded-xs flex-1 sm:flex-initial ${
                  filter === f
                    ? 'border-brand-gold text-brand-gold bg-brand-gold/5'
                    : 'border-brand-line text-brand-bone-dim hover:text-brand-bone'
                }`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-bone-dim/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by city or tour..."
              className="w-full bg-brand-black border border-brand-line/60 rounded-sm py-2.5 pl-10 pr-4 text-xs text-brand-bone focus:outline-none focus:border-brand-gold font-sans"
            />
          </div>
        </div>

        {/* Tour Dates List */}
        <div className="border-t border-brand-line">
          {filteredDates.length > 0 ? (
            filteredDates.map((tour, idx) => {
              const isCompleted = tour.status === 'Completed';
              return (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center py-6 border-b border-brand-line hover:bg-brand-black-2/30 px-4 transition-all duration-300 group"
                >
                  {/* Date Column */}
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <Calendar className="w-4 h-4 text-brand-gold" />
                    <span className="text-brand-gold font-medium tracking-wide">{tour.date}</span>
                  </div>

                  {/* Title/City Column */}
                  <div className="md:col-span-2 text-left">
                    <h4 className="font-sans font-bold text-lg text-brand-bone group-hover:text-brand-gold transition-colors duration-300">
                      {tour.title}
                    </h4>
                    <span className="font-mono text-xs text-brand-bone-dim flex items-center gap-1.5 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-signal" />
                      {tour.city}
                    </span>
                  </div>

                  {/* Actions Column */}
                  <div className="flex items-center justify-between md:justify-end gap-4 w-full">
                    <span className="font-mono text-[10px] text-brand-bone-dim tracking-widest uppercase">
                      {tour.capacity}
                    </span>

                    {isCompleted ? (
                      <span className="font-mono text-[9px] tracking-widest px-2.5 py-1.5 bg-brand-black-3 border border-brand-line text-brand-bone-dim uppercase">
                        PAST DATE
                      </span>
                    ) : (
                      <button
                        onClick={() => handleOpenReserve(tour)}
                        className="font-mono text-[10px] tracking-widest px-4 py-2 bg-brand-gold text-brand-black font-bold hover:bg-brand-bone hover:-translate-y-0.5 transition-all duration-300 uppercase flex items-center gap-1"
                      >
                        <Ticket className="w-3.5 h-3.5" />
                        RESERVE VIP
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center font-mono text-xs text-brand-bone-dim">
              No dates match your selected search criteria.
            </div>
          )}
        </div>

        {/* VIP PASS MODAL DIALOG POPUP */}
        {selectedGigForPass && (
          <div className="fixed inset-0 bg-brand-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-brand-black-2 border border-brand-gold/30 p-6 md:p-8 rounded-sm max-w-md w-full relative shadow-2xl">
              <button
                onClick={() => setSelectedGigForPass(null)}
                className="absolute top-4 right-4 text-brand-bone-dim hover:text-brand-bone"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {!vipSubmitted ? (
                <form onSubmit={handleReserveSubmit} className="space-y-4 text-left">
                  <span className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block">
                    EXCLUSIVE GUESTLIST ACCESS
                  </span>
                  <h3 className="font-display text-2xl text-brand-bone uppercase tracking-wide">
                    Reserve Passes
                  </h3>
                  <div className="border-b border-brand-line/40 pb-3 font-mono text-xs text-brand-bone-dim space-y-1">
                    <div>TOUR: <span className="text-brand-bone font-medium">{selectedGigForPass.title}</span></div>
                    <div>CITY: <span className="text-brand-bone font-medium">{selectedGigForPass.city}</span></div>
                    <div>DATE: <span className="text-brand-bone font-medium">{selectedGigForPass.date}</span></div>
                  </div>

                  <p className="text-brand-bone-dim text-xs leading-relaxed">
                    We reserve a select block of front-of-house guest passes for local sound engineers, promoters, and audiophiles. Enter details to claim your pass.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-brand-bone-dim uppercase block mb-1">
                        Full Name / Agency
                      </label>
                      <input
                        type="text"
                        required
                        value={vipName}
                        onChange={(e) => setVipName(e.target.value)}
                        placeholder="e.g. Acme Sound Co."
                        className="w-full bg-brand-black border border-brand-line/60 rounded-sm py-2.5 px-3.5 text-xs text-brand-bone focus:outline-none focus:border-brand-gold font-sans"
                      />
                    </div>

                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-brand-bone-dim uppercase block mb-1">
                        Number of Passes (Max 4)
                      </label>
                      <select
                        value={vipCount}
                        onChange={(e) => setVipCount(parseInt(e.target.value))}
                        className="w-full bg-brand-black border border-brand-line/60 rounded-sm py-2.5 px-3.5 text-xs text-brand-bone focus:outline-none focus:border-brand-gold font-sans"
                      >
                        <option value="1">1 Person VIP Access</option>
                        <option value="2">2 Persons VIP Access</option>
                        <option value="3">3 Persons VIP Access</option>
                        <option value="4">4 Persons VIP Access (Band Block)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full font-mono text-xs tracking-widest uppercase bg-brand-bone text-brand-black py-3.5 border border-brand-bone hover:bg-brand-gold hover:border-brand-gold font-bold transition-all duration-300"
                  >
                    CONFIRM VIP INCLUSION
                  </button>
                </form>
              ) : (
                /* Ticket Pass Output Graphic */
                <div className="space-y-6 text-left py-2">
                  <div className="w-12 h-12 rounded-full bg-brand-gold/10 border border-brand-gold flex items-center justify-center text-brand-gold mb-4">
                    <Check className="w-6 h-6" />
                  </div>

                  <h3 className="font-display text-2xl text-brand-bone uppercase tracking-wide leading-none">
                    Guestlist Confirmed!
                  </h3>

                  {/* Virtual Ticket Stub Graphic */}
                  <div className="border border-dashed border-brand-gold/40 bg-brand-black p-5 rounded-xs space-y-4 relative overflow-hidden">
                    {/* Circle Ticket cut-outs on sides */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-brand-black-2 border border-brand-gold/40" />
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-brand-black-2 border border-brand-gold/40" />

                    <div className="border-b border-brand-line/20 pb-3 flex justify-between items-start">
                      <div>
                        <span className="font-display text-lg text-brand-bone tracking-wide block">DIVINE LIVE</span>
                        <span className="font-mono text-[9px] text-brand-gold uppercase tracking-widest">VIP BACKSTAGE PASS</span>
                      </div>
                      <span className="font-mono text-[10px] text-brand-signal uppercase font-bold bg-brand-signal/5 border border-brand-signal/20 px-2 py-0.5">
                        {vipCount} GUESTS
                      </span>
                    </div>

                    <div className="font-mono text-[11px] space-y-1 text-brand-bone-dim">
                      <div>NAME: <span className="text-brand-bone font-medium uppercase">{vipName}</span></div>
                      <div>TOUR: <span className="text-brand-bone font-medium">{selectedGigForPass.title}</span></div>
                      <div>VENUE: <span className="text-brand-bone font-medium">{selectedGigForPass.city}</span></div>
                      <div>DATE: <span className="text-brand-bone font-medium">{selectedGigForPass.date}</span></div>
                    </div>

                    <div className="pt-2 border-t border-dashed border-brand-gold/25 flex flex-col items-center">
                      <span className="font-mono text-[9px] text-brand-bone-dim uppercase tracking-wider mb-2">PASS CODE SCAN ID</span>
                      <div className="bg-white p-2.5 rounded-sm flex items-center justify-center mb-1.5 shadow-md">
                        {/* Realistic 1D Barcode design */}
                        <div className="h-6 w-36 flex items-center gap-[2px]">
                          {[1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 2].map((w, i) => (
                            <div key={i} className="bg-black h-full" style={{ width: `${w * 2}px` }} />
                          ))}
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-brand-gold font-semibold select-all">{vipPassCode}</span>
                    </div>
                  </div>

                  <p className="text-brand-bone-dim text-[11px] leading-relaxed text-center">
                    *Present this ticket pass code at the box office load-in gate. Audio engineers, please make yourselves known to the stage supervisor.
                  </p>

                  <button
                    onClick={() => setSelectedGigForPass(null)}
                    className="w-full font-mono text-xs tracking-widest uppercase bg-brand-bone-dim text-brand-black py-3.5 font-bold hover:bg-brand-bone transition-all duration-300"
                  >
                    DONE & RETURN
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
