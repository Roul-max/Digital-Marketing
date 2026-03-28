'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const slides = [
  {
    title: "Scale Your Business with Smart Ads",
    subtitle: "We create high-converting campaigns that drive real growth.",
    color: "from-brand-blue to-indigo-600",
    image: "https://picsum.photos/seed/udm-hero-1/1600/900",
    video: "/media/hero.mp4",
    poster: "/media/hero-poster.svg"
  },
  {
    title: "Turn Clicks into Customers",
    subtitle: "Stop wasting ad spend. Start acquiring loyal customers.",
    color: "from-brand-red to-orange-500",
    image: "https://picsum.photos/seed/udm-hero-2/1600/900"
  },
  {
    title: "Maximize ROI with Data-Driven Marketing",
    subtitle: "Precision targeting and analytics-driven marketing strategies.",
    color: "from-brand-green to-emerald-600",
    image: "https://picsum.photos/seed/udm-hero-3/1600/900"
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            {slides[currentSlide].video && !videoFailed ? (
              <video
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster={slides[currentSlide].poster}
                onError={() => setVideoFailed(true)}
              >
                <source src={slides[currentSlide].video} type="video/mp4" />
              </video>
            ) : (
              <Image
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                fill
                priority={currentSlide === 0}
                className="object-cover"
                sizes="100vw"
              />
            )}
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/50 to-transparent" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-red/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-brand-blue/30 text-brand-blue text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
              Premium Digital Marketing Agency
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter mb-6 leading-[1.1]">
              <span className={`bg-clip-text text-transparent bg-gradient-to-r ${slides[currentSlide].color}`}>
                {slides[currentSlide].title.split(' ').slice(0, -2).join(' ')}
              </span>
              <br />
              <span className="text-white">
                {slides[currentSlide].title.split(' ').slice(-2).join(' ')}
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-8">
              {slides[currentSlide].subtitle}
            </p>

            {/* Slide Indicators */}
            <div className="flex gap-2 justify-center mb-6">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`w-12 h-1 rounded-full transition-all duration-300 ${
                    idx === currentSlide ? 'bg-white' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 md:mt-6">
              <Link 
                href="/#pricing"
                className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform flex items-center gap-2"
              >
                Get Started <ArrowRight size={18} />
              </Link>
              <Link 
                href="/#contact"
                className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-semibold transition-colors"
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        
      </div>
    </section>
  );
}
