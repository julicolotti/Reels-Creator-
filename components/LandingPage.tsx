
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { Sparkles, ChevronDown, PlayCircle, Video, PenTool, Scan, Image as ImageIcon, Scissors, TrendingUp } from 'lucide-react';
import MiniCourse from './MiniCourse';
import { BrandLogo } from './BrandLogo';

interface LandingPageProps {
  onEnter: (upgradeRequested?: boolean) => void;
}

const FEATURES = [
    {
        title: "AI Video Generation",
        desc: "Powered by Google Veo. Turn text prompts into cinematic 1080p video instantly.",
        icon: Video,
        color: "from-blue-500 to-cyan-500",
        colSpan: "md:col-span-2"
    },
    {
        title: "Viral Script Writer",
        desc: "Generate high-retention scripts with hooks, value stacks, and CTAs.",
        icon: PenTool,
        color: "from-purple-500 to-pink-500",
        colSpan: "md:col-span-1"
    },
    {
        title: "Video Analysis",
        desc: "Upload viral clips. AI breaks down the pacing, format, and psychology.",
        icon: Scan,
        color: "from-green-500 to-emerald-500",
        colSpan: "md:col-span-1"
    },
    {
        title: "Cover Creator",
        desc: "Design click-worthy thumbnails using Nano Banana image models.",
        icon: ImageIcon,
        color: "from-orange-500 to-red-500",
        colSpan: "md:col-span-1"
    },
    {
        title: "Storyboard Editor",
        desc: "Sequence your clips, add text overlays, and export ready-to-post reels.",
        icon: Scissors,
        color: "from-indigo-500 to-violet-500",
        colSpan: "md:col-span-1"
    },
    {
        title: "Trend Remixing",
        desc: "Real-time feed of viral formats tailored to your specific niche.",
        icon: TrendingUp,
        color: "from-yellow-500 to-orange-500",
        colSpan: "md:col-span-2"
    }
];

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black text-white font-sans scroll-smooth">
      <AnimatePresence>
        {showDemo && <MiniCourse onClose={() => setShowDemo(false)} />}
      </AnimatePresence>

      {/* Hero Section */}
      <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background Video Layer */}
        <div className="absolute inset-0 z-0 opacity-40">
            <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover grayscale opacity-50 scale-105"
            >
                {/* Public Stock Video for Background */}
                <source src="https://assets.mixkit.co/videos/preview/mixkit-crowds-of-people-cross-a-street-junction-4401-large.mp4" type="video/mp4" />
            </video>
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_100%)]"></div>
        </div>

        {/* Animated Background Orbs */}
        <motion.div 
            animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[120px] pointer-events-none z-0" 
        />
        <motion.div 
            animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-900/30 rounded-full blur-[100px] pointer-events-none z-0" 
        />

        {/* Main Content */}
        <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
            className="relative z-10 text-center flex flex-col items-center p-6 max-w-4xl"
        >
            <motion.div 
                variants={{
                    hidden: { y: -20, opacity: 0 },
                    visible: { y: 0, opacity: 1 }
                }}
                className="mb-6 relative group"
            >
                <BrandLogo size="lg" />
            </motion.div>

            <motion.div 
                variants={{
                    hidden: { y: 20, opacity: 0, scale: 0.9 },
                    visible: { y: 0, opacity: 1, scale: 1 }
                }}
                className="text-center mb-6"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">
                   Next-Gen Video Intelligence
                </div>
            </motion.div>
            
            <motion.div 
                variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1 }
                }}
                className="flex items-center gap-4 mb-12"
            >
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/50"></div>
                <p className="text-lg md:text-xl text-white/70 font-light tracking-[0.2em] uppercase">
                THE #1 AI AGENT FOR VIRAL CONTENT
                </p>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/50"></div>
            </motion.div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button
                variants={{
                    hidden: { y: 20, opacity: 0 },
                    visible: { y: 0, opacity: 1 }
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onEnter()}
                className="group relative px-10 py-5 bg-white text-black rounded-full font-bold tracking-widest text-sm transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] overflow-hidden w-full sm:w-auto"
                >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                <span className="flex items-center justify-center gap-3 relative z-10">
                    START CREATING
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                </span>
                </motion.button>

                <motion.button
                variants={{
                    hidden: { y: 20, opacity: 0 },
                    visible: { y: 0, opacity: 1 }
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowDemo(true)}
                className="group relative px-10 py-5 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-bold tracking-widest text-sm transition-all duration-300 overflow-hidden w-full sm:w-auto"
                >
                <span className="flex items-center justify-center gap-3 relative z-10">
                    INTERACTIVE DEMO
                    <PlayCircle className="w-4 h-4 text-indigo-400" />
                </span>
                </motion.button>
            </div>

            {/* Feature Tags */}
            <motion.div 
                variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1 }
                }}
                className="mt-16 flex gap-6 md:gap-12 text-xs md:text-sm text-white/30 font-medium tracking-widest uppercase"
            >
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div> AI Powered</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse delay-75"></div> Viral Scripts</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse delay-150"></div> Instant Video</span>
            </motion.div>
        </motion.div>

        <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 z-10"
        >
            <ChevronDown className="w-6 h-6 text-white/30" />
        </motion.div>
      </div>

      {/* Features Grid Section */}
      <section id="features" className="relative bg-[#050505] z-20 border-t border-white/10">
          <div className="w-full max-w-[1200px] mx-auto p-6 md:p-12 py-24">
              <div className="text-center mb-16 px-4">
                  <h2 className="text-4xl md:text-5xl font-bogle text-white mb-4">Complete Creative Suite</h2>
                  <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">Everything you need to go from idea to posted reel, powered by the latest Gemini models.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {FEATURES.map((feature, idx) => (
                      <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                          className={`${feature.colSpan} group relative bg-neutral-900/50 border border-white/10 rounded-3xl p-8 hover:bg-neutral-900 transition-colors overflow-hidden`}
                      >
                          <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 blur-[80px] transition-opacity duration-500 rounded-full translate-x-1/2 -translate-y-1/2`}></div>
                          
                          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}>
                              <feature.icon className="w-6 h-6 text-white" />
                          </div>
                          
                          <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                          <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                      </motion.div>
                  ))}
              </div>
          </div>
      </section>

      {/* Interactive Sandbox Showcase Section */}
      <section className="relative bg-[#050505] z-20 overflow-hidden py-24 border-t border-white/10">
          {/* Ambient Glows */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_indigo-950/15_0%,_transparent_60%)]" />
          
          <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10 text-center">
              <div className="max-w-3xl mx-auto">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs font-semibold text-indigo-300 mb-6 uppercase tracking-[0.25em]">
                      <Sparkles className="w-3.5 h-3.5" />
                      INSTANT ENGAGEMENT sandbox
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bogle text-white mb-6">
                      See How It Operates Instantly
                  </h2>
                  <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto font-light">
                      Customize a viral script hook, select an aesthetic theme, and preview how the high-impact visual engine overlays your brand story in real-time.
                  </p>
                  <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowDemo(true)}
                      className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold rounded-full transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] flex items-center gap-3 mx-auto uppercase tracking-widest text-sm"
                  >
                      <PlayCircle className="w-5 h-5 animate-pulse" />
                      Configure Your Demo Reel
                  </motion.button>
              </div>
          </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative bg-[#050505] z-20 py-32 border-t border-white/5">
          <div className="w-full max-w-[1200px] mx-auto px-6">
              <div className="text-center mb-20">
                  <h2 className="text-4xl md:text-5xl font-bogle text-white mb-6">Simple, Powerful Pricing</h2>
                  <p className="text-white/50 text-lg">Choose the plan that fits your growth ambitions.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  {/* Free Plan */}
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-10 flex flex-col hover:border-white/20 transition-all">
                      <div className="mb-8">
                          <h3 className="text-2xl font-bold text-white mb-2">Free Starter</h3>
                          <div className="flex items-baseline gap-1">
                              <span className="text-4xl font-bold text-white">$0</span>
                              <span className="text-white/40">/ month</span>
                          </div>
                      </div>
                      <ul className="space-y-4 mb-12 flex-grow">
                          {["5 AI generations per day", "Standard Quality (1080p)", "Course Preview", "Community Access"].map((feat, i) => (
                              <li key={i} className="flex items-center gap-3 text-white/70">
                                  <Sparkles className="w-4 h-4 text-white/20" /> {feat}
                              </li>
                          ))}
                      </ul>
                      <button 
                        onClick={() => onEnter()}
                        className="w-full py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold transition-all text-sm uppercase tracking-widest"
                      >
                          Get Started
                      </button>
                  </div>

                  {/* Pro Plan */}
                  <div className="bg-indigo-600/10 border border-indigo-500/50 rounded-3xl p-10 flex flex-col relative overflow-hidden group">
                      <div className="absolute top-0 right-0 bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">Best Value</div>
                      <div className="mb-8 relative z-10">
                          <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                              Pro Creator <TrendingUp className="w-5 h-5 text-indigo-400" />
                          </h3>
                          <div className="flex items-baseline gap-1">
                              <span className="text-4xl font-bold text-white">$29</span>
                              <span className="text-white/40">/ month</span>
                          </div>
                      </div>
                      <ul className="space-y-4 mb-12 flex-grow relative z-10">
                          {["Unlimited generations", "Premium Veo AI models", "Advanced Course modules", "Brand templates", "Commercial rights"].map((feat, i) => (
                              <li key={i} className="flex items-center gap-3 text-white">
                                  <Sparkles className="w-4 h-4 text-indigo-400" /> {feat}
                              </li>
                          ))}
                      </ul>
                      <button 
                        onClick={() => onEnter(true)}
                        className="w-full py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl font-bold transition-all text-sm uppercase tracking-widest shadow-2xl shadow-indigo-500/20 relative z-10"
                      >
                          Upgrade to Pro
                      </button>
                      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/30 transition-colors duration-700"></div>
                  </div>
              </div>
          </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative bg-black z-20 py-32 border-t border-white/5">
          <div className="w-full max-w-[800px] mx-auto px-6">
              <h2 className="text-3xl font-bogle text-white mb-12 text-center">Frequently Asked Questions</h2>
              <div className="space-y-6">
                  {[
                      { q: "What is Google Veo?", a: "Veo is the latest video generation model from Google, capable of producing high-quality cinematic clips from text descriptions." },
                      { q: "Can I use videos for business?", a: "Yes, our Pro plan includes a full commercial license for all content generated within the platform." },
                      { q: "How does the training work?", a: "Our Masterclass is integrated directly into the app, featuring interactive modules on hook writing, retention editing, and distribution." }
                  ].map((faq, i) => (
                      <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                          <h4 className="text-white font-bold mb-2">{faq.q}</h4>
                          <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Final CTA */}
      <section className="relative bg-black z-20 pb-40 px-6">
          <div className="w-full max-w-[1200px] mx-auto bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-white/10 rounded-[3rem] p-12 text-center py-20 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_100%)] opacity-40"></div>
              <h2 className="text-4xl md:text-6xl font-bogle text-white mb-8 relative z-10">Ready to break the feed?</h2>
              <p className="text-xl text-white/60 mb-12 max-w-xl mx-auto relative z-10">Join thousands of creators who are already using AI to win the attention game.</p>
              <button 
                onClick={() => onEnter()}
                className="px-12 py-6 bg-white text-black rounded-full font-bold tracking-[0.2em] text-sm hover:scale-105 transition-all shadow-white/20 shadow-2xl relative z-10"
              >
                  GET LIFETIME ACCESS
              </button>
          </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black z-20 border-t border-white/5 py-12 px-6">
          <div className="w-full max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-3">
                  <BrandLogo size="sm" />
              </div>
              
              <div className="flex gap-8 text-white/40 text-xs font-medium uppercase tracking-widest">
                  <a href="#" className="hover:text-white transition-colors">Twitter</a>
                  <a href="#" className="hover:text-white transition-colors">TikTok</a>
                  <a href="#" className="hover:text-white transition-colors">Privacy</a>
                  <a href="#" className="hover:text-white transition-colors">Terms</a>
              </div>
              
              <p className="text-white/20 text-[10px] font-mono tracking-tighter">
                  © 2026 MOTION AI STUDIO INC. BUILT IN THE FUTURE.
              </p>
          </div>
      </footer>
    </div>
  );
};

export default LandingPage;
