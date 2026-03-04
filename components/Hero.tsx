"use client";

import { motion } from "framer-motion";
import { Phone, FileText, ChevronDown, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "4+",       label: "Service Categories" },
  { value: "20+",      label: "Test Types" },
  { value: "Harare",   label: "Zimbabwe Based" },
  { value: "Trusted",  label: "By Engineers" },
];

const badges = [
  "DCP & Nuclear Density Testing",
  "Geotechnical Site Investigation",
  "Concrete Cube Crushing",
  "On-Site Laboratories",
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-brand" />
      <div className="absolute inset-0 bg-texture-engineering opacity-100" />

      {/* Decorative orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brown-600/20 blur-3xl" />
      <div className="absolute top-1/2 -right-40 w-80 h-80 rounded-full bg-accent-blue/10 blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-72 h-72 rounded-full bg-brown-800/30 blur-3xl" />

      {/* Animated grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Orange accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brown-500 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          {/* Pre-headline badge */}
          <motion.div variants={item} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brown-500/30 text-brown-300 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-brown-400 animate-pulse-slow" />
              Zimbabwe&rsquo;s Trusted Civil Testing Laboratory
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={item}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight text-white mb-6"
          >
            Professional Civil{" "}
            <span className="text-gradient-brand block sm:inline">
              Engineering Testing
            </span>{" "}
            &amp; Laboratory Services
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={item}
            className="text-lg sm:text-xl text-white/70 font-light max-w-2xl leading-relaxed mb-8"
          >
            Accurate. Reliable. Certified Testing Solutions in Zimbabwe.
            Serving contractors, developers, engineers and consultants across
            the country with precision laboratory analysis.
          </motion.p>

          {/* Feature badges */}
          <motion.div variants={item} className="flex flex-wrap gap-2 mb-10">
            {badges.map((badge) => (
              <span
                key={badge}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 text-xs font-medium"
              >
                <CheckCircle2 className="w-3 h-3 text-brown-400 flex-shrink-0" />
                {badge}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 mb-16">
            <motion.button
              onClick={() => scrollToSection("#contact")}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-brown-500 hover:bg-brown-400 text-white font-bold text-base shadow-brand-lg hover:shadow-brand transition-all duration-200"
            >
              <FileText className="w-5 h-5" />
              Request a Quote
            </motion.button>

            <motion.a
              href="tel:+263776943418"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass border border-white/15 hover:border-brown-500/50 text-white font-bold text-base transition-all duration-200 hover:bg-white/5"
            >
              <Phone className="w-5 h-5 text-brown-400" />
              +263 77 694 3418
            </motion.a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={item}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl px-5 py-4 border border-white/6"
              >
                <p className="font-display text-2xl font-extrabold text-gradient-brand">
                  {stat.value}
                </p>
                <p className="text-xs text-white/50 mt-0.5 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollToSection("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors group"
      >
        <span className="text-xs tracking-widest uppercase font-medium">
          Explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
