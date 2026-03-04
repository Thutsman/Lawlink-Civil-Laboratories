"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Layers,
  Search,
  Package,
  Box,
  ChevronDown,
} from "lucide-react";

const services = [
  {
    id: "soils",
    icon: Layers,
    title: "Soils Testing",
    color: "from-brown-600 to-brown-800",
    accent: "#c45b1a",
    description:
      "Comprehensive soil analysis and field testing to verify subgrade quality, compaction compliance, and bearing capacity for roads, foundations and earthworks.",
    tests: [
      "DCP Testing (Dynamic Cone Penetrometer)",
      "Field Densities (Compaction Testing)",
      "Troxler Nuclear Density Gauge",
      "California Bearing Ratio (CBR)",
      "Grading & Atterberg Limits",
    ],
  },
  {
    id: "site-investigation",
    icon: Search,
    title: "Site Investigation",
    color: "from-accent-blue to-charcoal-700",
    accent: "#1E3A5F",
    description:
      "Detailed geotechnical assessments providing critical data for foundation design, infrastructure planning and risk identification before construction begins.",
    tests: [
      "Geotechnical Reports",
      "Foundation Founding Conditions",
      "Percolation Test",
      "Concrete Coring Test",
      "Diamond Core Drilling",
    ],
  },
  {
    id: "aggregates",
    icon: Package,
    title: "Aggregates Testing",
    color: "from-charcoal-600 to-charcoal-800",
    accent: "#808080",
    description:
      "Full aggregate characterisation testing to ensure road base materials, crushed stone and asphalt components meet specified engineering requirements.",
    tests: [
      "ACU (Aggregate Crushing Value)",
      "10% Fact",
      "Bulk Density",
      "Water Absorption",
      "Grading Analysis",
      "On-Site Laboratories",
      "Flakiness Index",
      "Asphalt Testing",
    ],
  },
  {
    id: "concrete",
    icon: Box,
    title: "Concrete Testing",
    color: "from-brown-700 to-charcoal-800",
    accent: "#d4701e",
    description:
      "End-to-end concrete quality control — from mix design verification through fresh concrete workability to hardened strength testing via cube and brick crushing.",
    tests: [
      "Mix Designs",
      "Slump Test",
      "Concrete Cube Crushing",
      "Brick Crushing",
    ],
  },
];

function ServiceCard({
  service,
  index,
  isInView,
}: {
  service: (typeof services)[0];
  index: number;
  isInView: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      className="group relative rounded-3xl border border-white/8 bg-gradient-card overflow-hidden hover:border-brown-500/30 transition-all duration-300 hover:shadow-dark"
    >
      {/* Top gradient strip */}
      <div className={`h-1.5 bg-gradient-to-r ${service.color}`} />

      <div className="p-6 lg:p-8">
        {/* Icon + Title */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-dark flex-shrink-0`}
          >
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-xl leading-tight">
              {service.title}
            </h3>
            <p className="text-white/40 text-xs mt-0.5 font-medium">
              {service.tests.length} test types available
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-white/55 text-sm leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Tests list — always visible on desktop, collapsible on mobile */}
        <div className="hidden lg:block">
          <ul className="space-y-2">
            {service.tests.map((test) => (
              <li
                key={test}
                className="flex items-center gap-2.5 text-sm text-white/70"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: service.accent }}
                />
                {test}
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile accordion */}
        <div className="lg:hidden">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 text-sm font-semibold text-brown-400 hover:text-brown-300 transition-colors"
          >
            {expanded ? "Hide tests" : "Show all tests"}
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden mt-3 space-y-2"
              >
                {service.tests.map((test) => (
                  <li
                    key={test}
                    className="flex items-center gap-2.5 text-sm text-white/70"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: service.accent }}
                    />
                    {test}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 60px 0 ${service.accent}10` }}
      />
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-charcoal-950" />
      <div className="absolute inset-0 bg-texture-engineering opacity-60" />

      {/* Decorative accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brown-600/50 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-brown-500" />
            <span className="text-brown-400 text-sm font-semibold uppercase tracking-widest">
              Our Services
            </span>
            <div className="h-px w-10 bg-brown-500" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight">
            Comprehensive Testing{" "}
            <span className="text-gradient-brand">Capabilities</span>
          </h2>
          <p className="text-white/55 text-base leading-relaxed">
            From groundwork to finished structure — we provide the full spectrum
            of civil engineering laboratory and field testing services.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-white/40 text-sm mb-4">
            Need a specific test not listed above? Get in touch.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-brown-500/40 text-brown-300 hover:text-white hover:border-brown-500 hover:bg-brown-500/10 text-sm font-semibold transition-all duration-200"
          >
            Enquire About Our Services
          </a>
        </motion.div>
      </div>
    </section>
  );
}
