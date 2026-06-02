/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState, useEffect, useRef } from 'react';
import { X, ArrowRight, CheckCircle, Sparkles, RefreshCw, Smartphone, Play, Pause, Heart, MessageCircle, Share2, Eye } from 'lucide-react';

interface MiniCourseProps {
  onClose: () => void;
}

// Preset assets for background mock videos (aesthetic stock loops)
const VIDEO_PRESETS = [
  {
    id: 'cyber',
    name: 'Neon Cyberpunk',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-sign-1232-large.mp4',
    color: 'from-violet-500 to-indigo-500',
    glow: 'rgba(99, 102, 241, 0.4)'
  },
  {
    id: 'workspace',
    name: 'Aesthetic Focus',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-coffee-cup-next-to-a-laptop-42232-large.mp4',
    color: 'from-cyan-500 to-blue-500',
    glow: 'rgba(6, 182, 212, 0.4)'
  },
  {
    id: 'abstract',
    name: 'Liquid Future',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-glow-41983-large.mp4',
    color: 'from-pink-500 to-rose-500',
    glow: 'rgba(236, 72, 153, 0.4)'
  }
];

const HOOK_SUGGESTIONS = [
  "This 1 Gemini feature feels illegal to know...",
  "I stopped editing video the old way. Here is why.",
  "The future of content is here, and it's scary."
];

const VALUE_SUGGESTIONS = [
  ["Auto-generate in cinematic 1080p", "Zero technical editing required", "Done in less than 45 seconds"],
  ["High retention hook angles", "Built-in visual pacing structures", "Engineered to maximize completion rate"],
  ["1-click export to TikTok & Reels", "Keeps all your API keys secure", "Built for scale, sold to clients"]
];

const CTA_SUGGESTIONS = [
  "👇 Comment 'REELS' & I'll send it!",
  "🚀 Start creating free (link in bio)",
  "🔔 Follow @MotionAI for daily hacks"
];

const OVERLAY_STYLES = [
  { id: 'neon', name: 'Bold Neon', bg: 'bg-indigo-600/90 text-white font-black uppercase text-center border-l-4 border-cyan-400 p-2.5 rounded-r-xl shadow-[0_0_15px_rgba(34,211,238,0.5)] font-sans', subtitle: 'text-cyan-300 font-mono text-[10px] tracking-widest' },
  { id: 'minimalist', name: 'Clean Editorial', bg: 'bg-white text-black font-serif italic text-left p-3 rounded-lg shadow-xl border-t border-black/10', subtitle: 'text-neutral-500 font-sans tracking-wide text-[9px] uppercase font-bold' },
  { id: 'minimal-dark', name: 'Cosmic Slate', bg: 'bg-neutral-900/90 text-white font-medium text-left p-3 rounded-2xl border border-white/15 backdrop-blur-md shadow-2xl', subtitle: 'text-indigo-400 font-mono text-[9px] tracking-widest' }
];

