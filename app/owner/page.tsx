'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { Linkedin, Twitter, Mail } from 'lucide-react';
import Image from 'next/image';

export default function OwnerPage() {
  return (
    <main className="relative bg-brand-black text-white min-h-screen pt-32">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-sm font-bold tracking-widest text-brand-blue uppercase mb-4">
              Meet the Founder
            </h1>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Utkarsh Singh
            </h2>
            <p className="text-xl text-brand-red font-semibold mb-8">
              CEO & Founder, US Digital Marketing Services
            </p>
            
            <div className="space-y-6 text-white/70 text-lg leading-relaxed mb-10">
              <p>
                Founded in 2020, US Digital Marketing Services was built on a simple premise: marketing should drive measurable growth, not just vanity metrics.
              </p>
              <p>
                With a deep understanding of data analytics, consumer psychology, and performance marketing, Utkarsh has helped hundreds of businesses scale their operations and achieve unprecedented ROI.
              </p>
              <p>
                "Our mission is to empower businesses with the digital infrastructure they need to dominate their respective markets. We don't just run ads; we engineer growth."
              </p>
            </div>

            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="mailto:businessgrowthservicess@gmail.com" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden glass-card p-2 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/30 to-brand-red/30 z-10 mix-blend-overlay" />
              <Image
                src="https://picsum.photos/seed/ceo/800/1000"
                alt="Utkarsh Singh"
                fill
                className="object-cover rounded-[1.5rem] grayscale hover:grayscale-0 transition-all duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              <div className="absolute bottom-8 left-8 right-8 z-20 glass-card p-6 rounded-2xl backdrop-blur-md">
                <p className="text-lg font-bold italic">"Growth is not an accident. It's a strategy."</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
