'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CheckCircle } from 'lucide-react';

export default function ClientForm() {
  const [showSuccess, setShowSuccess] = useState(false);
  const email = "businessgrowthservicess@gmail.com";
  const subject = encodeURIComponent("Business Growth Inquiry");
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}`;
  const mailtoUrl = `mailto:${email}?subject=${subject}`;

  const triggerSuccess = () => {
    setShowSuccess(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.8 }
    });
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const openEmail = () => {
    const win = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    if (!win) {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <section id="contact" className="py-32 relative z-10 bg-black/50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-green uppercase mb-4">
            Ready to Scale?
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Let's Discuss Your <span className="text-gradient">Growth Strategy</span>
          </h3>
          <p className="text-white/60">
            Fill out the form below and our team will get back to you within 24 hours.
          </p>
          <div className="mt-6 text-white/70 text-sm">
            <p>Contact Person: Utkarsh Singh</p>
            <p>Email: businessgrowthservicess@gmail.com</p>
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={openEmail}
              aria-label="Email the team"
              title="Email the team"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform cursor-pointer"
            >
              Email the Team
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-2 overflow-hidden relative min-h-[600px]"
        >
          {/* We embed the user's provided form */}
          <iframe 
            src="https://form.svhrt.com/698ace75247da1e2ca3c9de9" 
            className="w-full h-[600px] border-none rounded-[1.5rem] bg-white"
            title="Client Intake Form"
          />

          <div className="absolute bottom-4 right-4 left-4 flex flex-col md:flex-row items-center justify-between gap-3 glass p-4 rounded-2xl">
            <p className="text-xs text-white/70">
              After submitting the form, click confirm to see your success animation.
            </p>
            <button
              onClick={triggerSuccess}
              className="px-4 py-2 rounded-full bg-brand-green text-black font-semibold hover:scale-105 transition-transform text-sm"
            >
              Confirm Submission
            </button>
          </div>

          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute inset-0 bg-black/70 flex items-center justify-center"
              >
                <div className="glass-card p-10 rounded-3xl text-center">
                  <CheckCircle size={48} className="text-brand-green mx-auto mb-4" />
                  <h4 className="text-2xl font-bold mb-2">Submission Received</h4>
                  <p className="text-white/60">We will contact you within 24 hours.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
