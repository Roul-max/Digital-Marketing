'use client';

import { motion } from 'motion/react';
import { Mail } from 'lucide-react';

export default function ContactSystem() {
  const whatsappNumber = "+919876543210"; // Placeholder, update as needed
  const email = "businessgrowthservicess@gmail.com";
  const whatsappMessage = encodeURIComponent("Hi, I want to grow my business using your services.");
  const subject = encodeURIComponent("Business Growth Inquiry");
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}`;
  const mailtoUrl = `mailto:${email}?subject=${subject}`;

  const openEmail = () => {
    const win = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    if (!win) {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-4">
      <motion.a
        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 text-white relative group ring-2 ring-white/20"
      >
        <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
          <path
            fill="currentColor"
            d="M24.04 4C13.4 4 4.74 12.62 4.74 23.22c0 3.6.95 6.98 2.77 9.95L4 44l11.27-3.69a19.2 19.2 0 0 0 8.77 2.12h.02c10.63 0 19.28-8.62 19.28-19.22C43.34 12.62 34.69 4 24.04 4Zm0 35.22h-.02a15.94 15.94 0 0 1-8.14-2.23l-.58-.34-6.7 2.19 2.2-6.52-.38-.6a15.85 15.85 0 0 1-2.43-8.5c0-8.73 7.16-15.83 16.05-15.83 8.88 0 16.06 7.1 16.06 15.83 0 8.74-7.18 15.8-16.06 15.8Zm8.8-11.88c-.48-.24-2.85-1.4-3.29-1.56-.44-.16-.76-.24-1.08.24-.32.48-1.24 1.56-1.52 1.88-.28.32-.56.36-1.04.12-.48-.24-2.03-.75-3.86-2.4-1.42-1.27-2.38-2.83-2.66-3.31-.28-.48-.03-.74.21-.98.22-.22.48-.58.72-.86.24-.28.32-.48.48-.8.16-.32.08-.6-.04-.84-.12-.24-1.08-2.63-1.48-3.6-.39-.94-.78-.81-1.08-.82-.28 0-.6-.01-.92-.01-.32 0-.84.12-1.28.6-.44.48-1.68 1.64-1.68 4 0 2.36 1.72 4.64 1.96 4.96.24.32 3.38 5.16 8.2 7.24 1.15.5 2.04.8 2.73 1.01 1.15.37 2.2.32 3.02.2.92-.14 2.85-1.15 3.25-2.26.4-1.11.4-2.06.28-2.26-.12-.2-.44-.32-.92-.56Z"
          />
        </svg>
        <span className="absolute left-full ml-4 px-3 py-1 bg-black text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat on WhatsApp
        </span>
      </motion.a>

      <motion.button
        type="button"
        onClick={openEmail}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Email us"
        title="Email us"
        className="w-14 h-14 bg-brand-blue rounded-full flex items-center justify-center shadow-lg shadow-brand-blue/30 text-white relative group ring-2 ring-white/20"
      >
        <Mail size={28} />
        <span className="absolute left-full ml-4 px-3 py-1 bg-black text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Email Us
        </span>
      </motion.button>
    </div>
  );
}
