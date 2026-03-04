"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    label: "Call Us",
    lines: ["+263 77 694 3418", "+263 78 068 4337"],
    href: "tel:+263776943418",
    cta: "Call Now",
  },
  {
    icon: Mail,
    label: "Email Us",
    lines: ["lawnlinkcivillab@gmail.com", "lawrence80.nk@gmail.com"],
    href: "mailto:lawnlinkcivillab@gmail.com",
    cta: "Send Email",
  },
  {
    icon: MapPin,
    label: "Our Location",
    lines: ["2495 Bluffhill", "Harare, Zimbabwe"],
    href: "https://maps.google.com/?q=Bluffhill+Harare+Zimbabwe",
    cta: "Get Directions",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build mailto string
    const subject = encodeURIComponent(
      `Quote Request – ${form.service || "General Enquiry"} – ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\nService Required: ${form.service}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:lawnlinkcivillab@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-brown-500/60 focus:bg-white/8 transition-all duration-200";

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-charcoal-950" />
      <div className="absolute inset-0 bg-texture-engineering opacity-40" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brown-600/40 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-brown-500" />
            <span className="text-brown-400 text-sm font-semibold uppercase tracking-widest">
              Contact Us
            </span>
            <div className="h-px w-10 bg-brown-500" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            Get In Touch &amp;{" "}
            <span className="text-gradient-brand">Request a Quote</span>
          </h2>
          <p className="text-white/55 text-base leading-relaxed">
            Ready to start your project? Contact us today for a quote or to
            discuss your testing requirements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact details — left panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {contactDetails.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                  className="group p-5 rounded-2xl glass border border-white/6 hover:border-brown-500/25 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-brown-600/20 border border-brown-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brown-600/30 transition-colors">
                      <Icon className="w-5 h-5 text-brown-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-1">
                        {item.label}
                      </p>
                      {item.lines.map((line) => (
                        <p key={line} className="text-white font-medium text-sm truncate">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                  <a
                    href={item.href}
                    target={item.icon === MapPin ? "_blank" : undefined}
                    rel={item.icon === MapPin ? "noopener noreferrer" : undefined}
                    className="mt-4 flex items-center gap-1.5 text-brown-400 hover:text-brown-300 text-sm font-semibold transition-colors"
                  >
                    {item.cta}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              );
            })}

            {/* Business hours note */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="p-5 rounded-2xl border border-accent-yellow/20 bg-accent-yellow/5"
            >
              <p className="text-accent-yellow text-xs font-semibold uppercase tracking-wider mb-1">
                Response Time
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                We respond to all enquiries within 24 hours on business days.
                For urgent site requirements, please call directly.
              </p>
            </motion.div>
          </motion.div>

          {/* Quote form — right panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="p-6 lg:p-8 rounded-3xl glass border border-white/8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12 gap-5"
                >
                  <div className="w-16 h-16 rounded-full bg-brown-600/20 border border-brown-500/30 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-brown-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white text-xl mb-2">
                      Quote Request Sent!
                    </h3>
                    <p className="text-white/50 text-sm">
                      Your email client has been opened. We&rsquo;ll be in touch
                      shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-brown-400 text-sm hover:text-brown-300 underline underline-offset-2 transition-colors"
                  >
                    Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display font-bold text-white text-xl mb-6">
                    Request a Quote
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5 uppercase tracking-wider">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Company name"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5 uppercase tracking-wider">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+263 ..."
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/50 text-xs font-medium mb-1.5 uppercase tracking-wider">
                      Service Required *
                    </label>
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" disabled className="bg-charcoal-800">
                        Select a service category
                      </option>
                      <option value="Soils Testing" className="bg-charcoal-800">Soils Testing</option>
                      <option value="Site Investigation" className="bg-charcoal-800">Site Investigation</option>
                      <option value="Aggregates Testing" className="bg-charcoal-800">Aggregates Testing</option>
                      <option value="Concrete Testing" className="bg-charcoal-800">Concrete Testing</option>
                      <option value="Multiple Services" className="bg-charcoal-800">Multiple Services</option>
                      <option value="General Enquiry" className="bg-charcoal-800">General Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/50 text-xs font-medium mb-1.5 uppercase tracking-wider">
                      Project Details *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Briefly describe your project and testing requirements..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-brown-500 hover:bg-brown-400 text-white font-bold text-sm shadow-brand hover:shadow-brand-lg transition-all duration-200"
                  >
                    <Send className="w-4 h-4" />
                    Send Quote Request
                  </motion.button>

                  <p className="text-white/25 text-xs text-center">
                    This will open your email client. No data is stored on this website.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
