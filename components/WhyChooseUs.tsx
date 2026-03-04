"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Target,
  Cpu,
  FlaskConical,
  Zap,
  User,
  ShieldCheck,
} from "lucide-react";

const reasons = [
  {
    icon: Target,
    title: "Accuracy & Compliance",
    description:
      "Every test is conducted in strict accordance with established engineering standards, ensuring results you can rely on for design and regulatory compliance.",
  },
  {
    icon: Cpu,
    title: "Modern Testing Equipment",
    description:
      "We invest in current technology — including the Troxler Nuclear Density Gauge and diamond core drilling — to deliver precise, repeatable results.",
  },
  {
    icon: FlaskConical,
    title: "On-Site Laboratory Capabilities",
    description:
      "Our mobile on-site laboratories bring the lab to your project, reducing delays caused by sample transportation and enabling faster decision-making.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround Time",
    description:
      "We understand project timelines. Our streamlined processes are designed to get you tested, reported and back on schedule without unnecessary delays.",
  },
  {
    icon: User,
    title: "Experienced Technical Leadership",
    description:
      "Under the direction of Lawrence Nkosi — Technical Director — our team brings deep hands-on expertise across all civil engineering testing disciplines.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted by Industry",
    description:
      "Contractors, consulting engineers, developers and government clients trust us because we prioritise accuracy, transparency and professional service delivery.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-us" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900 via-charcoal-800 to-charcoal-900" />
      {/* Accent orbs */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-brown-800/15 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent-blue/8 blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-brown-500" />
              <span className="text-brown-400 text-sm font-semibold uppercase tracking-widest">
                Why Choose Us
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              The Lawnlink{" "}
              <span className="text-gradient-brand">Advantage</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-white/55 text-base leading-relaxed lg:text-right"
          >
            We combine technical expertise, modern equipment and a commitment to
            turnaround to deliver testing services that genuinely serve your
            project — not just your checklist.
          </motion.p>
        </div>

        {/* Reasons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1 + 0.2 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group relative p-6 rounded-2xl glass border border-white/6 hover:border-brown-500/25 transition-all duration-300 hover:shadow-brand overflow-hidden"
              >
                {/* Number watermark */}
                <span className="absolute top-4 right-5 font-display font-black text-5xl text-white/3 select-none group-hover:text-white/5 transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="w-12 h-12 rounded-xl bg-brown-600/15 border border-brown-500/20 flex items-center justify-center mb-5 group-hover:bg-brown-600/25 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-brown-400" />
                </div>

                <h3 className="font-display font-bold text-white text-base mb-3 leading-tight">
                  {reason.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {reason.description}
                </p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-brown-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
