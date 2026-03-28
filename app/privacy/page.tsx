import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
  return (
    <main className="relative bg-brand-black text-white min-h-screen pt-32">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-20 prose prose-invert">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-8">Privacy Policy</h1>
        <p className="text-white/70 mb-6">Last updated: March 2026</p>
        
        <h2 className="text-2xl font-bold mt-12 mb-4">1. Information We Collect</h2>
        <p className="text-white/70 mb-6">
          We collect information you provide directly to us when you fill out forms, request support, or communicate with us. This may include your name, email address, phone number, and business details.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">2. How We Use Your Information</h2>
        <p className="text-white/70 mb-6">
          We use the information we collect to provide, maintain, and improve our services, communicate with you, and send you marketing communications (which you can opt out of at any time).
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">3. Data Security</h2>
        <p className="text-white/70 mb-6">
          We implement appropriate technical and organizational measures to protect your personal data against unauthorized or unlawful processing, accidental loss, destruction, or damage.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">4. Contact Us</h2>
        <p className="text-white/70 mb-6">
          If you have any questions about this Privacy Policy, please contact us at businessgrowthservicess@gmail.com.
        </p>
      </div>
      <Footer />
    </main>
  );
}
