import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TermsPage() {
  return (
    <main className="relative bg-brand-black text-white min-h-screen pt-32">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-20 prose prose-invert">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-8">Terms & Conditions</h1>
        <p className="text-white/70 mb-6">Last updated: March 2026</p>
        
        <h2 className="text-2xl font-bold mt-12 mb-4">1. Introduction</h2>
        <p className="text-white/70 mb-6">
          Welcome to US Digital Marketing Services. By accessing our website and using our services, you agree to be bound by these Terms and Conditions.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">2. Services</h2>
        <p className="text-white/70 mb-6">
          We provide digital marketing services including but not limited to SEO, Social Media Management, Paid Advertising, and Web Development. All services are subject to the specific terms outlined in your service agreement.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">3. Payment Terms</h2>
        <p className="text-white/70 mb-6">
          Payments are due as specified in your chosen pricing plan. We accept UPI, GPay, PhonePe, PayPal, and Payoneer. Late payments may result in suspension of services.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">4. Cancellation & Refunds</h2>
        <p className="text-white/70 mb-6">
          Services can be cancelled with a 30-day written notice. Refunds are evaluated on a case-by-case basis and are generally not provided for services already rendered.
        </p>
      </div>
      <Footer />
    </main>
  );
}
