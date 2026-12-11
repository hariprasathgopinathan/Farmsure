import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Globe,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Sprout,
  Heart,
} from 'lucide-react';
import { BrandLogo } from '../components/ui/BrandLogo';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { VoiceAssistant } from '../components/voice/VoiceAssistant';

export const PublicLayout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language } = useLanguage();
  const { currentUser, currentRole } = useApp();
  const location = useLocation();

  const navLinks = [
    { label: t.home, path: '/' },
    { label: t.about, path: '/#about' },
    { label: t.howItWorks, path: '/#how-it-works' },
    { label: t.exploreLands, path: '/farmland' },
    { label: t.securityTrust, path: '/#security' },
    { label: t.contact, path: '/#contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F4] text-[#1F2937]">
      {/* Top Notification Bar for Compliance & Multilingual Awareness */}
      <div className="bg-[#245C36] text-white py-1.5 px-4 text-xs font-medium text-center flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 bg-[#367C4B] px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider text-emerald-100">
          Govt Agritech Linkage
        </span>
        <span>
          {language === 'ta'
            ? 'அரசு நிலப்பதிவேடு மற்றும் பட்டா/சிட்டா சரிபார்ப்பு ஒருங்கிணைக்கப்பட்டது.'
            : language === 'hi'
            ? 'राज्य राजस्व भूमि रिकॉर्ड एवं खतौनी सत्यापन प्रणाली से एकीकृत।'
            : 'Synchronized with state agricultural revenue records & e-Sign digital consent.'}
        </span>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <BrandLogo size="md" />

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-semibold text-[#1F2937]/90">
              {navLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  className="hover:text-[#245C36] transition-colors relative py-1 text-xs xl:text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Action Buttons & Language Switcher */}
            <div className="hidden md:flex items-center gap-3">
              <LanguageSwitcher variant="compact" />

              <Link
                to="/login"
                className="px-4 py-2 text-xs font-bold text-[#245C36] hover:bg-[#F4F8F4] rounded-xl transition border border-transparent hover:border-[#CFDFD1] cursor-pointer"
              >
                {t.login}
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#245C36] hover:bg-[#1D4A2B] text-white text-xs font-bold shadow-subtle hover:shadow-elevation transition-all cursor-pointer"
              >
                <span>{t.getStarted}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger & Language Selector */}
            <div className="flex md:hidden items-center gap-2">
              <LanguageSwitcher variant="compact" />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 cursor-pointer"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#E5E7EB] bg-white px-5 py-5 space-y-3.5 animate-in slide-in-from-top-2 duration-150 shadow-elevation">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-bold text-[#1F2937] hover:text-[#245C36] py-1.5"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 border-t border-[#E5E7EB] flex flex-col gap-2.5">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-[#1F2937] hover:bg-gray-50"
              >
                {t.login}
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold shadow-subtle"
              >
                {t.getStarted}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Professional Footer (Section 10) */}
      <footer className="bg-[#111827] text-white border-t border-gray-800 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800">
            {/* Col 1: Brand Info */}
            <div className="lg:col-span-2 space-y-4">
              <BrandLogo size="lg" variant="dark" />
              <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
                FarmSure is India’s premier digital agricultural land access and contract farming SaaS platform. 
                Connecting smallholder farmers with verified landowners through transparent listings, statutory compliance, and digital agreements.
              </p>
              <div className="pt-2 flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-xs font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>State Revenue Audited</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/60 text-blue-300 text-xs font-medium">
                  <Globe className="w-3.5 h-3.5" />
                  <span>ISO 27001 Security Standard</span>
                </span>
              </div>
            </div>

            {/* Col 2: For Farmers */}
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-sm text-white tracking-wider uppercase text-emerald-400">
                For Farmers
              </h4>
              <ul className="space-y-2 text-xs text-gray-400">
                <li><Link to="/farmland" className="hover:text-white transition">Explore Verified Lands</Link></li>
                <li><Link to="/farmland" className="hover:text-white transition">Soil & Water Audits</Link></li>
                <li><Link to="/contracts" className="hover:text-white transition">Model Tenancy Contracts</Link></li>
                <li><Link to="/dashboard" className="hover:text-white transition">Application Tracking</Link></li>
                <li><Link to="/#voice" className="hover:text-white transition">Tamil & Hindi Voice Search</Link></li>
              </ul>
            </div>

            {/* Col 3: For Landowners */}
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-sm text-white tracking-wider uppercase text-emerald-400">
                For Landowners
              </h4>
              <ul className="space-y-2 text-xs text-gray-400">
                <li><Link to="/register" className="hover:text-white transition">List Agricultural Land</Link></li>
                <li><Link to="/#security" className="hover:text-white transition">Patta Verification Process</Link></li>
                <li><Link to="/contracts" className="hover:text-white transition">Direct Bank Lease Escrow</Link></li>
                <li><Link to="/admin" className="hover:text-white transition">Title Encroachment Protection</Link></li>
                <li><Link to="/login" className="hover:text-white transition">Landowner Portal</Link></li>
              </ul>
            </div>

            {/* Col 4: Platform & Legal */}
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-sm text-white tracking-wider uppercase text-emerald-400">
                Legal & Governance
              </h4>
              <ul className="space-y-2 text-xs text-gray-400">
                <li><a href="#security" className="hover:text-white transition">Security & Trust Protocol</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition">Model Tenancy Framework</a></li>
                <li><a href="#faq" className="hover:text-white transition">Dispute Resolution Process</a></li>
                <li><span className="text-gray-500">Privacy Policy & IT Act 2000</span></li>
                <li><span className="text-gray-500">Digital Consent Terms</span></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} FarmSure Technologies Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span>English / தமிழ் / हिन्दी</span>
              <span>Made for Indian Agriculture</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Accessible Multilingual Voice Assistant */}
      <VoiceAssistant />
    </div>
  );
};
