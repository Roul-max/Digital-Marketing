'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

const taglines = [
  "Turning Clicks into Customers.",
  "Your Growth Partner.",
  "Data-Driven Marketing.",
  "Maximize Your ROI."
];

export default function Footer() {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative z-10 pt-20 pb-10 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <motion.div
                animate={{ rotate: [0, 2, -2, 0], scale: [1, 1.04, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="w-10 h-10 rounded-lg overflow-hidden"
              >
                <Image src="/brand/udm-logo.svg" alt="US Digital Marketing Services" width={40} height={40} />
              </motion.div>
              <span className="font-display font-bold text-xl tracking-tight">
                US Digital Marketing
              </span>
            </Link>
            
            <div className="h-8 mb-6 relative">
              <AnimatePresence mode="wait">
                <motion.p
                  key={taglineIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-white/60 absolute"
                >
                  {taglines[taglineIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
            
            <div className="text-white/50 text-sm">
              <p>Contact Person: Utkarsh Singh</p>
              <p>Email: businessgrowthservicess@gmail.com</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li><Link href="/#services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/#categories" className="hover:text-white transition-colors">Industries</Link></li>
              <li><Link href="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/#about" className="hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/support" className="hover:text-white transition-colors">Help & Support</Link></li>
              <li><Link href="/owner" className="hover:text-white transition-colors">Owner Bio</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center text-white/40 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 US Digital Marketing Services. All Rights Reserved.</p>
          <p>Designed for Conversion.</p>
        </div>
      </div>
    </footer>
  );
}
