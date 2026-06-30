import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sliders, Play, Square, Activity, Music, Radio } from 'lucide-react';

interface Channel {
  id: string;
  name: string;
  color: string;
  volume: number;
  muted: boolean;
  solo: boolean;
  frequency: number;
}

export default function SoundcheckMixer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [channels, setChannels] = useState<Channel[]>([
    { id: 'ch-drums', name: '01 / DRUMS & BEATS', color: '#ff3b54', volume: 0.75, muted: false, solo: false, frequency: 60 },
    { id: 'ch-bass', name: '02 / SUB ANALOG BASS', color: '#8b5cf6', volume: 0.80, muted: false, solo: false, frequency: 110 },
    { id: 'ch-guitar', name: '03 / SYNTH LEAD', color: '#d8b25c', volume: 0.65, muted: false, solo: false, frequency: 440 },
    { id: 'ch-pads', name: '04 / AMBIENT CHORDS', color: '#06b6d4', volume: 0.70, muted: false, solo: false, frequency: 220 },
  ]);

  const [masterVolume, setMasterVolume] = useState(0.8);
  const [activePreset, setActivePreset] = useState<'Standard' | 'Dubstep Bass' | 'Warm Ambient' | 'Pure Lead'>('Standard');

  // Web Audio Nodes refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const channelsGainNodes = useRef<Record<string, GainNode>>({});
  const masterGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const synthIntervalRef = useRef<any>(null);

  // Visualization state
  const [visualBars, setVisualBars] = useState<number[]>(new Array(32).fill(5));
  const requestRef = useRef<number | null>(null);

  // Apply preset channel configurations
  const applyPreset = (preset: typeof activePreset) => {
    setActivePreset(preset);
    let newVols = { 'ch-drums': 0.7, 'ch-bass': 0.7, 'ch-guitar': 0.6, 'ch-pads': 0.7 };
    if (preset === 'Dubstep Bass') {
      newVols = { 'ch-drums': 0.8, 'ch-bass': 1.0, 'ch-guitar': 0.3, 'ch-pads': 0.5 };
    } else if (preset === 'Warm Ambient') {
      newVols = { 'ch-drums': 0.3, 'ch-bass': 0.6, 'ch-guitar': 0.4, 'ch-pads': 0.9 };
    } else if (preset === 'Pure Lead') {
      newVols = { 'ch-drums': 0.6, 'ch-bass': 0.5, 'ch-guitar': 0.95, 'ch-pads': 0.4 };
    }

    setChannels(prev =>
      prev.map(ch => ({
        ...ch,
        volume: newVols[ch.id as keyof typeof newVols] ?? ch.volume
      }))
    );
  };

  // Safe volume calculation (respecting mute & solo)
  const getChannelEffectiveGain = (ch: Channel) => {
    if (ch.muted) return 0;
    const hasSolo = channels.some(c => c.solo);
    if (hasSolo && !ch.solo) return 0;
    return ch.volume;
  };

  // Update sound volumes live when faders slide
  useEffect(() => {
    channels.forEach(ch => {
      const node = channelsGainNodes.current[ch.id];
      if (node && audioCtxRef.current) {
        const targetVol = getChannelEffectiveGain(ch);
        node.gain.setTargetAtTime(targetVol, audioCtxRef.current.currentTime, 0.05);
      }
    });
  }, [channels]);

  // Update master fader volume live
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(masterVolume, audioCtxRef.current.currentTime, 0.05);
    }
  }, [masterVolume]);

  // Start soundcheck synthesizers
  const startSoundcheck = () => {
    if (isPlaying) {
      stopSoundcheck();
      return;
    }

    // Initialize audio context
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) {
      alert("AudioContext is not supported in this browser.");
      return;
    }

    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 64;
    analyserRef.current = analyser;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(masterVolume, ctx.currentTime);
    masterGain.connect(analyser);
    analyser.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // Create channel routing lines
    channels.forEach(ch => {
      const chGain = ctx.createGain();
      chGain.gain.setValueAtTime(getChannelEffectiveGain(ch), ctx.currentTime);
      chGain.connect(masterGain);
      channelsGainNodes.current[ch.id] = chGain;
    });

    setIsPlaying(true);

    // Simple rhythmic scheduler to simulate 96kHz pre-show live synth
    let step = 0;
    const tempo = 124; // BPM
    const stepDuration = 60 / tempo / 2; // 8th notes

    const playStep = () => {
      if (!ctx || ctx.state === 'closed') return;
      const time = ctx.currentTime;

      // Drums Synthesizer (CH1)
      const drumsGain = channelsGainNodes.current['ch-drums'];
      const drumVolume = getChannelEffectiveGain(channels[0]);
      if (drumsGain && drumVolume > 0) {
        // Kick Drum on 1 and 3
        if (step % 4 === 0) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(drumsGain);

          osc.frequency.setValueAtTime(150, time);
          osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.3);

          gain.gain.setValueAtTime(0.8, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.35);

          osc.start(time);
          osc.stop(time + 0.4);
        }

        // Snare/Noise on 2 and 4
        if (step % 4 === 2) {
          const bufferSize = ctx.sampleRate * 0.15;
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }

          const noise = ctx.createBufferSource();
          noise.buffer = buffer;

          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(1000, time);

          const noiseGain = ctx.createGain();
          noiseGain.gain.setValueAtTime(0.5, time);
          noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.18);

          noise.connect(filter);
          filter.connect(noiseGain);
          noiseGain.connect(drumsGain);

          noise.start(time);
          noise.stop(time + 0.2);
        }
      }

      // Deep Sub Bass (CH2)
      const bassGain = channelsGainNodes.current['ch-bass'];
      const bassVolume = getChannelEffectiveGain(channels[1]);
      if (bassGain && bassVolume > 0) {
        const notes = [55, 65.4, 73.4, 82.4]; // A1, C2, D2, E2
        const currentNote = notes[Math.floor(step / 8) % notes.length];

        // 8th note bassline pattern
        if (step % 2 === 0) {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();

          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(currentNote, time);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(300, time);

          gain.gain.setValueAtTime(0.45, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + stepDuration * 0.9);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(bassGain);

          osc.start(time);
          osc.stop(time + stepDuration);
        }
      }

      // Lead Melody Synth (CH3)
      const guitarGain = channelsGainNodes.current['ch-guitar'];
      const guitarVolume = getChannelEffectiveGain(channels[2]);
      if (guitarGain && guitarVolume > 0) {
        // Pentatonic scale melodies
        const melNotes = [220, 261.6, 293.7, 329.6, 392.0, 440.0];
        // Play lead notes on offsets occasionally
        if (step % 4 !== 0 && Math.random() > 0.4) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'triangle';
          const pitch = melNotes[Math.floor(Math.random() * melNotes.length)];
          osc.frequency.setValueAtTime(pitch, time);

          gain.gain.setValueAtTime(0.3, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + 0.4);

          osc.connect(gain);
          gain.connect(guitarGain);

          osc.start(time);
          osc.stop(time + 0.45);
        }
      }

      // Ambient Chord Pad (CH4)
      const padsGain = channelsGainNodes.current['ch-pads'];
      const padsVolume = getChannelEffectiveGain(channels[3]);
      if (padsGain && padsVolume > 0) {
        // Drone pad every 16 steps
        if (step % 16 === 0) {
          const root = 110; // A2
          const notes = [root, root * 1.2, root * 1.5, root * 1.8]; // Chord stack

          notes.forEach((pitch, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(pitch, time);

            gain.gain.setValueAtTime(0.12, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + stepDuration * 15);

            osc.connect(gain);
            gain.connect(padsGain);

            osc.start(time);
            osc.stop(time + stepDuration * 16);
          });
        }
      }

      step = (step + 1) % 32;
    };

    // Run interval
    synthIntervalRef.current = setInterval(playStep, stepDuration * 1000);
  };

  const stopSoundcheck = () => {
    setIsPlaying(false);
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    channelsGainNodes.current = {};
    masterGainRef.current = null;
    analyserRef.current = null;
  };

  // Render frequency bar physics
  useEffect(() => {
    const updatePhysics = () => {
      if (isPlaying && analyserRef.current) {
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);

        // Map analyzer data array (32 values)
        const bars: number[] = [];
        for (let i = 0; i < 32; i++) {
          const val = dataArray[i] || 0;
          const scaled = Math.max(4, Math.floor((val / 255) * 100));
          bars.push(scaled);
        }
        setVisualBars(bars);
      } else {
        // Ambient noise loop when silent
        setVisualBars(prev =>
          prev.map(val => {
            const change = (Math.random() - 0.5) * 8;
            return Math.max(3, Math.min(85, val + change));
          })
        );
      }
      requestRef.current = requestAnimationFrame(updatePhysics);
    };

    requestRef.current = requestAnimationFrame(updatePhysics);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  const handleSliderChange = (id: string, value: number) => {
    setChannels(prev =>
      prev.map(ch => (ch.id === id ? { ...ch, volume: value } : ch))
    );
  };

  const toggleMute = (id: string) => {
    setChannels(prev =>
      prev.map(ch => (ch.id === id ? { ...ch, muted: !ch.muted } : ch))
    );
  };

  const toggleSolo = (id: string) => {
    setChannels(prev => {
      const isCurrentlySoloed = prev.find(ch => ch.id === id)?.solo;
      return prev.map(ch => {
        if (ch.id === id) {
          return { ...ch, solo: !isCurrentlySoloed };
        }
        return ch;
      });
    });
  };

  return (
    <section id="soundcheck" className="bg-brand-black border-t border-brand-line py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow mb-3">Live Rig Interactive</span>
            <h2 className="font-display text-4xl md:text-6xl text-brand-bone tracking-wide uppercase">
              Pre-Show Soundcheck
            </h2>
          </div>
          <p className="max-w-md text-brand-bone-dim text-sm leading-relaxed">
            Take total control of the front-of-house (FOH) console. Hit "Live Soundcheck", play the preloaded analog synth stems, and isolate instruments to hear our spatial sound engineering setup.
          </p>
        </div>

        {/* Studio Mixer Interface */}
        <div className="bg-brand-black-2 border border-brand-line p-5 md:p-8 rounded-sm relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-brand-gold/30 tracking-widest hidden sm:block">
            DIVINE MASTERING DESK // MODEL-960X
          </div>

          {/* LED Spectrum Bar Display */}
          <div className="bg-brand-black border border-brand-line/50 p-6 mb-8 rounded-sm">
            <div className="flex items-center justify-between mb-4 border-b border-brand-line/20 pb-3">
              <span className="font-mono text-xs text-brand-gold tracking-widest uppercase flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 animate-pulse text-brand-signal" />
                96kHZ STEREO SPECTRUM ANALYZER
              </span>
              <div className="flex gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-mono text-[9px] text-brand-bone-dim uppercase">FOH FEED ONLINE</span>
              </div>
            </div>

            {/* Simulated Analyzer Visualizer Bars */}
            <div className="h-32 flex items-end gap-[3px] md:gap-1.5 bg-brand-black-2/50 p-3 rounded-sm relative">
              <div className="absolute top-2 left-2 flex flex-col gap-1 text-[8px] font-mono text-brand-bone-dim/40">
                <span>+6dB</span>
                <span>0dB</span>
                <span>-12dB</span>
                <span>-Infinity</span>
              </div>

              {visualBars.map((height, idx) => {
                // Determine bar color based on position
                let bgClass = 'bg-brand-violet';
                if (idx < 8) bgClass = 'bg-brand-signal';
                else if (idx > 24) bgClass = 'bg-brand-gold';

                return (
                  <div key={idx} className="flex-1 flex flex-col justify-end h-full">
                    <div
                      className={`w-full rounded-t-xs transition-all duration-75 ${bgClass}`}
                      style={{
                        height: `${height}%`,
                        opacity: isPlaying ? 0.95 : 0.4
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Preset controls */}
          <div className="mb-6 flex flex-wrap gap-3 items-center">
            <span className="font-mono text-[10px] text-brand-bone-dim uppercase tracking-widest">
              Console Profile Cues:
            </span>
            {(['Standard', 'Dubstep Bass', 'Warm Ambient', 'Pure Lead'] as const).map(preset => (
              <button
                key={preset}
                onClick={() => applyPreset(preset)}
                className={`font-mono text-xs px-3.5 py-1 border transition-all duration-300 ${
                  activePreset === preset
                    ? 'border-brand-gold text-brand-gold bg-brand-gold/10'
                    : 'border-brand-line text-brand-bone-dim hover:text-brand-bone'
                }`}
              >
                {preset.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Core Faders Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {channels.map(ch => {
              const effectiveGain = getChannelEffectiveGain(ch);
              return (
                <div key={ch.id} className="bg-brand-black p-5 border border-brand-line/50 flex flex-col justify-between">
                  <div>
                    {/* Header with track name */}
                    <div className="flex items-center justify-between mb-4 pb-2 border-b border-brand-line/30">
                      <span className="font-mono text-[10px] tracking-wider text-brand-bone-dim truncate max-w-[130px]">
                        {ch.name}
                      </span>
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: ch.muted ? 'transparent' : ch.color, border: `1px solid ${ch.color}` }}
                      />
                    </div>

                    {/* Mute / Solo buttons */}
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      <button
                        onClick={() => toggleMute(ch.id)}
                        className={`font-mono text-[9px] py-1 text-center border tracking-widest ${
                          ch.muted
                            ? 'bg-brand-signal text-brand-bone border-brand-signal font-semibold'
                            : 'bg-brand-black border-brand-line text-brand-bone-dim hover:border-brand-bone-dim'
                        }`}
                      >
                        MUTE
                      </button>
                      <button
                        onClick={() => toggleSolo(ch.id)}
                        className={`font-mono text-[9px] py-1 text-center border tracking-widest ${
                          ch.solo
                            ? 'bg-brand-gold text-brand-black border-brand-gold font-bold'
                            : 'bg-brand-black border-brand-line text-brand-bone-dim hover:border-brand-bone-dim'
                        }`}
                      >
                        SOLO
                      </button>
                    </div>
                  </div>

                  {/* Range Fader Slot */}
                  <div className="flex flex-col items-center gap-4 py-3">
                    <div className="relative h-44 w-8 flex items-center justify-center bg-brand-black-2/80 rounded-full border border-brand-line/30">
                      {/* Vertical Grid Marks */}
                      <div className="absolute inset-y-4 flex flex-col justify-between text-[7px] font-mono text-brand-bone-dim/20 pointer-events-none select-none">
                        <span>+10</span>
                        <span>0</span>
                        <span>-10</span>
                        <span>-40</span>
                        <span>-INF</span>
                      </div>

                      {/* Slider Input */}
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={ch.volume}
                        onChange={(e) => handleSliderChange(ch.id, parseFloat(e.target.value))}
                        className="absolute h-36 w-2 cursor-pointer opacity-100 accent-brand-gold bg-transparent"
                        style={{
                          WebkitAppearance: 'slider-vertical',
                          writingMode: 'bt-lr'
                        } as any}
                      />
                    </div>

                    {/* Gain Readout */}
                    <span className="font-mono text-[10px] text-brand-bone-dim">
                      Gain: <span className="text-brand-bone font-medium">{(ch.volume * 100).toFixed(0)}%</span>
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Master Fader Module */}
            <div className="bg-brand-black-3 p-5 border border-brand-gold/30 flex flex-col justify-between relative shadow-lg">
              <div className="absolute top-0 left-0 bg-brand-gold text-brand-black font-mono text-[8px] tracking-widest px-2 py-0.5 font-bold uppercase">
                MASTER BUS
              </div>

              <div>
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-brand-gold/20 pt-2">
                  <span className="font-mono text-[10px] tracking-wider text-brand-gold font-medium">
                    FOH MASTER FEED
                  </span>
                  <Volume2 className="w-3.5 h-3.5 text-brand-gold" />
                </div>

                <div className="bg-brand-black/40 p-2 text-center rounded-sm border border-brand-line/50 mb-6">
                  <span className="font-mono text-[9px] text-brand-bone-dim block uppercase">SYSTEM MONITOR</span>
                  <span className="font-mono text-[11px] text-brand-bone font-bold tracking-wide">
                    {isPlaying ? 'ACTIVE' : 'MUTED'}
                  </span>
                </div>
              </div>

              {/* Master Fader Slot */}
              <div className="flex flex-col items-center gap-4 py-3">
                <div className="relative h-44 w-10 flex items-center justify-center bg-brand-black-2 rounded-full border border-brand-gold/20">
                  {/* Slider Master Input */}
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={masterVolume}
                    onChange={(e) => setMasterVolume(parseFloat(e.target.value))}
                    className="absolute h-36 w-2.5 cursor-pointer accent-brand-signal"
                    style={{
                      WebkitAppearance: 'slider-vertical',
                      writingMode: 'bt-lr'
                    } as any}
                  />
                </div>

                <span className="font-mono text-[10px] text-brand-gold">
                  FOH: <span className="font-bold">{(masterVolume * 100).toFixed(0)}%</span>
                </span>
              </div>
            </div>
          </div>

          {/* Live Action Controls Block */}
          <div className="mt-8 border-t border-brand-line/30 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={startSoundcheck}
                className={`font-mono text-xs tracking-widest px-7 py-4 border transition-all duration-300 flex items-center gap-2 rounded-sm ${
                  isPlaying
                    ? 'bg-brand-signal text-brand-bone border-brand-signal shadow-lg shadow-brand-signal/20'
                    : 'bg-brand-bone text-brand-black border-brand-bone hover:bg-brand-gold hover:border-brand-gold font-bold'
                }`}
              >
                {isPlaying ? <Square className="w-3.5 h-3.5 fill-brand-bone text-brand-bone" /> : <Play className="w-3.5 h-3.5 fill-brand-black text-brand-black" />}
                {isPlaying ? 'STOP SOUNDCHECK' : 'START LIVE SOUNDCHECK'}
              </button>
              <div className="text-left font-mono text-[10px] text-brand-bone-dim uppercase">
                <span>Mixer Engine status:</span>
                <span className={`block font-bold ${isPlaying ? 'text-emerald-400' : 'text-brand-bone-dim'}`}>
                  ● {isPlaying ? 'GENERATOR RUNNING' : 'STANDBY'}
                </span>
              </div>
            </div>

            <p className="font-mono text-[10px] text-brand-bone-dim/70 text-right leading-relaxed max-w-xs">
              *Requires browser audio permission. Stems generated via dual oscillators, bandpass noise filters, and dynamic gains.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
