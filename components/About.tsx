'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Target, TrendingUp, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 relative z-10 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-brand-blue uppercase mb-4">
              About Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              We Don't Just Run Ads.<br />
              <span className="text-gradient">We Build Empires.</span>
            </h3>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              Established in 2020, US Digital Marketing Services has been at the forefront of data-driven marketing. We specialize in transforming businesses into industry leaders through precision targeting, creative excellence, and relentless optimization.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Target, title: "Results-Driven Strategy", desc: "Every campaign is built on data, not guesswork." },
                { icon: TrendingUp, title: "Scalable Growth", desc: "We build systems designed to 5x your current revenue." },
                { icon: ShieldCheck, title: "Trusted Authority", desc: "Partnering with top brands to deliver unmatched ROI." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0 text-brand-blue">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <p className="text-white/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[2rem] overflow-hidden relative glass-card p-2">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-brand-red/20 z-10 mix-blend-overlay" />
              <Image
                src="https://picsum.photos/seed/agency/800/800"
                alt="Digital Marketing Agency"
                fill
                className="object-cover rounded-[1.5rem]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 glass-card px-6 py-4 rounded-2xl z-20 flex items-center gap-3 min-w-[200px] justify-center"
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-brand-green leading-none">6+</div>
                <div className="text-sm font-semibold text-white/80 leading-tight">
                  Years of<br />Excellence
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
