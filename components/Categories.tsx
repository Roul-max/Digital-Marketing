'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Dumbbell, Scissors, Stethoscope, ShoppingCart, GraduationCap, Utensils, Hotel, Sparkles, Activity, Wrench, Zap, Home, Briefcase, Calculator, Heart, Dog, Car, Sparkle, Leaf, Bug, Truck, Camera, Calendar, Cake, Coffee, Beer, Music, Plane, Map, BookOpen, Baby, School, Library, Monitor, Code, Palette, Video, PenTool, Headphones, Users, Target, DollarSign, Shield, Globe, Smartphone, Cloud, Database, Lock, Cpu } from 'lucide-react';
import { categories } from '@/lib/categories';

const iconMap = {
  Dumbbell,
  Scissors,
  Stethoscope,
  ShoppingCart,
  GraduationCap,
  Utensils,
  Hotel,
  Sparkles,
  Activity,
  Wrench,
  Zap,
  Home,
  Briefcase,
  Calculator,
  Heart,
  Dog,
  Car,
  Sparkle,
  Leaf,
  Bug,
  Truck,
  Camera,
  Calendar,
  Cake,
  Coffee,
  Beer,
  Music,
  Plane,
  Map,
  BookOpen,
  Baby,
  School,
  Library,
  Monitor,
  Code,
  Palette,
  Video,
  PenTool,
  Headphones,
  Users,
  Target,
  DollarSign,
  Shield,
  Globe,
  Smartphone,
  Cloud,
  Database,
  Lock,
  Cpu
} as const;

export default function Categories() {
  const [showAll, setShowAll] = useState(false);
  const displayedCategories = showAll ? categories : categories.slice(0, 12);

  return (
    <section id="categories" className="py-32 relative z-10 bg-black/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-red uppercase mb-4">
            Industries We Serve
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Tailored Strategies for <br className="hidden md:block" />
            <span className="text-gradient">Every Business Type</span>
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {displayedCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon as keyof typeof iconMap] || Sparkles;
            return (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 12) * 0.05 }}
            >
              <Link 
                href={`/categories/${cat.slug}`}
                className="group block p-6 glass-card rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
              >
                <Icon className="w-8 h-8 text-brand-blue mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-lg font-bold mb-2">{cat.name}</h4>
                <p className="text-sm text-white/50 mb-4 line-clamp-2">{cat.blurb}</p>
                <div className="flex items-center text-sm font-semibold text-brand-blue group-hover:text-white transition-colors">
                  View Strategy <ArrowRight size={16} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </Link>
            </motion.div>
          )})}
        </div>

        {!showAll && (
          <div className="mt-12 text-center">
            <button 
              onClick={() => setShowAll(true)}
              className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-semibold transition-colors"
            >
              View All 50 Categories
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
