import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaArrowRight,
  FaDownload,
} from 'react-icons/fa';
import Toast from '../components/Toast';
import { PERSONAL_INFO } from '../data/portfolioData';

const Contact = () => {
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
    } catch (error) {
      setToast({ type: 'error', message: 'Network error. Please check your connection and try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FFF8F1] dark:bg-[#10101B] text-[#171426] dark:text-white pt-28 pb-24 px-5 sm:px-8 lg:px-12 overflow-hidden transition-colors duration-300">
      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#8B45F7]/12 blur-[120px]" />
        <div className="absolute bottom-0 -right-24 w-96 h-96 rounded-full bg-[#FF8A3D]/12 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B45F7]">
            <span className="w-2.5 h-1 rounded-full bg-gradient-brand" />
            <span>07 / CONTACT</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-display uppercase tracking-tight text-[#171426] dark:text-white">
            Let&apos;s Build Something <span className="text-gradient-brand">Extraordinary.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777184] dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or want to collaborate with me or TriviLabs? Let&apos;s turn your ideas into reality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl liquid-glass-light p-7 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold font-display text-[#171426] dark:text-white">
                Contact Information
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B45F7] to-[#A855F7] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <FaEnvelope className="text-sm" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#777184] dark:text-gray-400 uppercase tracking-wider">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-medium text-[#171426] dark:text-white hover:text-[#8B45F7] transition-colors truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF8A3D] to-[#A855F7] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <FaPhone className="text-sm" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#777184] dark:text-gray-400 uppercase tracking-wider">
                      Phone
                    </p>
                    <p className="font-medium text-[#171426] dark:text-white">{PERSONAL_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#8B45F7] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <FaMapMarkerAlt className="text-sm" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#777184] dark:text-gray-400 uppercase tracking-wider">
                      Location
                    </p>
                    <p className="font-medium text-[#171426] dark:text-white">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl liquid-glass-light p-7 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold font-display text-[#171426] dark:text-white">
                Connect With Me
              </h2>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-full liquid-glass-light flex items-center justify-center text-[#171426] dark:text-white hover:text-[#8B45F7]"
                >
                  <FaGithub className="text-base" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-full liquid-glass-light flex items-center justify-center text-[#171426] dark:text-white hover:text-[#8B45F7]"
                >
                  <FaLinkedinIn className="text-base" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-11 h-11 rounded-full liquid-glass-light flex items-center justify-center text-[#171426] dark:text-white hover:text-[#FF8A3D]"
                >
                  <FaTwitter className="text-base" />
                </a>
                <a
                  href={process.env.PUBLIC_URL + PERSONAL_INFO.resumePath}
                  download="Deepansh_Tyagi_Resume.pdf"
                  aria-label="Download Resume"
                  className="w-11 h-11 rounded-full liquid-glass-light flex items-center justify-center text-[#171426] dark:text-white hover:text-[#FF8A3D]"
                >
                  <FaDownload className="text-sm" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-7 rounded-3xl liquid-glass-light p-7 sm:p-9"
          >
            <h2 className="text-xl font-bold font-display text-[#171426] dark:text-white mb-6">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="name"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#777184] dark:text-gray-300 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-white/5 border border-[#E9DCFF] dark:border-white/15 text-[#171426] dark:text-white text-sm placeholder-[#777184]/70 dark:placeholder-gray-400 focus:outline-none focus:border-[#8B45F7] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#777184] dark:text-gray-300 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-white/5 border border-[#E9DCFF] dark:border-white/15 text-[#171426] dark:text-white text-sm placeholder-[#777184]/70 dark:placeholder-gray-400 focus:outline-none focus:border-[#8B45F7] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#777184] dark:text-gray-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project inquiry / Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-white/5 border border-[#E9DCFF] dark:border-white/15 text-[#171426] dark:text-white text-sm placeholder-[#777184]/70 dark:placeholder-gray-400 focus:outline-none focus:border-[#8B45F7] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#777184] dark:text-gray-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your idea or project..."
                  className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-white/5 border border-[#E9DCFF] dark:border-white/15 text-[#171426] dark:text-white text-sm placeholder-[#777184]/70 dark:placeholder-gray-400 focus:outline-none focus:border-[#8B45F7] transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-8 rounded-full liquid-glass-cta text-white font-semibold text-sm cursor-pointer select-none disabled:opacity-50 hover:-translate-y-0.5"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <FaArrowRight className="text-xs" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
