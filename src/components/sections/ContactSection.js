import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaDownload,
  FaUser,
  FaTag,
} from 'react-icons/fa';
import { PERSONAL_INFO } from '../../data/portfolioData';
import Toast from '../Toast';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const getApiUrl = () => {
    if (process.env.NODE_ENV === 'production') {
      return '/api/contact';
    }
    return 'http://localhost:5001/api/contact';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setToast({ type: 'error', message: 'Please fill out all fields before sending.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(getApiUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setToast({ type: 'success', message: "Message sent successfully! I'll get back to you soon." });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setToast({ type: 'error', message: result.message || 'Failed to send message. Please try again.' });
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Network error. Please check your connection and try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#10101B] text-white pt-16 pb-20 overflow-hidden border-t border-white/5"
    >
      {toast && (
        <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />
      )}

      {/* Ambient Portal Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute right-[6%] bottom-0 w-72 h-72 rounded-full bg-[#8B45F7]/30 blur-[100px]" />
        <div className="absolute right-[14%] bottom-4 w-48 h-48 rounded-full bg-[#FF8A3D]/25 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4 space-y-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FFAD66]">
              <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
              <span>07 / CONTACT</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-display uppercase leading-[1.08] text-white">
              Let&apos;s Build Something Extraordinary.
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Have a project in mind? Let&apos;s discuss how we can turn your ideas into reality.
            </p>

            <div className="pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8B45F7] to-[#A855F7] text-white text-xs font-semibold shadow-glow-purple hover:opacity-95 transition-all"
              >
                <span>Get in Touch</span>
                <FaArrowRight className="text-[10px]" />
              </a>
            </div>
          </motion.div>

          {/* Center Column: Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-3xl bg-[#171426]/85 backdrop-blur-xl border border-white/15 p-5 sm:p-6 shadow-card-dark"
          >
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="relative">
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name
                  </label>
                  <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#8B45F7] transition-colors"
                  />
                </div>

                <div className="relative">
                  <label htmlFor="contact-email" className="sr-only">
                    Your Email
                  </label>
                  <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Your Email"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#8B45F7] transition-colors"
                  />
                </div>
              </div>

              <div className="relative">
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>
                <FaTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Subject"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#8B45F7] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Your Message"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#8B45F7] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-cta text-white text-xs sm:text-sm font-semibold shadow-glow-purple hover:opacity-95 disabled:opacity-60 transition-all"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <FaArrowRight className="text-xs" />
              </button>
            </form>
          </motion.div>

          {/* Right Column: Social Links + Glowing Portal Illustration */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-between gap-6">
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#8B45F7] hover:border-[#8B45F7] transition-all"
                >
                  <FaLinkedinIn className="text-sm" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#8B45F7] hover:border-[#8B45F7] transition-all"
                >
                  <FaGithub className="text-sm" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.email}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#FF8A3D] hover:border-[#FF8A3D] transition-all"
                >
                  <FaEnvelope className="text-sm" />
                </a>
                <a
                  href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
                  download="Deepansh_Tyagi_Resume.pdf"
                  aria-label="Download Resume"
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#FF8A3D] hover:border-[#FF8A3D] transition-all"
                >
                  <FaDownload className="text-sm" />
                </a>
              </div>
              <span className="text-xs text-gray-300">Connect with me</span>
            </div>

            {/* Glowing Portal & Mountain Silhouette */}
            <div className="hidden sm:block w-48 h-40 relative" aria-hidden="true">
              <svg viewBox="0 0 220 180" className="w-full h-full">
                <defs>
                  <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF8F1" stopOpacity="0.9" />
                    <stop offset="45%" stopColor="#A855F7" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#10101B" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="130" cy="82" r="56" fill="url(#portalGlow)" />
                <circle cx="130" cy="82" r="42" fill="none" stroke="#8B45F7" strokeWidth="3.5" opacity="0.85" />
                <circle cx="130" cy="82" r="34" fill="none" stroke="#FFAD66" strokeWidth="2" opacity="0.7" />
                {/* Mountain peak */}
                <path d="M20,180 L95,122 L130,132 L175,115 L220,180 Z" fill="#171426" />
                {/* Silhouetted person */}
                <circle cx="130" cy="108" r="4" fill="#10101B" />
                <path d="M126,113 L134,113 L136,133 L124,133 Z" fill="#10101B" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
