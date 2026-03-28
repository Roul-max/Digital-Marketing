'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function SupportPage() {
  return (
    <main className="relative bg-brand-black text-white min-h-screen pt-32">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Help & Support</h1>
          <p className="text-white/70 text-lg">
            We're here to help you scale. Reach out to our support team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl text-center flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-brand-blue/20 flex items-center justify-center text-brand-blue mb-6">
              <Mail size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Email Support</h3>
            <p className="text-white/60 mb-4">Get answers within 24 hours</p>
            <a href="mailto:businessgrowthservicess@gmail.com" className="text-brand-blue font-semibold hover:underline">
              businessgrowthservicess@gmail.com
            </a>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 rounded-3xl text-center flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366] mb-6">
              <MessageCircle size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">WhatsApp Support</h3>
            <p className="text-white/60 mb-4">Instant chat for urgent queries</p>
            <a href="https://wa.me/+919876543210" target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-semibold hover:underline">
              Chat with us
            </a>
          </motion.div>
        </div>

        <div className="glass-card p-8 rounded-3xl">
          <h3 className="text-2xl font-bold mb-6">Frequently Asked Questions</h3>
          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-lg mb-2">How long does it take to see results?</h4>
              <p className="text-white/60">Depending on the strategy, paid ads can show results within 48 hours, while SEO typically takes 3-6 months for significant impact.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2">Do you require long-term contracts?</h4>
              <p className="text-white/60">We recommend a minimum 3-month commitment to see optimal results, but we operate on month-to-month agreements for most plans.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2">Can I upgrade my plan later?</h4>
              <p className="text-white/60">Absolutely. You can scale your marketing efforts and upgrade your plan at any time as your business grows.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
