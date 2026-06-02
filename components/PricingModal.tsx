
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Zap, Sparkles, Rocket, Crown, ShieldCheck, CreditCard } from 'lucide-react';
import { UserPlan } from '../types';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: (plan: UserPlan) => void;
  currentPlan?: UserPlan;
}

const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, onUpgrade, currentPlan = UserPlan.FREE }) => {
  const [promoCode, setPromoCode] = useState('');
  const plans = [
    {
      id: UserPlan.FREE,
      name: 'Free Starter',
      price: '$0',
      description: 'Ideal for beginners and explorers',
      features: [
        '5 AI Generations per day',
        'Standard Quality (720p)',
        'Basic AI Models',
        'Public Gallery Access',
        'Community Support'
      ],
      cta: 'Current Plan',
      popular: false,
      icon: <Zap className="w-6 h-6 text-yellow-400" />
    },
    {
      id: UserPlan.PRO,
      name: 'Pro Creator',
      price: '$29',
      description: 'Everything you need to go viral',
      features: [
        'Unlimited AI Generations',
        'High Quality (1080p)',
        'Premium Veo Models',
        'Priority Rendering',
        'Custom Brand Kits',
        'Commercial Usage License',
        'Direct Expert Support'
      ],
      cta: 'Upgrade to Pro',
      popular: true,
      icon: <Crown className="w-6 h-6 text-indigo-400" />
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl bg-[#0f0f0f] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            {/* Left: Marketing / Visuals */}
            <div className="w-full md:w-1/3 bg-indigo-600 p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/20 rounded-full -ml-32 -mb-32 blur-3xl" />
                
                <div className="relative">
                    <Sparkles className="w-12 h-12 text-white mb-6" />
                    <h2 className="text-3xl font-bold text-white mb-2 font-bogle">Unlock Your Creativity</h2>
                    <p className="text-indigo-100/80 leading-relaxed text-sm">
                        Join 10,000+ creators scaling their content with Motion AI Studio Pro.
                    </p>
                </div>
                
                <div className="relative space-y-4">
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                            <ShieldCheck className="w-4 h-4" />
                        </div>
                        Secure Checkout
                    </div>
                    <div className="flex items-center gap-3 text-white/90 text-sm">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                            <Rocket className="w-4 h-4" />
                        </div>
                        Instant Access
                    </div>
                </div>
            </div>

            {/* Right: Plans */}
            <div className="flex-1 p-6 md:p-10 flex flex-col">
                <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-bold text-white">Choose Your Plan</h3>
                    <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/50 hover:text-white">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {plans.map((plan) => (
                        <div 
                            key={plan.id}
                            className={`relative rounded-2xl p-6 flex flex-col transition-all border-2 ${
                                plan.popular 
                                    ? 'bg-indigo-500/5 border-indigo-500/50 shadow-indigo-500/10 shadow-xl' 
                                    : 'bg-white/5 border-transparent'
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                                    {plan.icon}
                                </div>
                                <div>
                                    <h4 className="text-white font-bold">{plan.name}</h4>
                                    <p className="text-xs text-white/40">{plan.description}</p>
                                </div>
                            </div>

                            <div className="mb-6">
                                <span className={`text-3xl font-bold text-white transition-all ${promoCode === 'EARLYACCESS' ? 'line-through opacity-30 text-xl' : ''}`}>
                                    {plan.price}
                                </span>
                                {promoCode === 'EARLYACCESS' && plan.id === UserPlan.PRO && (
                                    <span className="text-3xl font-bold text-emerald-400 ml-2">$0</span>
                                )}
                                <span className="text-white/40 text-sm ml-1">/ month</span>
                            </div>

                            <div className="space-y-3 mb-8 flex-grow">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-2 text-xs text-white/70">
                                        <Check className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0" />
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => plan.id !== currentPlan && onUpgrade(plan.id)}
                                disabled={plan.id === currentPlan}
                                className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                                    plan.id === currentPlan 
                                        ? 'bg-white/10 text-white/40 cursor-default'
                                        : plan.popular 
                                            ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                                            : 'bg-white/10 hover:bg-white/20 text-white'
                                }`}
                            >
                                {plan.id === currentPlan ? <Check className="w-4 h-4" /> : promoCode === 'EARLYACCESS' && plan.id === UserPlan.PRO ? <Rocket className="w-4 h-4" /> : <CreditCard className="w-4 h-4" />}
                                {plan.id === currentPlan ? 'Current Plan' : promoCode === 'EARLYACCESS' && plan.id === UserPlan.PRO ? 'Claim Lifetime Access' : plan.cta}
                            </button>
                        </div>
                    ))}
                </div>

                {/* Promo Code Subsection */}
                <div className="mt-8 pt-6 border-t border-white/5">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex flex-col">
                            <span className="text-white font-bold text-sm">Have a promo code?</span>
                            <span className="text-[10px] text-white/30">Enter it here for exclusive discounts</span>
                        </div>
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <input 
                                type="text"
                                value={promoCode}
                                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                placeholder="PROMO CODE"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 transition-all w-full md:w-40 placeholder:text-white/20"
                            />
                            {promoCode === 'EARLYACCESS' && (
                                <motion.div 
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="p-2 bg-emerald-500/10 rounded-full"
                                >
                                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>

                <p className="mt-8 text-center text-[10px] text-white/30 leading-relaxed px-8">
                    By upgrading, you agree to our Terms of Service and Privacy Policy. Subscriptions renew automatically until cancelled. You can cancel anytime from your settings.
                </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PricingModal;
