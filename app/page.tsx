import CinematicIntro from '@/components/CinematicIntro';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Categories from '@/components/Categories';
import Pricing from '@/components/Pricing';
import ClientForm from '@/components/ClientForm';
import Footer from '@/components/Footer';
import ContactSystem from '@/components/ContactSystem';
import AIChatbot from '@/components/AIChatbot';
import Script from 'next/script';

export default function Home() {
  return (
    <main className="relative bg-brand-black text-white min-h-screen selection:bg-brand-blue selection:text-white">
      <Script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "US Digital Marketing Services",
            url: "https://usdigitalmarketingservices.com",
            email: "businessgrowthservicess@gmail.com",
            foundingDate: "2020",
            founder: {
              "@type": "Person",
              name: "Utkarsh Singh"
            },
            areaServed: "IN",
            sameAs: []
          }),
        }}
      />
      <CinematicIntro />
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <About />
      <Categories />
      <Pricing />
      <ClientForm />
      <Footer />
      <ContactSystem />
      <AIChatbot />
    </main>
  );
}
