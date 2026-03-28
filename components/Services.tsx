'use client';

import { motion } from 'motion/react';
import { Megaphone, Target, LineChart, ShieldCheck, UsersRound, Rocket } from 'lucide-react';

const services = [
  {
    title: "Performance Advertising",
    description: "Google, Meta, and YouTube campaigns engineered for ROI and scale.",
    icon: Megaphone,
    accent: "from-brand-red/30 to-brand-red/5",
    iconColor: "text-brand-red"
  },
  {
    title: "Lead Generation Systems",
    description: "High-converting funnels that turn clicks into qualified leads.",
    icon: Target,
    accent: "from-brand-blue/30 to-brand-blue/5",
    iconColor: "text-brand-blue"
  },
  {
    title: "Conversion Optimization",
    description: "Landing pages, offers, and tracking that amplify results.",
    icon: LineChart,
    accent: "from-brand-green/30 to-brand-green/5",
    iconColor: "text-brand-green"
  },
  {
    title: "Brand Growth Strategy",
    description: "Full-funnel messaging aligned with your long-term goals.",
    icon: ShieldCheck,
    accent: "from-brand-blue/30 to-brand-blue/5",
    iconColor: "text-brand-blue"
  },
  {
    title: "Audience & Retargeting",
    description: "Precision targeting for lower costs and higher conversions.",
    icon: UsersRound,
    accent: "from-brand-red/30 to-brand-red/5",
    iconColor: "text-brand-red"
  },
  {
    title: "Scale & Expansion",
    description: "Multi-channel growth to enter new markets confidently.",
    icon: Rocket,
    accent: "from-brand-green/30 to-brand-green/5",
    iconColor: "text-brand-green"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-green uppercase mb-4">
            Services
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Growth Systems Built for <br className="hidden md:block" />
            <span className="text-gradient">Predictable ROI</span>
          </h3>
          <p className="text-white/60 max-w-2xl mx-auto">
            We blend data, creative, and conversion science to build marketing engines that keep compounding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card rounded-3xl p-8 hover:-translate-y-1 transition-transform"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.accent} border border-white/10 flex items-center justify-center mb-6 shadow-[0_12px_28px_rgba(0,0,0,0.35)]`}>
                <service.icon size={26} className={service.iconColor} strokeWidth={2.1} />
              </div>
              <h4 className="text-xl font-bold mb-3">{service.title}</h4>
              <p className="text-white/60">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
