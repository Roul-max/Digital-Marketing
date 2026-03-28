import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categories } from '@/lib/categories';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <main className="relative bg-brand-black text-white min-h-screen pt-32">
      <Navbar />
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-brand-blue/30 text-brand-blue text-sm font-medium mb-6">
          Tailored Growth Blueprint
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
          {category.name}
        </h1>
        <p className="text-lg text-white/70 max-w-3xl mb-10">{category.blurb}</p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-sm uppercase tracking-wider text-brand-blue font-bold mb-3">
              Target Audience
            </h2>
            <p className="text-white/70">{category.audience}</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-sm uppercase tracking-wider text-brand-green font-bold mb-3">
              Marketing Strategy
            </h2>
            <p className="text-white/70">{category.strategy}</p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-sm uppercase tracking-wider text-brand-red font-bold mb-3">
              Expected Results
            </h2>
            <p className="text-white/70">{category.results}</p>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Ready to accelerate growth?</h3>
            <p className="text-white/60">{category.cta}</p>
          </div>
          <Link
            href="/#contact"
            className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform flex items-center gap-2"
          >
            Book Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function generateStaticParams() {
  return categories.map((item) => ({ slug: item.slug }));
}
