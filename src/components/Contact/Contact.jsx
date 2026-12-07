import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import SectionTitle from '../common/SectionTitle';
import { MagneticButton, Reveal } from '../motion/MotionPrimitives';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: 'web-development',
  message: '',
  privacy: false,
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(''); // '' | 'success' | 'error'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief project message (at least 10 characters).';
    }
    if (!formData.privacy) {
      nextErrors.privacy = 'Please accept the Privacy Policy and Terms of Service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextVal = type === 'checkbox' ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: nextVal }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
    if (result) setResult('');
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    setResult('');

    const payload = new FormData();
    payload.append('name', formData.name.trim());
    payload.append('email', formData.email.trim());
    payload.append('phone', formData.phone.trim());
    payload.append('company', formData.company.trim());
    payload.append('service', formData.service);
    payload.append('message', formData.message.trim());
    payload.append('access_key', 'hu99f7ed-3c96-41bb-9d83-a822b4bbcd41');
    payload.append('subject', 'New Inquiry from Auspicious Coder Website');
    payload.append('from_name', 'Auspicious Coder Website');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      if (!response.ok) {
        setResult('error');
        return;
      }

      const data = await response.json();
      if (data.success) {
        setResult('success');
        setFormData(INITIAL_FORM);
        setErrors({});
      } else {
        setResult('error');
      }
    } catch {
      setResult('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'peer w-full px-4 pt-6 pb-2.5 rounded-xl bg-slate-50/90 dark:bg-white/[0.04] border text-sm sm:text-base text-slate-900 dark:text-white placeholder-transparent focus:outline-none focus:ring-2 transition-all duration-200';

  const getFieldBorder = (field) =>
    errors[field]
      ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
      : 'border-slate-200 dark:border-white/10 focus:border-blue-500 dark:focus:border-cyan-400 focus:ring-blue-500/20 dark:focus:ring-cyan-400/20';

  const labelFloatClass =
    'pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-slate-500 dark:text-slate-400 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-blue-600 dark:peer-focus:text-cyan-300';

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-slate-50 dark:bg-[#030612] overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[520px] h-[520px] bg-blue-500/[0.06] dark:bg-blue-600/[0.08] rounded-full blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[520px] h-[520px] bg-cyan-500/[0.06] dark:bg-cyan-500/[0.08] rounded-full blur-[130px] pointer-events-none"
      />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Get In Touch"
          title="Ready to Start Your"
          highlight="Project?"
          description="Have an idea or product roadmap? Let's discuss how our senior engineering squad can bring it to life."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* ==================== LEFT COLUMN: CONTACT CARDS ==================== */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Direct Channels
                </h3>

                {/* Email */}
                <a
                  href="mailto:auspicious.coder.pvt.ltd@gmail.com"
                  className="group flex items-start gap-4 p-3 -m-3 rounded-2xl hover:bg-slate-100/80 dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 dark:bg-cyan-400/10 border border-blue-500/20 dark:border-cyan-400/25 flex items-center justify-center text-blue-600 dark:text-cyan-300 shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-0.5">
                      Email Us
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white break-all group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                      auspicious.coder.pvt.ltd@gmail.com
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      We respond within 24 hours
                    </div>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+919472971255"
                  className="group flex items-start gap-4 p-3 -m-3 rounded-2xl hover:bg-slate-100/80 dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-violet-500/10 dark:bg-violet-400/10 border border-violet-500/20 dark:border-violet-400/25 flex items-center justify-center text-violet-600 dark:text-violet-300 shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-0.5">
                      Call Us
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                      +91 9472971255
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Mon–Fri, 9AM–6PM EST
                    </div>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919472971255?text=Hi%20Auspicious%20Coders,%20I%20visited%20your%20website%20and%20need%20help%20with%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 p-3 -m-3 rounded-2xl hover:bg-slate-100/80 dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
                    <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-0.5">
                      WhatsApp Instant Chat
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      +91 9472971255
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Quick project estimates &amp; discovery calls
                    </div>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4 pt-2 border-t border-slate-200/80 dark:border-white/10">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 flex items-center justify-center text-blue-600 dark:text-cyan-300 shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-0.5">
                      Studio Location
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                      Noida Sector - 62, India
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Remote-first agency. In-person meetings available on request.
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Why Choose Us */}
            <Reveal delay={0.1}>
              <div className="relative rounded-3xl p-6 sm:p-8 bg-[#080d1e] text-white border border-white/10 shadow-xl overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-36 h-36 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"
                />
                <h3 className="font-heading text-lg font-bold mb-5 relative z-10">
                  Why Teams Choose Us
                </h3>
                <ul className="space-y-3.5 relative z-10">
                  {[
                    { icon: CheckCircle2, color: 'text-emerald-400', text: 'Free Initial Consultation' },
                    { icon: ShieldCheck, color: 'text-cyan-400', text: 'Transparent Pricing' },
                    { icon: Clock, color: 'text-amber-400', text: 'Dedicated Project Manager' },
                    { icon: CheckCircle2, color: 'text-violet-400', text: 'Post-launch Support' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.text} className="flex items-center gap-3 text-sm text-slate-200">
                        <Icon className={`w-4 h-4 ${item.color} shrink-0`} aria-hidden="true" />
                        <span>{item.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* ==================== RIGHT COLUMN: FORM ==================== */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-9">
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                {/* Row 1: Name & Email */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <div className="relative">
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        placeholder="Your Name"
                        className={`${inputBaseClass} ${getFieldBorder('name')}`}
                      />
                      <label htmlFor="contact-name" className={labelFloatClass}>
                        Your Name *
                      </label>
                    </div>
                    {errors.name && (
                      <p id="error-name" role="alert" className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="relative">
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="Email Address"
                        className={`${inputBaseClass} ${getFieldBorder('email')}`}
                      />
                      <label htmlFor="contact-email" className={labelFloatClass}>
                        Email Address *
                      </label>
                    </div>
                    {errors.email && (
                      <p id="error-email" role="alert" className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Phone & Company */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className={`${inputBaseClass} ${getFieldBorder('phone')}`}
                    />
                    <label htmlFor="contact-phone" className={labelFloatClass}>
                      Phone Number
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      id="contact-company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Company"
                      className={`${inputBaseClass} ${getFieldBorder('company')}`}
                    />
                    <label htmlFor="contact-company" className={labelFloatClass}>
                      Company
                    </label>
                  </div>
                </div>

                {/* Service Select */}
                <div className="relative">
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5 ml-1"
                  >
                    Service Interested In
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-slate-50/90 dark:bg-[#0c1228] border border-slate-200 dark:border-white/10 text-sm sm:text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:border-blue-500 dark:focus:border-cyan-400 focus:ring-blue-500/20 dark:focus:ring-cyan-400/20 cursor-pointer transition-all"
                  >
                    <option value="web-development">Web Development</option>
                    <option value="mobile-apps">Mobile Apps</option>
                    <option value="ui-ux">UI/UX Design</option>
                    <option value="cloud-devops">Cloud &amp; DevOps</option>
                    <option value="ai-ml">AI/ML Solutions</option>
                    <option value="consulting">IT Consulting</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <div className="relative">
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder="Tell us about your project..."
                      className={`${inputBaseClass} resize-none ${getFieldBorder('message')}`}
                    />
                    <label htmlFor="contact-message" className={labelFloatClass}>
                      Your Message *
                    </label>
                  </div>
                  {errors.message && (
                    <p id="error-message" role="alert" className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Privacy Checkbox */}
                <div>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="privacy"
                      name="privacy"
                      checked={formData.privacy}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.privacy)}
                      aria-describedby={errors.privacy ? 'error-privacy' : undefined}
                      className="mt-1 w-4 h-4 min-w-[16px] rounded border-slate-300 dark:border-white/20 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <label
                      htmlFor="privacy"
                      className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed cursor-pointer"
                    >
                      I agree to the{' '}
                      <Link to="/privacy-policy" className="text-blue-600 dark:text-cyan-300 hover:underline font-medium">
                        privacy policy
                      </Link>{' '}
                      and{' '}
                      <Link to="/terms-of-service" className="text-blue-600 dark:text-cyan-300 hover:underline font-medium">
                        terms of service
                      </Link>
                      .
                    </label>
                  </div>
                  {errors.privacy && (
                    <p id="error-privacy" role="alert" className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.privacy}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <MagneticButton
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500 shadow-[0_12px_32px_rgba(37,99,235,0.3)] hover:shadow-[0_16px_40px_rgba(59,130,246,0.45)] transition-all duration-300 disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </MagneticButton>

                {/* Status Banners */}
                <AnimatePresence mode="wait">
                  {result === 'success' && (
                    <motion.div
                      key="success-banner"
                      role="status"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-700 dark:text-emerald-300"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-6 h-6 shrink-0 text-emerald-500"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        aria-hidden="true"
                      >
                        <motion.circle
                          cx="12"
                          cy="12"
                          r="10"
                          initial={prefersReducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45 }}
                        />
                        <motion.path
                          d="m8 12.5 2.7 2.7 5.3-5.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={prefersReducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.35, delay: 0.25 }}
                        />
                      </svg>
                      <p className="text-sm font-medium">
                        Thank you! Your message has been sent successfully. Our squad will reply shortly.
                      </p>
                    </motion.div>
                  )}

                  {result === 'error' && (
                    <motion.div
                      key="error-banner"
                      role="alert"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-rose-700 dark:text-rose-300"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      <p className="text-sm font-medium">
                        Oops! Something went wrong sending your message. Please try again or reach us directly on{' '}
                        <a
                          href="https://wa.me/919472971255"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-semibold"
                        >
                          WhatsApp
                        </a>
                        .
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
