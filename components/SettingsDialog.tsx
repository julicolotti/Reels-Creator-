
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useRef, useState } from 'react';
import { X, Upload, User, Save, Briefcase, Palette, Mic, Key, ExternalLink, Eye, EyeOff, AlertTriangle, Edit3, Crown, Shield, Heart, Sparkles, Link2 } from 'lucide-react';
import { UserPlan, UserSettings } from '../types';
import { BrandLogo } from './BrandLogo';

interface SettingsDialogProps {
  currentSettings: UserSettings | null;
  onSave: (settings: UserSettings) => void;
  onClose: () => void;
  onUpgrade?: () => void;
}

const TONES = ['Humorous', 'Educational', 'Inspirational', 'Sarcastic', 'Professional', 'High Energy'];
const STYLES = ['Cinematic', 'Minimalist', 'Neon/Cyberpunk', 'Vintage/Retro', 'Corporate', 'Vlog Style'];

const SettingsDialog: React.FC<SettingsDialogProps> = ({ currentSettings, onSave, onClose, onUpgrade }) => {
  const [displayName, setDisplayName] = useState(currentSettings?.displayName || '');
  const [avatarBase64, setAvatarBase64] = useState<string | null>(currentSettings?.avatarBase64 || null);
  
  // New Fields
  const [niche, setNiche] = useState(currentSettings?.niche || '');
  const [tone, setTone] = useState(currentSettings?.tone || 'High Energy');
  const [visualStyle, setVisualStyle] = useState(currentSettings?.visualStyle || 'Cinematic');
  const [bio, setBio] = useState(currentSettings?.bio || '');
  
  // API Key Field
  const [apiKey, setApiKey] = useState(currentSettings?.apiKey || '');
  const [showApiKey, setShowApiKey] = useState(false);

  // COACH RESELLER PORTAL
  const [isCoachEnabled, setIsCoachEnabled] = useState(currentSettings?.isCoachEnabled || false);
  const [coachName, setCoachName] = useState(currentSettings?.coachName || 'Coach Sarah');
  const [coachSlogan, setCoachSlogan] = useState(currentSettings?.coachSlogan || 'Empowering Tech-savvy Female Creators');
  const [coachWelcomeMessage, setCoachWelcomeMessage] = useState(currentSettings?.coachWelcomeMessage || 'Hey gorgeous content queen! 👑 Welcome to your exclusive Reels Creator dashboard. Focus of this week: Aesthetic workspace B-Roll overlayed with highly personal storytelling (such as why you left your 9-to-5 or how you hit your first $10K month). Use the Viral Script Writer to write a high-converting soft pitch!');
  const [coachSupportLink, setCoachSupportLink] = useState(currentSettings?.coachSupportLink || 'https://facebook.com/groups/reels-coach');
  const [coachExclusiveLink, setCoachExclusiveLink] = useState(currentSettings?.coachExclusiveLink || 'https://sarahscoachingsuccess.com/booking');
  const [isFemaleFounderMode, setIsFemaleFounderMode] = useState(currentSettings?.isFemaleFounderMode || false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
           setAvatarBase64(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onSave({
      displayName: displayName || 'Creator',
      avatarBase64,
      niche: niche || 'General',
      tone,
      visualStyle,
      bio,
      apiKey: apiKey.trim(),
      plan: currentSettings?.plan || UserPlan.FREE,
      credits: currentSettings?.credits || 0,
      
      // Reseller fields
      isCoachEnabled,
      coachName,
      coachSlogan,
      coachWelcomeMessage,
      coachSupportLink,
      coachExclusiveLink,
      isFemaleFounderMode
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 w-full max-w-2xl rounded-3xl p-0 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/5">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <span className="text-sm font-semibold text-white/30 tracking-tight uppercase leading-none">| brand Identity</span>
          </div>
          <button onClick={onClose} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
            <X className="w-5 h-5 text-white/70" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-8 no-scrollbar">
          
          {/* Section: API Configuration (Priority) */}
          <section className="bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-5">
             <h3 className="text-xs font-bold uppercase tracking-widest text-yellow-500 mb-4 flex items-center gap-2">
                <Key className="w-4 h-4" /> API Configuration
            </h3>
            
            <div className="mb-4">
                 <p className="text-sm text-gray-300 mb-3 leading-relaxed">
                    To use the video generation features, you must provide your own Google Gemini API key. 
                    This ensures you have full control over your usage and billing.
                 </p>
                 <a 
                    href="https://aistudio.google.com/app/apikey" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-yellow-400 hover:text-yellow-300 underline underline-offset-4"
                 >
                    Get your API Key from Google AI Studio <ExternalLink className="w-3 h-3" />
                 </a>
            </div>

            <div className="relative">
                <input
                    type={showApiKey ? "text" : "password"}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Paste your API key here (starts with AIza...)"
                    className="w-full bg-black/50 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-white focus:outline-none focus:border-yellow-500/50 transition-colors font-mono text-sm"
                />
                <button 
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
                >
                    {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
            </div>
            
            {!apiKey && (
                <div className="mt-3 flex items-start gap-2 text-xs text-yellow-500/70">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Video generation will not work without a valid API key.</span>
                </div>
            )}
          </section>

          {/* Section: Subscription Plan */}
          <section className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 flex items-center gap-2">
                      <Shield className="w-4 h-4" /> Subscription & Plan
                  </h3>
                  <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter ${
                      currentSettings?.plan === UserPlan.PRO ? 'bg-indigo-500 text-white' : 'bg-white/10 text-white/40'
                  }`}>
                      {currentSettings?.plan === UserPlan.PRO ? 'Pro Plan' : 'Free Starter'}
                  </div>
              </div>
              
              <div className="flex items-center justify-between gap-4">
                  <div>
                      <p className="text-sm text-white/80 font-medium mb-1">
                          {currentSettings?.plan === UserPlan.PRO 
                            ? 'You have unlimited access to all features.' 
                            : 'Upgrade to unlock 4K, premium models & more.'}
                      </p>
                      <p className="text-xs text-white/40">
                          {currentSettings?.plan === UserPlan.PRO ? 'Next billing date: June 19, 2026' : 'Limited to 5 gens/day.'}
                      </p>
                  </div>
                  {currentSettings?.plan !== UserPlan.PRO && onUpgrade && (
                      <button 
                        onClick={(e) => {
                            e.preventDefault();
                            onUpgrade();
                        }}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2 shrink-0"
                      >
                          <Crown className="w-3 h-3" /> Upgrade
                      </button>
                  )}
              </div>
          </section>

          <div className="h-px bg-white/5 w-full"></div>

          {/* Section: Identity */}
          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                <User className="w-4 h-4" /> Profile
            </h3>
            <div className="flex items-start gap-6">
                <div className="flex flex-col items-center gap-3">
                    <div 
                    className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden cursor-pointer group relative"
                    onClick={() => fileInputRef.current?.click()}
                    >
                    {avatarBase64 ? (
                        <img src={avatarBase64} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                        <User className="w-8 h-8 text-white/30" />
                    )}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Upload className="w-5 h-5 text-white" />
                    </div>
                    </div>
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                </div>
                
                <div className="flex-1 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm text-gray-400">Display Name</label>
                        <input
                            type="text"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            placeholder="e.g. Alex Rivera"
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                         <label className="text-sm text-gray-400">Your Niche</label>
                         <div className="relative">
                            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <input
                                type="text"
                                value={niche}
                                onChange={(e) => setNiche(e.target.value)}
                                placeholder="e.g. Fitness, AI Tech, Vegan Cooking"
                                className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors"
                            />
                         </div>
                    </div>
                </div>
            </div>
          </section>
            
          <div className="h-px bg-white/5 w-full"></div>
          
          {/* Section: Creator Bio */}
          <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-4 flex items-center gap-2">
                  <Edit3 className="w-4 h-4" /> Creator Story & Bio
              </h3>
              <p className="text-xs text-white/40 mb-4 leading-relaxed">
                  Your bio appears on your profile and helps the AI understand your brand personality when generating content scripts.
              </p>
              <div className="space-y-2">
                  <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Tell your audience who you are and what you create..."
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors min-h-[120px] resize-none text-sm"
                  />
                  <div className="flex justify-end">
                      <span className="text-[10px] text-white/20 font-mono italic">Recommended: 2 sentences</span>
                  </div>
              </div>
          </section>

          <div className="h-px bg-white/5 w-full"></div>

          {/* Section: Tone & Style */}
          <section>
             <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                <Mic className="w-4 h-4" /> Brand Voice
            </h3>
            <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-3">Preferred Tone</label>
                <div className="flex flex-wrap gap-2">
                    {TONES.map(t => (
                        <button
                            key={t}
                            onClick={() => setTone(t)}
                            className={`px-4 py-2 rounded-full text-sm transition-all border ${
                                tone === t 
                                ? 'bg-white text-black border-white' 
                                : 'bg-white/5 text-white/60 border-transparent hover:bg-white/10'
                            }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                <Palette className="w-4 h-4" /> Visual Identity
            </h3>
            <div>
                <label className="block text-sm text-gray-400 mb-3">Video Style</label>
                <div className="flex flex-wrap gap-2">
                    {STYLES.map(s => (
                        <button
                            key={s}
                            onClick={() => setVisualStyle(s)}
                            className={`px-4 py-2 rounded-full text-sm transition-all border ${
                                visualStyle === s
                                ? 'bg-indigo-600 text-white border-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.4)]' 
                                : 'bg-white/5 text-white/60 border-transparent hover:bg-white/10'
                            }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>
          </section>

          <div className="h-px bg-white/5 w-full"></div>

          {/* New Section: Coach Whitelabel / Reseller Portal */}
          <section className="bg-gradient-to-br from-violet-950/20 via-indigo-950/15 to-neutral-900 border border-indigo-500/30 rounded-3xl p-6 relative overflow-hidden">
             {/* Glow */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
             
             <div className="flex items-center justify-between mb-4">
               <span className="px-2 py-1 rounded bg-indigo-500/20 border border-indigo-500/30 text-[9px] font-bold uppercase tracking-widest text-indigo-300">
                  👑 AGENCY RESELLER LICENSE
               </span>
               <div className="flex items-center gap-2">
                 <span className="text-xs text-white/40">Enable Custom Branding</span>
                 <button
                   onClick={(e) => { e.preventDefault(); setIsCoachEnabled(!isCoachEnabled); }}
                   className={`w-10 h-6 p-0.5 rounded-full transition-colors relative ${isCoachEnabled ? 'bg-indigo-500' : 'bg-white/15'}`}
                 >
                   <div className={`w-5 h-5 rounded-full bg-white transition-transform ${isCoachEnabled ? 'translate-x-4' : 'translate-x-0'}`} />
                 </button>
               </div>
             </div>

             <h3 className="text-sm font-bold text-white mb-1.5 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400" /> Whitelabel & Coach Portal
             </h3>
             <p className="text-xs text-white/50 mb-6 leading-relaxed">
                Brand this native dashboard with your coaching identity. Enable this mode to provide your students/clients with personalized training tips, direct affiliate support links, and high-converting Reels templates.
             </p>

             {isCoachEnabled && (
               <div className="space-y-4 pt-1 animate-fadeIn">
                 {/* Female Founder Tech Mode Switch */}
                 <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center justify-between mb-2">
                   <div>
                     <p className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Female Founder Aesthetic Preset Pack
                     </p>
                     <p className="text-[11px] text-white/40 mt-1">Preloads soft, pastel minimalists, lattes, desk layflats, and boss-babe lifestyle aesthetics.</p>
                   </div>
                   <button
                     onClick={(e) => { e.preventDefault(); setIsFemaleFounderMode(!isFemaleFounderMode); }}
                     className={`w-10 h-6 p-0.5 rounded-full transition-colors relative shrink-0 ${isFemaleFounderMode ? 'bg-rose-500' : 'bg-white/10'}`}
                   >
                     <div className={`w-5 h-5 rounded-full bg-white transition-transform ${isFemaleFounderMode ? 'translate-x-4' : 'translate-x-0'}`} />
                   </button>
                 </div>

                 {/* Coach Name & Slogan */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-1.5">
                     <label className="text-xs text-white/40 font-semibold uppercase tracking-wider">Coach/Brand Name</label>
                     <input
                       type="text"
                       value={coachName}
                       onChange={(e) => setCoachName(e.target.value)}
                       placeholder="e.g. Coach Sarah"
                       className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50"
                     />
                   </div>
                   <div className="space-y-1.5">
                     <label className="text-xs text-white/40 font-semibold uppercase tracking-wider">Catchy Brand Slogan</label>
                     <input
                       type="text"
                       value={coachSlogan}
                       onChange={(e) => setCoachSlogan(e.target.value)}
                       placeholder="e.g. Unlocking Viral Reels"
                       className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50"
                     />
                   </div>
                 </div>

                 {/* Welcome Message Strategy */}
                 <div className="space-y-1.5">
                   <label className="text-xs text-white/40 font-semibold uppercase tracking-wider">Weekly Content Strategy Tip (Welcome Broadcast)</label>
                   <textarea
                     value={coachWelcomeMessage}
                     onChange={(e) => setCoachWelcomeMessage(e.target.value)}
                     placeholder="Write your exclusive training announcement for your students..."
                     className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs min-h-[90px] resize-none focus:outline-none focus:border-indigo-500/50"
                   />
                 </div>

                 {/* Support Link & Booking Link */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-1.5">
                     <label className="text-xs text-white/40 font-semibold uppercase tracking-wider flex items-center gap-1">
                        <Link2 className="w-3 h-3 text-indigo-400" /> Private Facebook Group / Chat
                     </label>
                     <input
                       type="text"
                       value={coachSupportLink}
                       onChange={(e) => setCoachSupportLink(e.target.value)}
                       placeholder="https://..."
                       className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-indigo-500/50 font-mono"
                     />
                   </div>
                   <div className="space-y-1.5">
                     <label className="text-xs text-white/40 font-semibold uppercase tracking-wider flex items-center gap-1">
                        <Link2 className="w-3 h-3 text-emerald-400" /> Booking / Live Coaching Calendar
                     </label>
                     <input
                       type="text"
                       value={coachExclusiveLink}
                       onChange={(e) => setCoachExclusiveLink(e.target.value)}
                       placeholder="https://..."
                       className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-indigo-500/50 font-mono"
                     />
                   </div>
                 </div>
               </div>
             )}
          </section>

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/5 bg-white/5">
          <button
            onClick={handleSave}
            className="w-full bg-white text-black font-bold py-3.5 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Settings
          </button>
        </div>

      </div>
    </div>
  );
};

export default SettingsDialog;