export const MiniCourse: React.FC<MiniCourseProps> = ({ onClose }) => {
  // Wizard flow states
  const [step, setStep] = useState<number>(1); // 1: Hook & Backdrop, 2: Value points, 3: CTA & Style, 4: Compiled Reel Preview
  
  // Customization selection state
  const [selectedVideo, setSelectedVideo] = useState(VIDEO_PRESETS[0]);
  const [hookText, setHookText] = useState(HOOK_SUGGESTIONS[0]);
  const [values, setValues] = useState<string[]>([...VALUE_SUGGESTIONS[0]]);
  const [ctaText, setCtaText] = useState(CTA_SUGGESTIONS[0]);
  const [selectedStyle, setSelectedStyle] = useState(OVERLAY_STYLES[0]);
  
  // Simulated compilation state
  const [compilingStep, setCompilingStep] = useState(0);
  const [likes, setLikes] = useState(1420);
  const [hasLiked, setHasLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Playback timer to simulate appearing overlays
  const [playbackTime, setPlaybackTime] = useState(0);

  useEffect(() => {
    let interval: any;
    if (step === 4 && isPlaying) {
      interval = setInterval(() => {
        setPlaybackTime(prev => (prev >= 9 ? 0 : prev + 0.5));
      }, 500);
    } else {
      setPlaybackTime(0);
    }
    return () => clearInterval(interval);
  }, [step, isPlaying]);

  // Sync simulated video element play state
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, step]);

  // Simulation loading steps
  useEffect(() => {
    let t1: any, t2: any, t3: any;
    if (step === 4) {
      setCompilingStep(1); // "Pacing pacing script..."
      t1 = setTimeout(() => setCompilingStep(2), 700); // "Synthesizing viewport..."
      t2 = setTimeout(() => setCompilingStep(3), 1400); // "Completing compile..."
      t3 = setTimeout(() => setCompilingStep(4), 2100); // Done, ready!
    } else {
      setCompilingStep(0);
    }
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [step]);

  const handleNextStep = () => {
    if (step < 3) {
      setStep((prev: any) => prev + 1);
    } else if (step === 3) {
      setStep(4);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep((prev: any) => prev - 1);
    }
  };

  const triggerLike = () => {
    if (hasLiked) {
      setLikes(prev => prev - 1);
      setHasLiked(false);
    } else {
      setLikes(prev => prev + 1);
      setHasLiked(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 overflow-y-auto">
      {/* Background radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_100%)] pointer-events-none" />

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-5xl bg-[#09090b] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row h-auto md:h-[680px]"
      >
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 text-white transition-colors z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* ================= LEFT CONTROLS PANEL ================= */}
        <div className="w-full md:w-[55%] p-6 md:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
          <div>
            {/* Steps breadcrumbs */}
            <div className="flex items-center gap-1.5 mb-8">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center gap-1.5">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${
                    step === s 
                      ? 'bg-indigo-500 border-indigo-500 text-white shadow-[0_0_10px_rgba(99,102,241,0.5)]' 
                      : step > s 
                        ? 'bg-green-500 border-green-500 text-black' 
                        : 'border-white/10 text-white/40'
                  }`}>
                    {step > s ? '✓' : s}
                  </div>
                  {s < 4 && <div className={`w-6 h-[1.5px] ${step > s ? 'bg-green-500' : 'bg-white/10'}`} />}
                </div>
              ))}
              <span className="text-white/40 text-[10px] uppercase font-mono tracking-widest pl-2">
                {step === 4 ? "Live Preview" : `DEMO GENERATION STEP ${step}/3`}
              </span>
            </div>

            {/* Step 1: Hook and Backdrop */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="text-2xl md:text-3xl font-bogle text-left font-bold text-white mb-2 tracking-tight">
                  Choose Hook & Backdrop
                </h2>
                <p className="text-xs text-white/50 mb-6 text-left">
                  Configure the primary layout of your high-retention client demonstration reel.
                </p>

                {/* Video Preset list */}
                <span className="text-[10px] uppercase tracking-widest font-mono text-indigo-400 font-bold block mb-2.5 text-left">
                  1. AESTHETIC VIDEO BACKDROP
                </span>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {VIDEO_PRESETS.map((vid) => (
                    <button
                      key={vid.id}
                      onClick={() => setSelectedVideo(vid)}
                      className={`relative p-3 rounded-xl border text-left transition-all overflow-hidden cursor-pointer group ${
                        selectedVideo.id === vid.id 
                          ? `border-white bg-white/10 shadow-lg` 
                          : 'border-white/5 bg-white/2'
                      }`}
                    >
                      <div className={`absolute top-0 right-0 w-3 h-3 rounded-full bg-gradient-to-r ${vid.color} m-2`} />
                      <span className="text-xs font-bold text-white block truncate">{vid.name}</span>
                      <span className="text-[9px] text-white/40 block">Dynamic Loop</span>
                    </button>
                  ))}
                </div>

                {/* Hook choice */}
                <span className="text-[10px] uppercase tracking-widest font-mono text-indigo-400 font-bold block mb-2 text-left">
                  2. VIRAL HOOK STATEMENT
                </span>
                <div className="space-y-2 mb-4">
                  {HOOK_SUGGESTIONS.map((hook, idx) => (
                    <button
                      key={idx}
                      onClick={() => setHookText(hook)}
                      className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex justify-between items-center cursor-pointer ${
                        hookText === hook 
                          ? 'border-indigo-500 bg-indigo-500/10 text-white font-medium' 
                          : 'border-white/5 bg-white/2 text-white/60 hover:border-white/10'
                      }`}
                    >
                      <span>"{hook}"</span>
                      <Sparkles className={`w-3.5 h-3.5 flex-shrink-0 ml-2 ${hookText === hook ? 'text-indigo-400' : 'text-white/20'}`} />
                    </button>
                  ))}
                </div>

                {/* Custom input */}
                <input
                  type="text"
                  value={hookText}
                  onChange={(e) => setHookText(e.target.value)}
                  placeholder="Or write your own custom viral hook title..."
                  className="w-full text-xs text-white bg-white/5 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/20 focus:outline-none focus:border-indigo-500 transition-all font-sans text-left"
                />
              </motion.div>
            )}

            {/* Step 2: Value points */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="text-2xl md:text-3xl font-bogle text-left font-bold text-white mb-2 tracking-tight">
                  Rapid Value Stack Points
                </h2>
                <p className="text-xs text-white/50 mb-6 text-left">
                  Synthesize the core message points that showcase immediate ROI to your prospective clients.
                </p>

                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] uppercase tracking-widest font-mono text-indigo-400 font-bold block text-left">
                    3 TALKING POINTS (AUTOMATICALLY SEQUENCED)
                  </span>
                  <button 
                    onClick={() => {
                      const randomIdx = Math.floor(Math.random() * VALUE_SUGGESTIONS.length);
                      setValues([...VALUE_SUGGESTIONS[randomIdx]]);
                    }}
                    className="text-[9px] uppercase tracking-widest font-mono text-white/40 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-2.5 h-2.5 animate-spin-hover" /> Randomize Examples
                  </button>
                </div>

                <div className="space-y-3">
                  {values.map((val, idx) => (
                    <div key={idx} className="relative flex items-center">
                      <div className="absolute left-3 text-[10px] font-bold text-indigo-400 font-mono">
                        0{idx+1}
                      </div>
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => {
                          const newVals = [...values];
                          newVals[idx] = e.target.value;
                          setValues(newVals);
                        }}
                        className="w-full text-xs text-white bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-3 placeholder:text-white/20 focus:outline-none focus:border-indigo-500 transition-all text-left"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-xl border border-white/5 bg-white/2 text-[11px] text-white/50 leading-relaxed text-left flex gap-3">
                  <div className="bg-indigo-500/20 p-2 rounded-lg text-indigo-400 font-bold h-fit">💡 Tip</div>
                  <div>
                    Keep each statement short and highly punchy. Video completion formulas suggest holding statements to <strong>less than 6 words</strong>.
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: CTA & Style */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="text-2xl md:text-3xl font-bogle text-left font-bold text-white mb-2 tracking-tight">
                  Design & Payoff Mode
                </h2>
                <p className="text-xs text-white/50 mb-6 text-left">
                  Fine-tune the design aesthetic and customize the auto-directing CTA.
                </p>

                {/* Overlays list */}
                <span className="text-[10px] uppercase tracking-widest font-mono text-indigo-400 font-bold block mb-2.5 text-left">
                  1. TEXT OVERLAY AESTHETIC STYLE
                </span>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {OVERLAY_STYLES.map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setSelectedStyle(st)}
                      className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                        selectedStyle.id === st.id 
                          ? 'border-white bg-white/10 shadow-lg' 
                          : 'border-white/5 bg-white/2'
                      }`}
                    >
                      <span className="text-xs font-bold text-white block">{st.name}</span>
                      <span className="text-[9px] text-white/40 block mt-1">Overlay UI</span>
                    </button>
                  ))}
                </div>

                {/* CTA text */}
                <span className="text-[10px] uppercase tracking-widest font-mono text-indigo-400 font-bold block mb-2 text-left">
                  2. ACTION PAYOFF (CTA)
                </span>
                <div className="space-y-2 mb-4">
                  {CTA_SUGGESTIONS.map((cta, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCtaText(cta)}
                      className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex justify-between items-center cursor-pointer ${
                        ctaText === cta 
                          ? 'border-indigo-500 bg-indigo-500/10 text-white font-medium' 
                          : 'border-white/5 bg-white/2 text-white/60 hover:border-white/10'
                      }`}
                    >
                      <span>"{cta}"</span>
                      <CheckCircle className={`w-3.5 h-3.5 flex-shrink-0 ml-2 ${ctaText === cta ? 'text-green-400' : 'text-white/20'}`} />
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={ctaText}
                  onChange={(e) => setCtaText(e.target.value)}
                  placeholder="Or write custom high-retention call to action..."
                  className="w-full text-xs text-white bg-white/5 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/25 focus:outline-none focus:border-indigo-500 transition-all text-left"
                />
              </motion.div>
            )}

            {/* Step 4: Compiled Interactive Preview */}
            {step === 4 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-left">
                {compilingStep < 4 ? (
                  <div className="h-[280px] flex flex-col justify-center items-center text-center">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      className="w-12 h-12 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full mb-6"
                    />
                    
                    <h3 className="text-lg font-bold text-white mb-2 font-mono">
                      {compilingStep === 1 && "PACING VALUE STACKS..."}
                      {compilingStep === 2 && "SYNTHESIZING VIEWPORT OVERLAYS..."}
                      {compilingStep === 3 && "FINALIZING CODES..."}
                    </h3>
                    <p className="text-xs text-white/40 max-w-xs leading-relaxed uppercase tracking-wider">
                      {compilingStep === 1 && "Optimizing text distribution for 1080p outputs"}
                      {compilingStep === 2 && "Attaching motion curves with fast intervals"}
                      {compilingStep === 3 && "Compiling simulated real render pipeline"}
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                      <CheckCircle className="w-3.5 h-3.5" /> REEL COMPILED & LIVE
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bogle font-bold text-white mb-2 tracking-tight">
                      Simulation Complete
                    </h2>
                    <p className="text-xs text-white/50 mb-6 font-light leading-relaxed">
                      Your high-impact client preview is fully interactive. Expand, like, or toggle comments in the preview frame to experience the engagement output on the right!
                    </p>

                    <div className="space-y-2 mb-6">
                      <div className="flex border border-white/5 bg-white/2 rounded-xl p-3 items-center justify-between">
                        <span className="text-xs text-white/60 font-semibold uppercase tracking-wider font-mono">Selected Style</span>
                        <div className="text-xs text-indigo-400 font-bold px-2.5 py-1 bg-indigo-500/10 rounded-lg">{selectedStyle.name}</div>
                      </div>
                      <div className="flex border border-white/5 bg-white/2 rounded-xl p-3 items-center justify-between">
                        <span className="text-xs text-white/60 font-semibold uppercase tracking-wider font-mono">Active Background</span>
                        <div className="text-xs text-cyan-400 font-bold px-2.5 py-1 bg-cyan-500/10 rounded-lg">{selectedVideo.name}</div>
                      </div>
                    </div>

                    <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/20 text-xs text-indigo-200 leading-relaxed mb-6 font-light">
                      🎉 Client deployment models let you customize this experience with single-clicks to sell content-as-a-service at high ticket prices without server fees!
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Wizard navigation buttons */}
          {compilingStep !== 1 && compilingStep !== 2 && compilingStep !== 3 && (
            <div className="flex items-center justify-between mt-8 pt-4 border-t border-white/10">
              {step > 1 && step < 4 ? (
                <button
                  onClick={handlePrevStep}
                  className="px-5 py-3 text-white/60 hover:text-white transition-colors text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                >
                  Back
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  onClick={handleNextStep}
                  className="px-6 py-3.5 bg-white hover:bg-neutral-100 text-black font-bold rounded-xl transition-all text-xs uppercase tracking-widest flex items-center gap-2 cursor-pointer"
                >
                  {step === 3 ? "Compile Reel" : "Next Step"}
                  <ArrowRight className="w-4 h-4 text-indigo-600" />
                </button>
              ) : (
                <div className="flex gap-3 w-full">
                  <button 
                    onClick={() => {
                      setStep(1);
                      setIsPlaying(true);
                      setPlaybackTime(0);
                    }}
                    className="flex-1 py-3 border border-white/15 bg-white/5 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer text-center"
                  >
                    Reset & Edit
                  </button>
                  <button 
                    onClick={onClose}
                    className="flex-1 py-3 bg-white text-black rounded-xl font-bold text-xs uppercase tracking-widest hover:scale-[1.02] transition-transform cursor-pointer text-center"
                  >
                    Enter Workspace
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ================= RIGHT PREVIEW MOBILE FRAME ================= */}
        <div className="w-full md:w-[45%] bg-[#0f0f13] flex flex-col items-center justify-center p-6 md:p-8 relative">
          
          {/* Mock Smartphone Container */}
          <div className="relative w-[280px] h-[524px] bg-[#000000] border-[7px] border-zinc-800 rounded-[2.5rem] overflow-hidden shadow-2xl ring-1 ring-white/10">
            
            {/* Camera notch cutout */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30 flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-[#0e1017] rounded-full mr-2" />
              <div className="w-1 h-1 bg-[#1a1c36] rounded-full" />
            </div>

            {/* Video overlay core */}
            <div className="absolute inset-0 z-0 bg-black">
              <video
                ref={videoRef}
                src={selectedVideo.url}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 z-10" />
            </div>

            {/* Simulated Live timing overlay elements */}
            <div className="absolute inset-x-4 bottom-14 z-20 flex flex-col gap-4">
              
              {/* Hook text timing: Always shown */}
              <AnimatePresence>
                {playbackTime >= 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className={selectedStyle.bg}
                  >
                    <span className={selectedStyle.subtitle}>HOOK INTERRUPT</span>
                    <h4 className="text-sm mt-0.5 leading-snug">"{hookText || "Hook placeholder..."}"</h4>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Value stack timings: 1st point appears at 2.5s, 2nd at 4.5s, 3rd at 6.5s */}
              <div className="space-y-1.5">
                {values.map((v, i) => {
                  const triggerTime = 2 + (i * 1.5);
                  const isVisible = playbackTime >= triggerTime;
                  return (
                    <AnimatePresence key={i}>
                      {isVisible && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 p-1.5 px-3 bg-black/60 border border-white/5 blur-overlay rounded-lg text-[10px] text-white/90 font-medium"
                        >
                          <div className="w-4 h-4 bg-green-500/20 rounded-full flex items-center justify-center text-[8px] text-green-400 font-bold font-mono">
                            {i + 1}
                          </div>
                          <span>{v || "Value item..."}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  );
                })}
              </div>

              {/* Call to actiontiming: shown at 6.5s+ */}
              <AnimatePresence>
                {playbackTime >= 6.5 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-2 py-2.5 bg-yellow-400 text-black font-bold text-center rounded-xl text-[10px] tracking-wider uppercase shadow-[0_0_15px_rgba(250,204,21,0.4)] animate-bounce"
                  >
                    {ctaText || "Engage now!"}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Left User details panel on screen */}
            <div className="absolute left-3 bottom-3 z-20 flex flex-col gap-0.5 text-left text-white text-[9px] pointer-events-none">
              <span className="font-bold">@client_campaign</span>
              <span className="text-white/60">Simulated engagement mockup.</span>
            </div>

            {/* Right Action buttons panel */}
            <div className="absolute right-2.5 bottom-12 z-20 flex flex-col gap-3 p-1.5 rounded-full bg-black/40 blur-overlay border border-white/5 text-white">
              
              <button onClick={triggerLike} className="flex flex-col items-center gap-0.5 cursor-pointer group">
                <Heart className={`w-4 h-4 ${hasLiked ? 'text-red-500 fill-red-500' : 'text-white/80 group-hover:text-white'}`} />
                <span className="text-[7px] font-mono">{likes}</span>
              </button>

              <button onClick={() => setShowComments(prev => !prev)} className="flex flex-col items-center gap-0.5 cursor-pointer group">
                <MessageCircle className="w-4 h-4 text-white/80 group-hover:text-white" />
                <span className="text-[7px] font-mono">34</span>
              </button>

              <button className="flex flex-col items-center gap-0.5 cursor-pointer group">
                <Share2 className="w-4 h-4 text-white/80 group-hover:text-white" />
                <span className="text-[7px] font-mono">Share</span>
              </button>
            </div>

            {/* Video Controls overlay center (Play/Pause) */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <button 
                onClick={() => setIsPlaying(prev => !prev)}
                className="p-3 bg-black/30 border border-white/10 rounded-full text-white hover:bg-black/60 transition-all opacity-0 hover:opacity-100 focus:opacity-100 flex items-center justify-center cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>

            {/* Simulated Live Comments Drawer */}
            <AnimatePresence>
              {showComments && (
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  className="absolute inset-x-0 bottom-0 max-h-[180px] bg-neutral-900 border-t border-white/10 rounded-t-2xl z-30 p-3 overflow-y-auto"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[8px] font-bold text-white/40 uppercase tracking-widest">Mock Feedback (Live)</span>
                    <button onClick={() => setShowComments(false)} className="text-[9px] text-indigo-400">Close</button>
                  </div>
                  <div className="space-y-1.5 text-left">
                    <div className="text-[9px] bg-white/2 p-1 px-2 rounded">
                      <strong className="text-white block">@tech_lead_alex</strong>
                      <span className="text-white/60">This editing system represents wild ROI. How can we deploy?</span>
                    </div>
                    <div className="text-[9px] bg-white/2 p-1 px-2 rounded">
                      <strong className="text-white block">@marketing_wizard</strong>
                      <span className="text-white/60">Pure pacing genius! Subscribed.</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive controls info below phone */}
          <div className="mt-4 flex gap-4 text-[10px] text-white/40 font-mono tracking-tight text-center justify-center">
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-indigo-400" /> Auto timing: {playbackTime.toFixed(1)}s</span>
            <span className="flex items-center gap-1"><Smartphone className="w-3.5 h-3.5 text-cyan-400" /> Interactive Frame</span>
          </div>

        </div>

      </motion.div>
    </div>
  );
};

export default MiniCourse;
