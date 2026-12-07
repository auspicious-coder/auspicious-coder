import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { footerData } from '../../data/footerData';
import Logo from '@/assets/logos/auspicious-coders-logo.png';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const ICON_MAP = {
  Facebook,
  FaXTwitter,
  FaInstagram,
  Linkedin,
  Github,
};

const QUICK_LINK_HREF = {
  'Home': '#home',
  'Services': '#services',
  'Tech Stack': '#tech-stack',
  'Projects': '#projects',
  'About Us': '#about',
  'Team': '#team',
  'Contact': '#contact',
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { company, quickLinks, services, contact, policies } = footerData;
  const { prefersReducedMotion } = useDeviceCapabilities();

  return (
    <footer className="relative bg-[#030612] text-slate-300 pt-16 sm:pt-20 pb-10 border-t border-white/10 overflow-hidden">
      {/* Subtle Top Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-48 bg-blue-600/10 rounded-full blur-[110px] pointer-events-none"
      />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3 group cursor-pointer">
              <div className="w-11 h-11 rounded-full bg-white p-0.5 ring-2 ring-cyan-400/35 shadow-lg overflow-hidden shrink-0">
                <img
                  src={Logo}
                  alt="Auspicious Coder Logo"
                  width="44"
                  height="44"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <span className="font-heading text-xl font-bold text-white group-hover:text-cyan-300 transition-colors block">
                  {company.name}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">
                  Digital Agency
                </span>
              </div>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {company.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {company.socialLinks.map(({ name, url, icon }) => {
                const Icon = ICON_MAP[icon] || Github;
                const isExternal = url && url.startsWith('http');
                return (
                  <motion.a
                    key={name}
                    href={isExternal ? url : '#contact'}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={isExternal ? `${name} (opens in new tab)` : `${name} (contact us)`}
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.08 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                    className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-blue-600/80 hover:border-cyan-400/50 transition-colors cursor-pointer"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => {
                const href = QUICK_LINK_HREF[item] || `#${item.toLowerCase().replace(/\s+/g, '-')}`;
                return (
                  <li key={item}>
                    <a
                      href={href}
                      className="group inline-flex items-center gap-1 text-sm text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer py-0.5"
                    >
                      <span>{item}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white mb-5">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-1 text-sm text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer py-0.5"
                  >
                    <span>{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white mb-5">
              Contact Us
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cyan-400 mt-1 shrink-0" aria-hidden="true" />
                <span className="text-slate-400">{contact.address}</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-cyan-400 mt-1 shrink-0" aria-hidden="true" />
                <div className="flex flex-col space-y-1">
                  {contact.phone.map((number) => (
                    <a
                      key={number}
                      href={`tel:${number.replace(/\s/g, '')}`}
                      className="text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                    >
                      {number}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-cyan-400 mt-1 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-slate-400 hover:text-cyan-300 transition-colors break-all cursor-pointer"
                >
                  {contact.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <FaWhatsapp className="w-4 h-4 text-emerald-400 mt-1 shrink-0" aria-hidden="true" />
                <a
                  href={`https://wa.me/${contact.whatsapp?.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  WhatsApp: {contact.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/10 mt-12 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-slate-500 text-center md:text-left">
            © {currentYear} {company.name}. All rights reserved.
          </p>

          <nav aria-label="Legal links" className="flex flex-wrap justify-center gap-5 sm:gap-6">
            {policies.map(({ name, url }) => (
              <Link
                key={name}
                to={url}
                className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                {name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
