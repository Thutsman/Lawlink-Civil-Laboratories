"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, FlaskConical } from "lucide-react";

const navLinks = [
  { href: "#about",    label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#why-us",   label: "Why Choose Us" },
  { href: "#contact",  label: "Contact" },
];

const services = [
  "Soils Testing",
  "Site Investigation",
  "Aggregates Testing",
  "Concrete Testing",
  "On-Site Laboratories",
  "Geotechnical Reports",
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-charcoal-950 border-t border-white/6 overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brown-500/60 to-transparent" />

      {/* Background texture */}
      <div className="absolute inset-0 bg-texture-engineering opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brown-500 to-brown-700 shadow-brand">
                <FlaskConical className="w-5 h-5 text-white" />
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-accent-yellow" />
              </div>
              <div>
                <p className="font-display font-bold text-sm text-white tracking-wide">LAWNLINK</p>
                <p className="text-[10px] text-brown-300 tracking-widest uppercase">Civil Laboratories</p>
              </div>
            </div>
            <p className="text-white/45 text-sm leading-relaxed mb-5">
              Professional civil engineering testing and laboratory services in
              Zimbabwe. Accurate, reliable, certified.
            </p>
            {/* Accent badges */}
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-brown-600/20 border border-brown-500/20 text-brown-300 text-xs font-medium">
                Harare Based
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-accent-blue/20 border border-accent-blue/20 text-blue-300 text-xs font-medium">
                Zimbabwe
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/50 hover:text-brown-300 text-sm transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo("#services")}
                    className="text-white/50 hover:text-brown-300 text-sm transition-colors duration-200 text-left flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-brown-500 flex-shrink-0" />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+263776943418"
                  className="flex items-start gap-3 group"
                >
                  <Phone className="w-4 h-4 text-brown-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white/60 group-hover:text-white text-sm transition-colors">
                      +263 77 694 3418
                    </p>
                    <p className="text-white/60 group-hover:text-white text-sm transition-colors">
                      +263 78 068 4337
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:lawnlinkcivillab@gmail.com"
                  className="flex items-start gap-3 group"
                >
                  <Mail className="w-4 h-4 text-brown-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white/60 group-hover:text-white text-sm transition-colors break-all">
                      lawnlinkcivillab@gmail.com
                    </p>
                    <p className="text-white/60 group-hover:text-white text-sm transition-colors break-all">
                      lawrence80.nk@gmail.com
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brown-500 mt-0.5 flex-shrink-0" />
                  <p className="text-white/60 text-sm">
                    2495 Bluffhill<br />Harare, Zimbabwe
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} Lawnlink Civil Laboratories (Pvt) Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-white/20 text-xs">
            <span>2495 Bluffhill, Harare, Zimbabwe</span>
            <span className="mx-2">·</span>
            <span>Reg. Zimbabwe</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
