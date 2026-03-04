"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, MapPin, Briefcase } from "lucide-react";

const highlights = [
  {
    icon: Briefcase,
    title: "Full Scope Testing",
    desc: "From soils and aggregates to concrete and site investigation — comprehensive solutions under one roof.",
  },
  {
    icon: Users,
    title: "Industry Clients",
    desc: "Trusted by contractors, property developers, consulting engineers, and government entities across Zimbabwe.",
  },
  {
    icon: Award,
    title: "Technical Leadership",
    desc: "Led by Lawrence Nkosi, Technical Director, with hands-on expertise across all civil laboratory disciplines.",
  },
  {
    icon: MapPin,
    title: "Harare Based",
    desc: "Operating from Bluffhill, Harare — positioned to service projects across the Greater Harare Metropolitan area and beyond.",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900 via-charcoal-800 to-charcoal-900" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-40 bg-gradient-to-b from-transparent via-brown-500 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-brown-500" />
              <span className="text-brown-400 text-sm font-semibold uppercase tracking-widest">
                About Us
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
              Zimbabwe&rsquo;s Dedicated{" "}
              <span className="text-gradient-brand">Civil Laboratory</span>
            </h2>

            <div className="space-y-5 text-white/65 text-base leading-relaxed">
              <p>
                <strong className="text-white font-semibold">
                  Lawnlink Civil Laboratories (Pvt) Ltd
                </strong>{" "}
                is a specialist civil engineering testing company based in
                Harare, Zimbabwe. We provide accurate, reliable and certified
                laboratory and field testing services that help engineers,
                contractors and developers make informed decisions and comply
                with construction standards.
              </p>
              <p>
                Our capabilities span the full project lifecycle — from initial
                site investigation and geotechnical reporting, through materials
                testing during construction, to quality verification on
                completion. Whether you need rapid on-site field densities or
                detailed laboratory analysis, we deliver results you can build on.
              </p>
              <p>
                We operate our own on-site laboratory facilities and deploy
                modern testing equipment including the Troxler Nuclear Density
                Gauge, diamond core drilling rigs, and CBR testing apparatus —
                giving you fast turnaround without compromising on accuracy.
              </p>
            </div>

            {/* Director card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 p-5 rounded-2xl glass border border-brown-500/20"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brown-500 to-brown-700 flex items-center justify-center text-white font-display font-bold text-xl flex-shrink-0 shadow-brand">
                  LN
                </div>
                <div>
                  <p className="font-display font-bold text-white text-lg">
                    Lawrence Nkosi
                  </p>
                  <p className="text-brown-300 text-sm font-medium">
                    Technical Director
                  </p>
                  <p className="text-white/45 text-xs mt-0.5">
                    Lawnlink Civil Laboratories (Pvt) Ltd
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Highlights grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 * i + 0.3 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-6 rounded-2xl glass border border-white/6 hover:border-brown-500/30 transition-all duration-300 hover:shadow-brand"
              >
                <div className="w-11 h-11 rounded-xl bg-brown-600/20 border border-brown-500/20 flex items-center justify-center mb-4 group-hover:bg-brown-600/30 transition-colors">
                  <h.icon className="w-5 h-5 text-brown-400" />
                </div>
                <h3 className="font-display font-bold text-white text-sm mb-2">
                  {h.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {h.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
