import React, { useState } from 'react';
import { X, Send, CheckCircle2, Sparkles, Building, Layers, Zap } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface LetsBuildModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProductInterest?: string;
  soundEnabled: boolean;
}

export const LetsBuildModal: React.FC<LetsBuildModalProps> = ({
  isOpen,
  onClose,
  initialProductInterest = '',
  soundEnabled
}) => {
  if (!isOpen) return null;

  const [selectedProjectType, setSelectedProjectType] = useState<string>(
    initialProductInterest || 'Custom Venture / Product'
  );
  const [selectedTimeline, setSelectedTimeline] = useState<string>('1-3 Months');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: initialProductInterest ? `Inquiry regarding partnership or deployment of ${initialProductInterest}.` : ''
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const projectTypes = [
    'Habit & Consumer AI',
    'LMS & Regional EdTech',
    'AI Frame Spatial Canvas',
    'Fishers Radio / Maritime Mesh',
    'White-Label Enterprise Core',
    'Custom Venture / Product'
  ];

  const timelines = ['Rapid (< 1 Month)', '1-3 Months', '3-6 Months', 'Long-term Retainer'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (soundEnabled) soundFx.playBlip(900);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#0E0E0E] border border-zinc-800 rounded-3xl shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-lets-build-modal-btn"
          onClick={() => {
            if (soundEnabled) soundFx.playBlip(440);
            onClose();
          }}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#CBFB45] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-zinc-900 border border-[#CBFB45] text-[#CBFB45] flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(203,251,69,0.3)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-display font-black text-white">
              TRANSMISSION RECEIVED.
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto font-body">
              Nandi (നന്ദി)! Our leadership team will review your proposal and respond within 24 hours.
            </p>
            <div className="pt-4">
              <button
                id="modal-done-btn"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-8 py-3 bg-[#CBFB45] hover:bg-[#d9ff66] text-black font-display font-black text-xs uppercase tracking-widest rounded-full transition-all cursor-pointer shadow-[0_0_20px_rgba(203,251,69,0.25)]"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="border-b border-zinc-800/80 pb-5 mb-6">
              <div className="text-[10px] font-mono-tech uppercase tracking-[0.25em] text-[#CBFB45] font-bold mb-1">
                [CO_CREATE // ENTERPRISE_ENGAGEMENT]
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
                LET'S BUILD TOGETHER.
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 font-body mt-1">
                Whether you want to license a product, deploy an institutional mesh, or build custom sovereign technology.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Project Scope Selection Switch */}
              <div>
                <label className="block text-[10px] font-mono-tech uppercase tracking-wider text-[#CBFB45] font-bold mb-2">
                  1. SELECT AREA OF INTEREST / SCOPE
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {projectTypes.map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => {
                        setSelectedProjectType(type);
                        if (soundEnabled) soundFx.playBlip(600);
                      }}
                      className={`p-2.5 rounded-xl text-left text-xs font-mono-tech font-bold truncate border transition-all cursor-pointer ${
                        selectedProjectType === type
                          ? 'bg-[#CBFB45] text-black border-[#CBFB45] shadow-[0_0_15px_rgba(203,251,69,0.25)]'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timeline Switch */}
              <div>
                <label className="block text-[10px] font-mono-tech uppercase tracking-wider text-[#CBFB45] font-bold mb-2">
                  2. TARGETED LAUNCH TIMELINE
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {timelines.map((time) => (
                    <button
                      type="button"
                      key={time}
                      onClick={() => {
                        setSelectedTimeline(time);
                        if (soundEnabled) soundFx.playBlip(620);
                      }}
                      className={`p-2.5 rounded-xl text-center text-xs font-mono-tech font-bold border transition-all cursor-pointer ${
                        selectedTimeline === time
                          ? 'bg-[#CBFB45] text-black border-[#CBFB45] shadow-[0_0_15px_rgba(203,251,69,0.25)]'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Email inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono-tech uppercase tracking-wider text-zinc-400 font-bold mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Anand Varma"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#CBFB45] font-mono-tech"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono-tech uppercase tracking-wider text-zinc-400 font-bold mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="anand@company.com"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#CBFB45] font-mono-tech"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[10px] font-mono-tech uppercase tracking-wider text-zinc-400 font-bold mb-1.5">
                  Project Brief / Requirements
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your venture, infrastructure requirements, or product roadmap..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#CBFB45] font-mono-tech"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  id="submit-lets-build-form-btn"
                  className="w-full py-4 rounded-full bg-[#CBFB45] hover:bg-[#d9ff66] text-black font-display font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(203,251,69,0.35)] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 stroke-[3]" />
                  <span>Transmit Partnership Request</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
