import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MapPin, Mail, Phone, Send, CheckCircle2, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import DotGrid from './DotGrid';
import ConfettiExplosion from './ConfettiExplosion';
import Magnetic from './Magnetic';
import TextScramble from './TextScramble';

export default function Contact() {
  const contactRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ["start end", "end start"]
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [-90, 90]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    agree: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }
    if (!formData.agree) {
      setErrorMsg('Please accept the terms and conditions.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);

    // Prepare mailto link as fallback
    const mailtoSubject = encodeURIComponent(formData.subject || `Message from ${formData.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:aashritharepalle12@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`, '_blank');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section 
      id="contact" 
      ref={contactRef}
      className="relative w-full pt-20 sm:pt-28 pb-12 px-4 sm:px-8 md:px-14 lg:px-20 select-none overflow-x-clip"
    >
      {/* ================= BACKGROUND WATERMARK TEXT ================= */}
      <motion.div 
        style={{ x: watermarkX }}
        className="absolute bottom-16 sm:bottom-24 left-1/2 -translate-x-1/2 text-[90px] sm:text-[160px] md:text-[220px] lg:text-[270px] font-handwriting leading-none watermark-text select-none pointer-events-none z-0 tracking-tight text-center whitespace-nowrap opacity-15 dark:opacity-[0.035]"
        aria-hidden="true"
      >
        Contact Me
      </motion.div>

      {/* ================= LEFT TIMELINE & DECORATIVE RULER (Mirroring Reference) ================= */}
      <div className="hidden xl:flex flex-col items-center absolute left-8 top-16 bottom-24 z-10 select-none pointer-events-none">
        {/* Top hollow ring */}
        <div className="relative w-4 h-4 rounded-full border-2 border-neutral-800 dark:border-neutral-200 bg-cream-100 dark:bg-dark-900 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200" />
        </div>
        
        {/* Vertical line */}
        <div className="w-[1.5px] flex-1 bg-neutral-400/50 dark:bg-neutral-600/50 my-1" />

        {/* Bottom hollow ring with radar ping */}
        <div className="relative w-4 h-4 rounded-full border-2 border-neutral-800 dark:border-neutral-200 bg-cream-100 dark:bg-dark-900 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-neutral-800 dark:border-neutral-200 animate-ping-node pointer-events-none opacity-50" />
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 dark:bg-neutral-200" />
        </div>
      </div>

      {/* Bottom-left decorative dot matrix cluster */}
      <DotGrid 
        rows={4} 
        cols={3} 
        className="hidden xl:grid absolute left-6 bottom-16 z-0 opacity-70" 
      />

      {/* Top-right decorative dot matrix */}
      <DotGrid 
        rows={4} 
        cols={4} 
        className="hidden xl:grid absolute right-8 top-14 z-0 opacity-60" 
      />

      {/* Floating circle on right margin from reference */}
      <div className="hidden xl:block absolute right-16 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-neutral-300 dark:bg-neutral-700 opacity-60 pointer-events-none" />

      {/* ================= SECTION HEADER ================= */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-7xl mx-auto text-center mb-12 sm:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-hero font-black tracking-wider uppercase text-neutral-900 dark:text-white leading-none">
          CONTACT ME
        </h2>
        <div className="flex items-center justify-center gap-2 mt-2.5">
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.25em] text-brand dark:text-brand-accent">
            <TextScramble text="LET'S CONNECT &" />
          </span>
          <span className="font-handwriting text-2xl sm:text-3xl font-bold text-neutral-800 dark:text-neutral-100 -rotate-2">
            Talk About Ideas
          </span>
        </div>
      </motion.div>

      {/* Confetti Explosion Triggered on Successful Form Submission */}
      {submitted && <ConfettiExplosion />}

      {/* ================= MAIN CONTENT GRID (2 COLUMNS) ================= */}
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        
        {/* ----------- LEFT COLUMN: 4 CONTACT INFO ROWS ----------- */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, ease: "easeOut" }} className="lg:col-span-4 flex flex-col space-y-7 pl-2 sm:pl-4">
          
          {/* Row 1: Address */}
          <div className="flex items-center gap-4 group">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white dark:bg-dark-800 border-2 border-neutral-900/85 dark:border-neutral-700 shadow-[3px_3px_0px_rgba(24,25,30,0.9)] dark:shadow-[3px_3px_0px_rgba(255,255,255,0.85)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <MapPin className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-hero font-black text-neutral-900 dark:text-white leading-snug">
                Address
              </h4>
              <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400 mt-0.5">
                Hyderabad, Telangana, India
              </p>
            </div>
          </div>


          {/* Row 3: Email */}
          <div className="flex items-center gap-4 group">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white dark:bg-dark-800 border-2 border-neutral-900/85 dark:border-neutral-700 shadow-[3px_3px_0px_rgba(24,25,30,0.9)] dark:shadow-[3px_3px_0px_rgba(255,255,255,0.85)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-hero font-black text-neutral-900 dark:text-white leading-snug">
                Email
              </h4>
              <a 
                href="mailto:aashritharepalle12@gmail.com" 
                className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-brand dark:hover:text-brand-accent transition-colors block mt-0.5"
              >
                aashritharepalle12@gmail.com
              </a>
            </div>
          </div>

          {/* Row 4: Phone */}
          <div className="flex items-center gap-4 group">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white dark:bg-dark-800 border-2 border-neutral-900/85 dark:border-neutral-700 shadow-[3px_3px_0px_rgba(24,25,30,0.9)] dark:shadow-[3px_3px_0px_rgba(255,255,255,0.85)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Phone className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-hero font-black text-neutral-900 dark:text-white leading-snug">
                Phone
              </h4>
              <a 
                href="tel:+919390234471" 
                className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-brand dark:hover:text-brand-accent transition-colors block mt-0.5 font-mono"
              >
                +91 9390234471
              </a>
            </div>
          </div>

          {/* Social Links Row */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://github.com/Aashritha2005"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="w-10 h-10 rounded-full bg-white dark:bg-dark-800 border border-neutral-800 dark:border-neutral-300 flex items-center justify-center text-neutral-900 dark:text-white hover:bg-brand hover:text-white dark:hover:bg-brand transition-all shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/aashritha-repalle-b631b0288/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="w-10 h-10 rounded-full bg-white dark:bg-dark-800 border border-neutral-800 dark:border-neutral-300 flex items-center justify-center text-neutral-900 dark:text-white hover:bg-brand hover:text-white dark:hover:bg-brand transition-all shadow-sm"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>

        </motion.div>

        {/* ----------- RIGHT COLUMN: RETRO PILL CONTACT FORM ----------- */}
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }} className="lg:col-span-8 relative">
          
          {/* Decorative Dot Matrix cluster behind form (exact reference match) */}
          <DotGrid 
            rows={5} 
            cols={5} 
            className="hidden sm:grid absolute -left-10 bottom-6 z-0 opacity-45 pointer-events-none" 
          />

          <form onSubmit={handleSubmit} className="relative z-10 flex flex-col space-y-6">
            
            {/* Row 1: Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-neutral-800 dark:text-neutral-200 mb-2 block">
                  YOUR FULL NAME <span className="text-brand font-black">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="w-full px-6 py-3.5 rounded-full bg-white/70 dark:bg-dark-800/70 border-2 border-neutral-900/85 dark:border-neutral-500 focus:outline-none focus:border-brand dark:focus:border-brand-accent transition-all font-medium text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 shadow-sm"
                />
              </div>

              <div>
                <label className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-neutral-800 dark:text-neutral-200 mb-2 block">
                  YOUR EMAIL ADDRESS <span className="text-brand font-black">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. john@example.com"
                  className="w-full px-6 py-3.5 rounded-full bg-white/70 dark:bg-dark-800/70 border-2 border-neutral-900/85 dark:border-neutral-500 focus:outline-none focus:border-brand dark:focus:border-brand-accent transition-all font-medium text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 shadow-sm"
                />
              </div>
            </div>

            {/* Row 2: Subject */}
            <div>
              <label className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-neutral-800 dark:text-neutral-200 mb-2 block">
                YOUR SUBJECT <span className="text-brand font-black">*</span>
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Project Discussion / Job Opportunity"
                className="w-full px-6 py-3.5 rounded-full bg-white/70 dark:bg-dark-800/70 border-2 border-neutral-900/85 dark:border-neutral-500 focus:outline-none focus:border-brand dark:focus:border-brand-accent transition-all font-medium text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 shadow-sm"
              />
            </div>

            {/* Row 3: Message */}
            <div>
              <label className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] text-neutral-800 dark:text-neutral-200 mb-2 block">
                YOUR MESSAGE <span className="text-brand font-black">*</span>
              </label>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your project details or inquiries here..."
                className="w-full px-6 py-4 rounded-[28px] bg-white/70 dark:bg-dark-800/70 border-2 border-neutral-900/85 dark:border-neutral-500 focus:outline-none focus:border-brand dark:focus:border-brand-accent transition-all font-medium text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 resize-none shadow-sm"
              />
            </div>

            {/* Error Message */}
            {errorMsg && (
              <p className="text-xs font-bold text-rose-500">
                {errorMsg}
              </p>
            )}

            {/* Success Message */}
            {submitted && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-brand" />
                <span>Thank you! Your message client has been opened to send your inquiry.</span>
              </div>
            )}

            {/* Row 4: Checkbox + Submit Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
              {/* Terms Checkbox */}
              <label className="flex items-center gap-2.5 cursor-pointer select-none text-xs sm:text-[13px] font-medium text-neutral-700 dark:text-neutral-300">
                <input
                  type="checkbox"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-2 border-neutral-800 dark:border-neutral-300 text-brand focus:ring-0 cursor-pointer accent-brand"
                />
                <span>Accept the terms and conditions</span>
              </label>

              {/* Send Message Button with Magnetic Pull & Retro Shadow */}
              <Magnetic strength={0.3}>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  className="group relative inline-flex items-center justify-center px-8 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-neutral-900 dark:text-white bg-white dark:bg-dark-800 border-sketch transition-all duration-200 shadow-[4px_4px_0px_rgba(24,25,30,0.9)] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.85)] cursor-pointer"
                >
                  <span>SEND MESSAGE</span>
                </motion.button>
              </Magnetic>
            </div>

          </form>

        </motion.div>

      </div>

      {/* ================= BOTTOM FOOTER BAR ================= */}
      <div className="relative z-10 max-w-7xl mx-auto mt-20 pt-8 border-t border-neutral-300/80 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
        <p>
          © {new Date().getFullYear()} <strong className="text-neutral-900 dark:text-white font-extrabold">Repalle Aashritha</strong>. Crafted with precision.
        </p>

        <Magnetic strength={0.35}>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-neutral-200/60 dark:hover:bg-dark-700 hover:text-brand dark:hover:text-brand-accent transition-all font-extrabold uppercase tracking-wider text-[11px] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-brand" />
          </button>
        </Magnetic>
      </div>

    </section>
  );
}
