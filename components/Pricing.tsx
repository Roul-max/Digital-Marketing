'use client';

import { motion } from 'motion/react';
import { Check, Zap } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: "Starter Growth",
    price: "25,000",
    description: "Perfect for local businesses starting their digital journey.",
    features: [
      "Social Media Management (2 Platforms)",
      "Basic SEO Optimization",
      "Google Ads Setup (Up to \u20B910k spend)",
      "Monthly Performance Report",
      "Email Support"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "30,000",
    description: "Ideal for growing businesses needing consistent leads.",
    features: [
      "Social Media Management (3 Platforms)",
      "Advanced SEO & Local Listing",
      "Google & Meta Ads Management",
      "Landing Page Optimization",
      "Bi-weekly Strategy Calls"
    ],
    popular: false
  },
  {
    name: "Business Pro",
    price: "40,000",
    description: "Comprehensive marketing for established brands.",
    features: [
      "Full-Stack Digital Marketing",
      "Content Creation & Video Editing",
      "Advanced Conversion Tracking",
      "Email Marketing Automation",
      "Dedicated Account Manager"
    ],
    popular: true,
    bestValue: true
  },
  {
    name: "Scale Elite",
    price: "50,000",
    description: "Aggressive growth strategies for high-ROI campaigns.",
    features: [
      "Omnichannel Ad Campaigns",
      "Custom Funnel Building",
      "CRO (Conversion Rate Optimization)",
      "Influencer Outreach Strategy",
      "Weekly Performance Reviews"
    ],
    popular: false
  },
  {
    name: "Enterprise",
    price: "60,000",
    description: "The ultimate marketing powerhouse for market dominance.",
    features: [
      "Everything in Scale Elite",
      "Custom Web App / E-commerce Dev",
      "PR & Brand Authority Building",
      "AI-Driven Marketing Automation",
      "24/7 Priority Support"
    ],
    popular: false
  }
];

function UpiLogo() {
  return (
    <svg viewBox="0 0 96 32" className="w-36 h-12" aria-hidden="true">
      <rect x="10" y="7" width="6" height="18" rx="3" fill="#FF6F00" />
      <rect x="19" y="7" width="6" height="18" rx="3" fill="#2E7D32" />
      <text x="34" y="22" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif">
        UPI
      </text>
    </svg>
  );
}

function GooglePayLogo() {
  return (
    <svg viewBox="0 0 144 32" className="w-44 h-12" aria-hidden="true">
      <circle cx="16" cy="16" r="8" fill="#4285F4" />
      <circle cx="16" cy="16" r="6" fill="#0b0b0b" />
      <path d="M16 8a8 8 0 0 1 7 4" stroke="#DB4437" strokeWidth="2.4" fill="none" />
      <path d="M23 12a8 8 0 0 1 0 8" stroke="#F4B400" strokeWidth="2.4" fill="none" />
      <path d="M23 20a8 8 0 0 1-7 4" stroke="#0F9D58" strokeWidth="2.4" fill="none" />
      <text x="40" y="22" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif">
        Google Pay
      </text>
    </svg>
  );
}

function PhonePeLogo() {
  return (
    <svg viewBox="0 0 120 32" className="w-40 h-12" aria-hidden="true">
      <circle cx="16" cy="16" r="8" fill="#5F259F" />
      <text x="13.5" y="21" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Arial, sans-serif">
        P
      </text>
      <text x="38" y="22" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif">
        PhonePe
      </text>
    </svg>
  );
}

function PayPalLogo() {
  return (
    <svg viewBox="0 0 120 32" className="w-40 h-12" aria-hidden="true">
      <text x="10" y="22" fill="#009CDE" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif">
        Pay
      </text>
      <text x="40" y="22" fill="#003087" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif">
        Pal
      </text>
    </svg>
  );
}

function PayoneerLogo() {
  return (
    <svg viewBox="0 0 140 32" className="w-44 h-12" aria-hidden="true">
      <circle cx="16" cy="16" r="8" fill="#FF4F00" />
      <circle cx="16" cy="16" r="4" fill="#0b0b0b" />
      <text x="38" y="22" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif">
        Payoneer
      </text>
    </svg>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-blue uppercase mb-4">
            Transparent Pricing
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Invest in Growth. <br className="hidden md:block" />
            <span className="text-gradient">Not Just Ads.</span>
          </h3>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] relative p-8 rounded-3xl transition-transform hover:-translate-y-2 ${
                plan.popular 
                  ? 'bg-gradient-to-b from-brand-blue/20 to-brand-black border-2 border-brand-blue shadow-[0_0_30px_rgba(0,71,255,0.2)]' 
                  : 'glass-card'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-blue text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1">
                  <Zap size={14} /> {plan.bestValue ? 'Best Value' : 'Most Popular'}
                </div>
              )}
              
              <h4 className="text-2xl font-bold mb-2">{plan.name}</h4>
              <p className="text-white/60 text-sm mb-6 h-10">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-display font-bold">{'\u20B9'}{plan.price}</span>
                <span className="text-white/50">/month</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm">
                    <Check size={18} className="text-brand-green shrink-0 mt-0.5" />
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                href="/#contact"
                className={`block w-full py-4 rounded-full text-center font-bold transition-all ${
                  plan.popular 
                    ? 'bg-brand-blue text-white hover:bg-blue-600' 
                    : 'glass hover:bg-white hover:text-black'
                }`}
              >
                Choose Plan
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/50 mb-4">Accepted Payment Methods</p>
          <div className="flex flex-wrap justify-center items-center gap-4 max-w-4xl mx-auto">
            {[
              { label: "UPI", icon: <UpiLogo /> },
              { label: "Google Pay", icon: <GooglePayLogo /> },
              { label: "PhonePe", icon: <PhonePeLogo /> },
              { label: "PayPal", icon: <PayPalLogo /> },
              { label: "Payoneer", icon: <PayoneerLogo /> },
            ].map((method) => (
              <div
                key={method.label}
                aria-label={method.label}
                title={method.label}
                className="px-4 py-3 rounded-2xl flex items-center justify-center bg-transparent border border-white/10 min-h-[64px] w-[180px]"
              >
                <div className="brightness-110">
                  {method.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


