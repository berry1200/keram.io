import React, { useState } from 'react';
import { ArrowRight, Radio, ShieldAlert, Waves, CloudLightning, Satellite, Activity } from 'lucide-react';
import { FishersRadioArt } from './PixelArtwork';
import { IMPACT_STATS } from '../data/content';
import { soundFx } from '../utils/audio';

interface FishersRadioShowcaseProps {
  onLearnMoreFishersRadio: () => void;
  soundEnabled: boolean;
}

export const FishersRadioShowcase: React.FC<FishersRadioShowcaseProps> = ({
  onLearnMoreFishersRadio,
  soundEnabled
}) => {
  const [radioFrequency, setRadioFrequency] = useState<string>('27.185 MHz (Marine VHF)');
  const [isEmergencyBeaconActive, setIsEmergencyBeaconActive] = useState<boolean>(false);
  const [activeWeatherAlert, setActiveWeatherAlert] = useState<string>('Normal - 8-12 knots NW wind');

  const frequencies = [
    { label: 'Marine VHF Ch 16 (156.800 MHz)', weather: 'Safe Seas • Clear visibility (10nm)' },
    { label: 'LoRa Mesh 868 MHz (Long-Range)', weather: 'Telemetry synced • 42 boats linked' },
    { label: 'HF Emergency Band 2.182 MHz', weather: 'Distress standby • INCOIS connected' },
  ];

  const handleFrequencyChange = (freq: { label: string; weather: string }) => {
    setRadioFrequency(freq.label);
    setActiveWeatherAlert(freq.weather);
    if (soundEnabled) soundFx.playRadioChirp();
  };

  const toggleEmergencyBeacon = () => {
    const nextState = !isEmergencyBeaconActive;
    setIsEmergencyBeaconActive(nextState);
    if (soundEnabled) {
      if (nextState) soundFx.playRadioChirp();
      else soundFx.playBlip(440);
    }
  };

  return (
    <section id="deep-dive" className="py-24 bg-[#0A0A0A] border-b border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Card: "Making Waves That Matter" -> Fishers Radio Showcase */}
          <div className="lg:col-span-7 bg-[#111111] border border-zinc-800 rounded-3xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            
            {/* Header & Feature List */}
            <div className="space-y-6 relative z-10">
              
              <div>
                <span className="text-[10px] font-mono-tech text-[#CBFB45] uppercase tracking-[0.3em] font-bold block mb-2">
                  [MISSION_CRITICAL // MARITIME_SYS]
                </span>
                <h3 className="text-4xl sm:text-5xl font-display font-black text-[#CBFB45] tracking-[-0.04em] drop-shadow-[0_0_25px_rgba(203,251,69,0.35)]">
                  FISHERS RADIO.
                </h3>
              </div>

              <p className="text-base sm:text-lg text-zinc-300 font-body leading-relaxed max-w-xl">
                Empowering regional coastal fishermen with zero-cost, long-range mesh communications and instant ocean telemetry.
              </p>

              {/* Bullet points */}
              <div className="grid grid-cols-2 gap-3 pt-1 text-xs sm:text-sm text-zinc-300 font-mono-tech uppercase tracking-wider font-bold">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#CBFB45]"></span>
                  <span>Long-Range Mesh</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#CBFB45]"></span>
                  <span>Emergency Alerts</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#CBFB45]"></span>
                  <span>Weather Telemetry</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#CBFB45]"></span>
                  <span>Community Sovereignty</span>
                </div>
              </div>

              {/* Interactive Marine Radio Switch & Tuner */}
              <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl space-y-3 mt-4">
                <div className="flex items-center justify-between text-xs font-mono-tech text-zinc-300">
                  <span className="flex items-center gap-1.5 text-[#CBFB45] font-bold">
                    <Radio className="w-3.5 h-3.5" /> TRANSCEIVER SIMULATOR
                  </span>
                  <button
                    id="btn-toggle-sos-beacon"
                    onClick={toggleEmergencyBeacon}
                    className={`px-3 py-1 rounded-full text-[9px] font-mono-tech font-bold uppercase tracking-wider border transition-colors ${
                      isEmergencyBeaconActive
                        ? 'bg-red-600 text-white border-red-500 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                        : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-[#CBFB45]'
                    }`}
                  >
                    {isEmergencyBeaconActive ? '🚨 SOS BEACON ACTIVE' : 'TEST SOS BROADCAST'}
                  </button>
                </div>

                {/* Frequency selector pill buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  {frequencies.map((freq, idx) => (
                    <button
                      key={idx}
                      id={`freq-btn-${idx}`}
                      onClick={() => handleFrequencyChange(freq)}
                      className={`px-3 py-2 rounded-full text-[10px] font-mono-tech uppercase font-bold tracking-wider truncate text-left border transition-all ${
                        radioFrequency === freq.label
                          ? 'bg-[#CBFB45] text-black border-[#CBFB45] shadow-[0_0_15px_rgba(203,251,69,0.3)]'
                          : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                      }`}
                    >
                      {freq.label.split(' ')[0]} {freq.label.split(' ')[1]}
                    </button>
                  ))}
                </div>

                <div className="text-[10px] font-mono-tech text-zinc-400 flex items-center justify-between pt-2 border-t border-zinc-800">
                  <span>TELEMETRY: <strong className="text-white">{activeWeatherAlert}</strong></span>
                  <span className="text-[#CBFB45] font-bold">44 NMI RANGE</span>
                </div>
              </div>

              {/* Learn More Button */}
              <div className="pt-2">
                <button
                  id="fishers-radio-learn-more-btn"
                  onClick={() => {
                    if (soundEnabled) soundFx.playBlip(680);
                    onLearnMoreFishersRadio();
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#CBFB45] hover:bg-[#d9ff66] text-black font-display font-black text-xs uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(203,251,69,0.35)] hover:shadow-[0_0_35px_rgba(203,251,69,0.55)] group cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[3] text-black group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

            {/* Visual Ocean & Antenna Radio Waves Artwork */}
            <div className="pt-6 relative z-0">
              <FishersRadioArt className="rounded-xl border border-zinc-800 shadow-inner" isBroadcasting={!isEmergencyBeaconActive} />
            </div>

          </div>

          {/* Right Card: "Our Impact in Numbers" */}
          <div className="lg:col-span-5 bg-[#111111] border border-zinc-800 rounded-3xl p-6 sm:p-10 flex flex-col justify-between shadow-2xl">
            
            <div className="space-y-6">
              
              {/* Header */}
              <div className="border-b border-zinc-800/80 pb-4">
                <span className="text-[10px] font-mono-tech text-[#CBFB45] uppercase tracking-[0.3em] font-bold block mb-1">
                  [EMPIRICAL_METRICS]
                </span>
                <h3 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
                  IMPACT IN NUMBERS.
                </h3>
                <p className="text-xs text-zinc-400 font-body mt-1">
                  Empirical outcomes delivered through engineering rigor and community trust.
                </p>
              </div>

              {/* 2x2 Grid of Stats */}
              <div className="grid grid-cols-2 gap-4 sm:gap-6 py-2">
                
                {/* Stat 1: 15+ Products Built */}
                <div className="space-y-3 p-5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-[#CBFB45]/60 transition-colors group">
                  {/* Icon Badge */}
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#CBFB45]">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="4" width="16" height="16" rx="2" />
                      <path d="M9 9h6v6H9z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-display font-black text-white group-hover:text-[#CBFB45] tracking-tight">
                      15+
                    </div>
                    <div className="text-xs text-zinc-400 font-mono-tech uppercase tracking-wider font-bold mt-1">
                      Products Built
                    </div>
                  </div>
                </div>

                {/* Stat 2: 1M+ Users Impacted */}
                <div className="space-y-3 p-5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-[#CBFB45]/60 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#CBFB45]">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="7" r="4" />
                      <path d="M5.5 21a8.38 8.38 0 0 1 13 0" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-display font-black text-white group-hover:text-[#CBFB45] tracking-tight">
                      1M+
                    </div>
                    <div className="text-xs text-zinc-400 font-mono-tech uppercase tracking-wider font-bold mt-1">
                      Users Impacted
                    </div>
                  </div>
                </div>

                {/* Stat 3: 500+ Institutions */}
                <div className="space-y-3 p-5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-[#CBFB45]/60 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#CBFB45]">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 21h18M3 10h18M5 10v11M19 10v11M9 10v11M14 10v11M12 3l9 7H3z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-display font-black text-white group-hover:text-[#CBFB45] tracking-tight">
                      500+
                    </div>
                    <div className="text-xs text-zinc-400 font-mono-tech uppercase tracking-wider font-bold mt-1">
                      Institutions
                    </div>
                  </div>
                </div>

                {/* Stat 4: 10+ Countries */}
                <div className="space-y-3 p-5 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-[#CBFB45]/60 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#CBFB45]">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-display font-black text-white group-hover:text-[#CBFB45] tracking-tight">
                      10+
                    </div>
                    <div className="text-xs text-zinc-400 font-mono-tech uppercase tracking-wider font-bold mt-1">
                      Countries
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Bottom Status bar */}
            <div className="pt-6 border-t border-zinc-800/80 mt-4 flex items-center justify-between text-[11px] font-mono-tech text-zinc-400">
              <span className="flex items-center gap-1.5 text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-[#CBFB45] animate-pulse"></span>
                LIVE PRODUCTION NODES
              </span>
              <span className="text-[#CBFB45] font-bold">99.98% UPTIME</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
