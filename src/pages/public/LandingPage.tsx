import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sprout,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  MapPin,
  ChevronDown,
  Layers,
  Droplets,
  Zap,
  Mic,
  Globe,
  Award,
  Users,
  FileText,
  Lock,
  Search,
  Scale,
  Landmark,
  Building,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useApp } from '../../context/AppContext';
import { LandCard } from '../../components/ui/LandCard';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { LanguageSwitcher } from '../../components/ui/LanguageSwitcher';

export const LandingPage: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { landListings, currentRole, switchRole } = useApp();
  const navigate = useNavigate();

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [filterType, setFilterType] = useState<string>('all');

  const filteredLands = landListings.slice(0, 3);

  // FAQ items in 3 languages
  const faqs = [
    {
      q:
        language === 'ta'
          ? 'FarmSure இல் நிலங்கள் எவ்வாறு சரிபார்க்கப்படுகின்றன?'
          : language === 'hi'
          ? 'FarmSure पर कृषि भूमि का सत्यापन कैसे किया जाता है?'
          : 'How does FarmSure verify agricultural land listings?',
      a:
        language === 'ta'
          ? 'ஒவ்வொரு நிலமும் வருவாய் துறை பட்டா/சிட்டா ஆவணங்கள், வில்லங்க சான்றிதழ் மற்றும் நேரடி புவிசார் ஆய்வு மூலம் நிர்வாக குழுவால் சரிபார்க்கப்படுகிறது. எந்த நிலமும் தானாக சரிபார்க்கப்படுவதில்லை.'
          : language === 'hi'
          ? 'प्रत्येक भूमि पार्सल को राजस्व खतौनी, 7/12 नकल और अधिकृत टीम द्वारा भौतिक सर्वेक्षण के बाद ही स्वीकृत किया जाता है। कोई भी लिस्टिंग स्वतः सत्यापित नहीं होती।'
          : 'Every agricultural holding is cross-verified against state land revenue records (Patta / Chitta, 7/12 extract), encumbrance status, and physical GPS coordinate audit by our field officers. No listing is ever automatically verified.',
    },
    {
      q:
        language === 'ta'
          ? 'டிஜிட்டல் குத்தகை ஒப்பந்தம் சட்டப்பூர்வமாக செல்லுபடியாகுமா?'
          : language === 'hi'
          ? 'क्या डिजिटल पट्टा समझौता कानूनी रूप से मान्य है?'
          : 'Is the FarmSure digital agreement legally binding?',
      a:
        language === 'ta'
          ? 'FarmSure மாதிரி குத்தகை ஒப்பந்தங்கள் சட்ட நிபுணர்களால் வகுக்கப்பட்டுள்ளன. இருதரப்பு டிஜிட்டல் ஒப்புதல் மற்றும் தணிக்கை நேர முத்திரை பதிவு செய்யப்படுகிறது. அரசு விதிகளின்படி முத்திரைத்தாள் பதிவை மேற்கொள்ளலாம்.'
          : language === 'hi'
          ? 'अनुबंध भारत के मॉडल कृषि पट्टा कानून के अनुसार तैयार किए गए हैं। दोनों पक्षों की डिजिटल सहमति और ऑडिट ट्रेल दर्ज की जाती है, जिसे स्टांप ड्यूटी के साथ पंजीकृत किया जा सकता है।'
          : 'FarmSure agreements are drafted according to the Model Agricultural Land Leasing Act framework with complete digital consent timestamps, IP records, and audit logs. Users are provided downloadable agreement documents for local stamp duty compliance.',
    },
    {
      q:
        language === 'ta'
          ? 'குரல் உதவியாளரை எவ்வாறு பயன்படுத்துவது?'
          : language === 'hi'
          ? 'वॉयस असिस्टेंट का उपयोग कैसे करें?'
          : 'How does the Multilingual Voice Assistant work for farmers?',
      a:
        language === 'ta'
          ? 'திரையின் கீழ் வலது மூலையில் உள்ள மைக்ரோஃபோன் பொத்தானை அழுத்தவும். தமிழில் "கோவையில் உள்ள நிலங்களை காட்டு" அல்லது "விண்ணப்ப நிலையை கூறு" என்று பேசலாம். இணைய வேகம் குறைவாக இருந்தாலும் எழுத்து வடிவிலும் அணுகலாம்.'
          : language === 'hi'
          ? 'स्क्रीन के नीचे दाईं ओर माइक बटन दबाएं। आप हिंदी में बोल सकते हैं जैसे "मुझे खेती के लिए जमीन चाहिए"। यह कम इंटरनेट पर भी टेक्स्ट द्वारा आसानी से काम करता है।'
          : 'Tap the floating microphone button at the bottom right. Speak naturally in Tamil, Hindi, or English. You can search for lands, check proposal statuses, or ask general questions with large, rural-accessible touch targets.',
    },
    {
      q:
        language === 'ta'
          ? 'விவசாயிகளுக்கு என்னென்ன பாதுகாப்பு வழங்கப்படுகிறது?'
          : language === 'hi'
          ? 'किसानों को पट्टे में क्या सुरक्षा मिलती है?'
          : 'What tenure protection is provided to cultivating farmers?',
      a:
        language === 'ta'
          ? 'ஒப்பந்த காலம் முடியும் வரை திடீர் வெளியேற்றம் இன்றி முழு பாதுகாப்பு, நிர்ணயிக்கப்பட்ட வாடகை உத்தரவாதம், பாசன வசதி உறுதிப்படுத்தல் வழங்கப்படுகிறது.'
          : language === 'hi'
          ? 'अनुबंध की पूरी अवधि के दौरान बेदखली से सुरक्षा, स्थिर किराया दरें और जल स्रोतों की वास्तविक गारंटी प्रदान की जाती है।'
          : 'Farmers receive fixed-tenure security against arbitrary eviction, transparent non-predatory rent schedules, verified irrigation assurances, and milestone-linked payment escrow.',
    },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO SECTION (Requirement 3) */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* Subtle Background Radial */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-[#8DBF69]/10 rounded-full blur-3xl" />
          <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-[#245C36]/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Trust Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E7EB] shadow-subtle text-xs font-semibold text-[#245C36]">
                <ShieldCheck className="w-4 h-4 text-[#245C36]" />
                <span>State Land Records Verified & Geotagged</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#1F2937] tracking-tight leading-[1.12]">
                {language === 'ta' ? (
                  <>
                    விவசாய நிலத்தின் <span className="text-[#245C36] underline decoration-[#8DBF69] decoration-wavy decoration-2">முழு திறனையும்</span> வெளிக்கொணருங்கள்.
                  </>
                ) : language === 'hi' ? (
                  <>
                    कृषि भूमि की <span className="text-[#245C36] underline decoration-[#8DBF69] decoration-wavy decoration-2">वास्तविक क्षमता</span> को अनलॉक करें।
                  </>
                ) : (
                  <>
                    Unlock the Potential of <span className="text-[#245C36]">Agricultural Land.</span>
                  </>
                )}
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#6B7280] max-w-2xl leading-relaxed">
                {t.heroDescription}
              </p>

              {/* Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/farmland"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#245C36] hover:bg-[#1D4A2B] text-white font-bold text-sm shadow-premium hover:shadow-elevation transition-all cursor-pointer group"
                >
                  <span>{t.heroExploreBtn}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F4F8F4] text-[#1F2937] font-bold text-sm border border-[#E5E7EB] shadow-subtle hover:border-[#245C36]/40 transition-all cursor-pointer"
                >
                  <Landmark className="w-4 h-4 text-[#245C36]" />
                  <span>{t.heroListBtn}</span>
                </Link>
              </div>

              {/* Live Mini Stats */}
              <div className="pt-8 border-t border-[#E5E7EB] grid grid-cols-3 gap-4">
                <div>
                  <span className="font-heading font-extrabold text-2xl text-[#1F2937] block">42,000+</span>
                  <span className="text-xs text-[#6B7280] font-medium">Acres Verified</span>
                </div>
                <div>
                  <span className="font-heading font-extrabold text-2xl text-[#245C36] block">3,800+</span>
                  <span className="text-xs text-[#6B7280] font-medium">Active Leases</span>
                </div>
                <div>
                  <span className="font-heading font-extrabold text-2xl text-[#1F2937] block">99.8%</span>
                  <span className="text-xs text-[#6B7280] font-medium">Dispute-Free</span>
                </div>
              </div>
            </div>

            {/* Right Agricultural Visual (Modern SaaS Hero Frame) */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Image Card */}
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white relative">
                  <img
                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000&auto=format&fit=crop&q=80"
                    alt="Lush green agricultural farmland"
                    className="w-full h-80 lg:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Overlaid Verified Tag */}
                  <div className="absolute top-4 left-4">
                    <VerificationBadge status="Verified" size="md" />
                  </div>

                  {/* Floating Land Details Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-white/40 shadow-elevation">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
                          Featured Verified Holding
                        </span>
                        <h4 className="font-heading font-bold text-sm text-[#1F2937]">
                          Kongu Valley Organic Farmland
                        </h4>
                        <p className="text-xs text-[#6B7280] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#245C36]" />
                          Pollachi, Coimbatore • 14 Acres
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-[#245C36] block">₹32,000</span>
                        <span className="text-[10px] text-gray-500">/ acre / yr</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Micro Badge - Trust Indicator */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-3 shadow-premium border border-gray-100 flex items-center gap-2.5 animate-bounce duration-1000">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#245C36] flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-900">Patta Title Audited</span>
                    <span className="block text-[10px] text-gray-400">Zero legal disputes</span>
                  </div>
                </div>

                {/* Floating Micro Badge - Voice Assistant */}
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-3 shadow-premium border border-gray-100 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-gray-900">Voice Assistant Ready</span>
                    <span className="block text-[10px] text-gray-400">Tamil, Hindi & English</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLATFORM STATISTICS (Section 1) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E5E7EB] shadow-card">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-3 py-1 rounded-full">
              Platform Metrics
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1F2937] mt-3">
              {t.statsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100 text-center">
            <div className="pt-4 md:pt-0">
              <p className="font-heading font-extrabold text-3xl sm:text-4xl text-[#245C36]">42,500+</p>
              <p className="text-xs text-[#6B7280] font-medium mt-1">Cultivable Acres Audited</p>
            </div>
            <div className="pt-4 md:pt-0 md:pl-6">
              <p className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1F2937]">18,200+</p>
              <p className="text-xs text-[#6B7280] font-medium mt-1">Registered Farmers</p>
            </div>
            <div className="pt-4 md:pt-0 md:pl-6">
              <p className="font-heading font-extrabold text-3xl sm:text-4xl text-[#245C36]">₹48.5 Cr</p>
              <p className="text-xs text-[#6B7280] font-medium mt-1">Direct Bank Lease Value</p>
            </div>
            <div className="pt-4 md:pt-0 md:pl-6">
              <p className="font-heading font-extrabold text-3xl sm:text-4xl text-emerald-600">100%</p>
              <p className="text-xs text-[#6B7280] font-medium mt-1">Revenue Registry Verified</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW FARMSURE WORKS (Section 2) */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-3 py-1 rounded-full">
            Step-by-Step Flow
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1F2937] mt-3">
            {t.howItWorksTitle}
          </h2>
          <p className="text-sm text-[#6B7280] mt-2">
            {t.howItWorksSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: '01',
              title: t.step1Title,
              desc: t.step1Desc,
              icon: <Search className="w-6 h-6 text-[#245C36]" />,
            },
            {
              num: '02',
              title: t.step2Title,
              desc: t.step2Desc,
              icon: <FileText className="w-6 h-6 text-[#245C36]" />,
            },
            {
              num: '03',
              title: t.step3Title,
              desc: t.step3Desc,
              icon: <Scale className="w-6 h-6 text-[#245C36]" />,
            },
            {
              num: '04',
              title: t.step4Title,
              desc: t.step4Desc,
              icon: <ShieldCheck className="w-6 h-6 text-[#245C36]" />,
            },
          ].map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-card hover:shadow-elevation hover:border-[#245C36]/30 transition-all duration-200 relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4F8F4] flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="font-heading font-extrabold text-2xl text-gray-200 group-hover:text-[#8DBF69] transition-colors">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-base text-[#1F2937] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-semibold text-[#245C36]">
                <span>Validated Security</span>
                <CheckCircle2 className="w-3.5 h-3.5 ml-1.5 text-emerald-600" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. BENEFITS FOR FARMERS & LANDOWNERS (Sections 3 & 4) */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Farmers Column */}
          <div className="bg-gradient-to-br from-white to-[#F4F8F4] rounded-3xl p-8 sm:p-10 border border-[#CFDFD1] shadow-card space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-[#245C36] text-white flex items-center justify-center shadow-subtle">
              <Sprout className="w-6 h-6 text-[#8DBF69]" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#245C36]">
                For Cultivators
              </span>
              <h3 className="font-heading font-bold text-2xl text-[#1F2937] mt-1">
                {t.farmerBenefitsTitle}
              </h3>
              <p className="text-xs text-[#6B7280] mt-1.5 leading-relaxed">
                {t.farmerBenefitsSubtitle}
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              {[
                { title: 'Guaranteed Long-Term Tenure', desc: 'Legally protected against arbitrary land retrieval mid-season.' },
                { title: 'Transparent Fair Rents', desc: 'No predatory commission brokers or hidden fees.' },
                { title: 'Verified Soil & Water Reports', desc: 'Pre-inspected borewells, electrical connections, and soil profiles.' },
                { title: 'Voice-Guided Experience', desc: 'Search and apply simply by speaking in Tamil, Hindi, or English.' },
              ].map((b, i) => (
                <div key={i} className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs text-gray-900">{b.title}</h5>
                    <p className="text-[11px] text-gray-500 mt-0.5">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/farmland"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#245C36] hover:text-[#1D4A2B] pt-2"
            >
              <span>Explore Farmland for Lease</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Landowners Column */}
          <div className="bg-gradient-to-br from-white to-amber-50/30 rounded-3xl p-8 sm:p-10 border border-amber-200/60 shadow-card space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-amber-800 text-white flex items-center justify-center shadow-subtle">
              <Landmark className="w-6 h-6 text-amber-200" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                For Farmland Owners
              </span>
              <h3 className="font-heading font-bold text-2xl text-[#1F2937] mt-1">
                {t.landownerBenefitsTitle}
              </h3>
              <p className="text-xs text-[#6B7280] mt-1.5 leading-relaxed">
                {t.landownerBenefitsSubtitle}
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              {[
                { title: 'Absolute Title Protection', desc: 'Clear digital agreements stating cultivating rights never imply ownership transfer.' },
                { title: 'Direct Automated Bank Escrow', desc: 'Lease payments deposited reliably directly into your bank account.' },
                { title: 'Zero Encroachment Risk', desc: 'Every tenant farmer is identity-verified through Aadhaar KYC.' },
                { title: 'Continuous Farmland Productivity', desc: 'Keep your agricultural land fertile, cultivated, and appreciated.' },
              ].map((b, i) => (
                <div key={i} className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-xs text-gray-900">{b.title}</h5>
                    <p className="text-[11px] text-gray-500 mt-0.5">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 hover:text-amber-900 pt-2"
            >
              <span>List Your Land Today</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. VERIFIED LAND MARKETPLACE PREVIEW (Section 5) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-3 py-1 rounded-full">
              Verified Marketplace
            </span>
            <h2 className="font-heading font-bold text-3xl text-[#1F2937] mt-3">
              {t.marketplacePreviewTitle}
            </h2>
            <p className="text-xs text-[#6B7280] mt-1">
              {t.marketplacePreviewSubtitle}
            </p>
          </div>

          <Link
            to="/farmland"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#245C36] hover:text-[#1D4A2B] bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-subtle hover:border-[#245C36]/30 self-start sm:self-auto"
          >
            <span>View All ({landListings.length}) Holdings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Land Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLands.map((land) => (
            <LandCard key={land.id} land={land} />
          ))}
        </div>
      </section>

      {/* 6. SECURITY AND TRUST PROTOCOL (Section 6) */}
      <section id="security" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-[#111827] text-white rounded-3xl p-8 sm:p-14 border border-gray-800 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8DBF69] bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60">
              Institutional Security
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mt-4">
              {t.securityTitle}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
              {t.securitySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3 p-6 rounded-2xl bg-gray-900/60 border border-gray-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center font-bold">
                1
              </div>
              <h4 className="font-heading font-bold text-base text-white">Patta & Chitta Land Verification</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Ownership deeds are verified against official state land registry databases by trained verification officers. No land is ever auto-verified.
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-gray-900/60 border border-gray-800">
              <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-400 flex items-center justify-center font-bold">
                2
              </div>
              <h4 className="font-heading font-bold text-base text-white">Digital Consent Audit Trail</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Every mutual agreement registers biometric/OTP timestamps, device IP hashes, and dual-party confirmation logs.
              </p>
            </div>

            <div className="space-y-3 p-6 rounded-2xl bg-gray-900/60 border border-gray-800">
              <div className="w-10 h-10 rounded-xl bg-purple-950 text-purple-400 flex items-center justify-center font-bold">
                3
              </div>
              <h4 className="font-heading font-bold text-base text-white">Bank-Grade Escrow Tranches</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Financial disbursements are tied to verified milestones, safeguarding advance deposits and guaranteeing timely rent receipts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VOICE ASSISTANT DEMO SECTION (Section 7) */}
      <section id="voice" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#245C36] via-[#367C4B] to-[#1D4A2B] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-xs font-semibold text-emerald-200 border border-white/20">
                <Mic className="w-3.5 h-3.5 text-[#8DBF69]" />
                <span>Rural Accessibility First</span>
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
                {t.voiceTitle}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100 max-w-xl leading-relaxed">
                {t.voiceSubtitle}
              </p>

              {/* Sample Voice Prompts */}
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                  "எனக்கு விவசாய நிலம் வேண்டும்"
                </span>
                <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                  "मुझे खेती के लिए जमीन चाहिए"
                </span>
                <span className="bg-white/15 px-3 py-1.5 rounded-xl border border-white/20">
                  "Show available lands near me"
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-white text-[#245C36] flex items-center justify-center shadow-2xl mb-4 animate-pulse">
                <Mic className="w-10 h-10 text-[#245C36]" />
              </div>
              <p className="text-xs text-emerald-200 font-semibold mb-3">
                Tap floating assistant at bottom right anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. MULTILINGUAL ACCESSIBILITY (Section 8) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E5E7EB] shadow-card">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-3 py-1 rounded-full">
              Localization
            </span>
            <h2 className="font-heading font-bold text-3xl text-[#1F2937] mt-3">
              {t.multilingualTitle}
            </h2>
            <p className="text-xs text-[#6B7280] mt-1.5">
              {t.multilingualSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                code: 'en',
                lang: 'English',
                tag: 'Primary International',
                sample: 'Transparent agricultural land access & verified contract farming.',
              },
              {
                code: 'ta',
                lang: 'தமிழ்',
                tag: 'தமிழ்நாடு விவசாயிகளுக்கு',
                sample: 'சரிபார்க்கப்பட்ட விவசாய நிலங்கள் மற்றும் பாதுகாப்பான டிஜிட்டல் ஒப்பந்தங்கள்.',
              },
              {
                code: 'hi',
                lang: 'हिन्दी',
                tag: 'उत्तर भारत कृषकों हेतु',
                sample: 'पारदर्शी पट्टा प्रणाली, सत्यापित भूमि रिकॉर्ड और सुरक्षित डिजिटल अनुबंध।',
              },
            ].map((item) => (
              <div
                key={item.code}
                onClick={() => setLanguage(item.code as any)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                  language === item.code
                    ? 'border-[#245C36] bg-[#F4F8F4] shadow-subtle ring-2 ring-[#245C36]/20'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-heading font-bold text-lg text-gray-900">{item.lang}</h4>
                  <span className="text-[10px] font-semibold text-[#245C36] bg-emerald-50 px-2 py-0.5 rounded">
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{item.sample}</p>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#245C36]">
                  <span>{language === item.code ? 'Currently Active' : 'Switch Language'}</span>
                  <span>{language === item.code ? '✓' : '→'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS (Section 9) */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-3 py-1 rounded-full">
            Knowledge Base
          </span>
          <h2 className="font-heading font-bold text-3xl text-[#1F2937] mt-3">
            {t.faqTitle}
          </h2>
          <p className="text-xs text-[#6B7280] mt-1">
            {t.faqSubtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-subtle transition-all"
            >
              <button
                type="button"
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-gray-50/50"
              >
                <span className="font-heading font-bold text-sm text-[#1F2937]">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-200 shrink-0 ${
                    activeFaq === idx ? 'rotate-180 text-[#245C36]' : ''
                  }`}
                />
              </button>

              {activeFaq === idx && (
                <div className="px-5 pb-5 text-xs text-[#6B7280] leading-relaxed border-t border-gray-100 pt-3">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 10. PRE-FOOTER CTA */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-gradient-to-r from-[#111827] to-[#1F2937] rounded-3xl p-10 sm:p-14 text-white text-center shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Ready to transform agricultural land access?
            </h2>
            <p className="text-xs sm:text-sm text-gray-400">
              Join thousands of farmers and landowners building predictable, verified, and legally assured agricultural partnerships.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/register"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#245C36] hover:bg-[#1D4A2B] text-white font-bold text-xs shadow-elevation transition"
              >
                Create Free Account
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition"
              >
                Sign In to Workspace
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
