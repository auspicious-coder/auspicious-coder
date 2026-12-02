import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Clock, Loader2 } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service: 'web-development'
  });
  
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult(""); // Reset previous message

    const formDataToSend = new FormData(event.target);
    // Aapki Access Key yahan hai
    formDataToSend.append("access_key", "hu99f7ed-3c96-41bb-9d83-a822b4bbcd41");
    formDataToSend.append("subject", "New Inquiry from Auspicious Coder Website");
    formDataToSend.append("from_name", "Auspicious Coder Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend
      });

      const data = await response.json();

      if (data.success) {
        setResult("success");
        event.target.reset(); // Form clear
        setFormData({
          name: '', email: '', phone: '', company: '', message: '', service: 'web-development'
        });
      } else {
        setResult("error");
      }
    } catch (error) {
      setResult("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-[#0B1120] relative overflow-hidden transition-colors duration-300">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-400/5 dark:bg-primary-600/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 dark:bg-accent/5 rounded-full blur-[100px] -z-10" />

      <div className="container-custom relative z-10">
        <SectionTitle
          subtitle="Get In Touch"
          title="Ready to Start Your"
          highlight="Project?"
          description="Have an idea? Let's discuss how we can help you bring it to life."
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 mt-16">
          
          {/* ================= LEFT COLUMN ================= */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                {/* Email */}
                <a href="mailto:auspicious.coder.pvt.ltd@gmail.com" className="group flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0 group-hover:scale-110 group-hover:border-primary-500/50 transition-all shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Email Us</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white break-all group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      auspicious.coder.pvt.ltd@gmail.com
                    </p>
                    <p className="text-xs text-slate-400 mt-1">We respond within 24 hours</p>
                  </div>
                </a>

                {/* Phone */}
                <a href="tel:+919472971255" className="group flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0 group-hover:scale-110 group-hover:border-primary-500/50 transition-all shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Call Us</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      +91 9472971255
                    </p>
                    <p className="text-xs text-slate-400 mt-1">Mon-Fri, 9AM-6PM EST</p>
                  </div>
                </a>

                {/* Location - Updated with your text */}
                <div className="group flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-primary-600 dark:text-primary-400 shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Visit Us</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Based in Noida Sector - 62, India
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Remote-first agency. In-person meetings available on request.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Choose Us Box */}
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-900 dark:to-slate-900/50 rounded-3xl p-6 md:p-8 border border-slate-800 dark:border-slate-700 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/20 rounded-full blur-[50px]" />
              
              <h3 className="text-lg font-bold text-white mb-6 relative z-10">Why Choose Us?</h3>
              
              <ul className="space-y-4 relative z-10">
                {[
                  { icon: <CheckCircle2 className="w-5 h-5 text-green-400" />, text: "Free Initial Consultation" },
                  { icon: <ShieldCheck className="w-5 h-5 text-blue-400" />, text: "Transparent Pricing" },
                  { icon: <Clock className="w-5 h-5 text-yellow-400" />, text: "Dedicated Project Manager" },
                  { icon: <CheckCircle2 className="w-5 h-5 text-purple-400" />, text: "Post-launch Support" },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                    {item.icon}
                    <span className="font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: Form ================= */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-10 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
              
              <form onSubmit={onSubmit} className="space-y-6">
                
                {/* Row 1: Name & Email */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                    />
                  </div>
                </div>

                {/* Row 2: Phone & Company */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Company</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Your Company Name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                    />
                  </div>
                </div>

                {/* Service Select */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Service Interested In</label>
                  <select
                    name="service"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all appearance-none cursor-pointer"
                  >
                    <option value="web-development">Web Development</option>
                    <option value="mobile-apps">Mobile Apps</option>
                    <option value="ui-ux">UI/UX Design</option>
                    <option value="cloud-devops">Cloud & DevOps</option>
                    <option value="ai-ml">AI/ML Solutions</option>
                    <option value="consulting">IT Consulting</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Your Message *</label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all resize-none"
                  ></textarea>
                </div>

                {/* Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="privacy"
                    required
                    className="mt-1 w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                  <label htmlFor="privacy" className="text-sm text-slate-600 dark:text-slate-400">
                    I agree to the <a href="/privacy-policy" className="text-primary-600 hover:underline">privacy policy</a> and <a href="/terms-of-service" className="text-primary-600 hover:underline">terms of service</a>.
                  </label>
                </div>

                {/* Submit Button with Loading State */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-gradient-to-r from-primary-600 to-accent rounded-xl hover:from-primary-500 hover:to-accent shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Send Message
                    </>
                  )}
                </button>

                {/* Success / Error Message */}
                {result === "success" && (
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-center gap-3 text-green-700 dark:text-green-400">
                    <CheckCircle2 className="w-5 h-5" />
                    <p className="text-sm font-medium">Thank you! Your message has been sent successfully.</p>
                  </div>
                )}
                {result === "error" && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3 text-red-700 dark:text-red-400">
                    <ShieldCheck className="w-5 h-5" />
                    <p className="text-sm font-medium">Oops! Something went wrong. Please try again or contact us via WhatsApp.</p>
                  </div>
                )}
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;