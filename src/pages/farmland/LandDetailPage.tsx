import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  CheckCircle2,
  Landmark,
  ArrowLeft,
  ArrowRight,
  Zap,
  Droplets,
  Truck,
  Sparkles,
  Phone,
  User,
  ShieldCheck,
  Send,
  Eye,
  Lock,
  Layers,
  Heart,
  FileCheck2,
  AlertCircle,
  HelpCircle,
  Compass,
  Clock,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatINR } from '../../utils/formatters';

export const LandDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { landListings, submitLandRequest, currentUser, currentRole, addToast } = useApp();
  const { t, language } = useLanguage();

  const land = landListings.find(l => l.id === id);

  // Gallery state
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  // Application Modal state & 7-step flow
  const [applicationModalOpen, setApplicationModalOpen] = useState(false);
  const [applicationStep, setApplicationStep] = useState(1); // 1: Select/Review -> 2: Requirements -> 3: Proposal Submission -> 4: Success/Track

  // Proposal form state
  const [proposedCrop, setProposedCrop] = useState('Export Roma Tomatoes & Organic Vegetables');
  const [requestedDuration, setRequestedDuration] = useState('3');
  const [intendedStartDate, setIntendedStartDate] = useState(
    new Date(Date.now() + 86400000 * 14).toISOString().split('T')[0]
  );
  const [farmingExperience, setFarmingExperience] = useState('10');
  const [message, setMessage] = useState(
    'We employ drip fertigation and scientific mulch cultivation with assured retail contracts. Seeking long-term lease.'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!land) {
    return (
      <div className="text-center py-16 space-y-4">
        <h2 className="font-heading font-bold text-xl text-[#1F2937]">Agricultural Holding Not Found</h2>
        <p className="text-xs text-gray-500">The requested land parcel may have been leased or removed.</p>
        <Link
          to="/farmland"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#245C36] text-white text-xs font-bold rounded-xl shadow-subtle hover:bg-[#1D4A2B]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Farmland Directory</span>
        </Link>
      </div>
    );
  }

  // Gallery photos (using high quality agricultural farmland photos)
  const gallery = [
    land.imageUrl,
    'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=1000&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1000&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&auto=format&fit=crop&q=80',
  ];

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      submitLandRequest({
        landId: land.id,
        landTitle: land.title,
        landOwnerName: land.ownerName,
        proposedCrop,
        requestedDurationYears: Number(requestedDuration),
        intendedStartDate,
        farmingExperienceYears: Number(farmingExperience),
        message,
      });

      setApplicationStep(4); // Advance to confirmation & tracking step
    }, 700);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Back Breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/farmland')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-[#245C36] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Land Marketplace</span>
        </button>

        <div className="flex items-center gap-2">
          <VerificationBadge status={land.verified ? 'Verified' : 'Pending Verification'} size="md" />
          <span className="text-xs font-bold text-gray-500">ID: #{land.id}</span>
        </div>
      </div>

      {/* Main Grid: Left Gallery & Right Key Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col (7/12): Multi-Image Gallery & Overview */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Photo Banner */}
          <div className="relative rounded-3xl overflow-hidden bg-gray-100 border border-[#E5E7EB] shadow-card h-80 sm:h-[420px]">
            <img
              src={gallery[selectedPhotoIndex]}
              alt={land.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Overlaid Chips */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="bg-white/95 backdrop-blur-md text-[#245C36] text-xs font-bold px-3 py-1.5 rounded-xl border border-gray-200 shadow-subtle">
                {land.areaAcre} Acres
              </span>
              <span className="bg-emerald-900/80 backdrop-blur-md text-emerald-200 text-xs font-bold px-3 py-1.5 rounded-xl border border-emerald-700/60 shadow-subtle">
                {land.proposedArrangement}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {land.location.taluk}, {land.location.district}, {land.location.state}
                </span>
              </div>
              <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-tight">
                {land.title}
              </h1>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedPhotoIndex(idx)}
                className={`relative h-20 rounded-2xl overflow-hidden border-2 transition cursor-pointer ${
                  selectedPhotoIndex === idx
                    ? 'border-[#245C36] ring-2 ring-[#245C36]/20'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Description & Narrative */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E7EB] shadow-card space-y-4">
            <h3 className="font-heading font-bold text-lg text-[#1F2937]">About This Agricultural Parcel</h3>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
              {land.description}
            </p>

            <div className="pt-2">
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">
                Recommended Crops for this Soil & Climate
              </h4>
              <div className="flex flex-wrap gap-2">
                {land.suitableCrops.map((crop, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-xl bg-[#F4F8F4] text-[#245C36] text-xs font-semibold border border-[#CFDFD1]"
                  >
                    🌱 {crop}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Geotagged Location & Simulated Interactive Map */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E7EB] shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-lg text-[#1F2937]">Geographic Location & Boundary</h3>
                <p className="text-xs text-[#6B7280]">
                  Surveyed GPS coordinates with digital cadastral boundary mapping.
                </p>
              </div>
              <span className="text-[10px] font-bold text-[#245C36] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                11.0168° N, 76.9558° E
              </span>
            </div>

            {/* Visual Simulated Satellite Cadastral Map */}
            <div className="relative rounded-2xl overflow-hidden h-60 bg-emerald-950 border border-gray-200">
              <img
                src="https://images.unsplash.com/photo-1524813686514-a57563d77d61?w=1000&auto=format&fit=crop&q=80"
                alt="Cadastral Topographic Map Preview"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Cadastral Polygon Indicator */}
              <div className="absolute inset-10 border-2 border-dashed border-[#8DBF69] rounded-2xl flex items-center justify-center pointer-events-none">
                <span className="bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-white text-xs font-bold flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#8DBF69]" />
                  Cadastral Plot #{land.id} • {land.areaAcre} Acres
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white">
                <span>Taluk: {land.location.taluk}</span>
                <span>Access: {land.roadAccessibility}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col (5/12): Financials, Verification & Landowner Privacy */}
        <div className="lg:col-span-5 space-y-6">
          {/* Action Card: Rent, Tenure & Apply Button */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E7EB] shadow-card space-y-5 sticky top-24">
            <div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
                Annual Lease Rate
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="font-heading font-extrabold text-3xl text-[#245C36]">
                  {formatINR(land.expectedRentPerYear)}
                </span>
                <span className="text-xs text-gray-500 font-medium">/ acre / year</span>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5">
                Total for {land.areaAcre} Acres: <strong>{formatINR(land.expectedRentPerYear * land.areaAcre)}/yr</strong>
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 text-xs">
              <div className="p-3 rounded-xl bg-[#F7F8F4] border border-gray-100">
                <span className="text-[10px] text-gray-400 font-semibold block">SOIL TYPE</span>
                <span className="font-bold text-gray-900 mt-0.5 block">{land.soilType}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F8F4] border border-gray-100">
                <span className="text-[10px] text-gray-400 font-semibold block">IRRIGATION</span>
                <span className="font-bold text-gray-900 mt-0.5 block truncate">{land.waterAvailability}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F8F4] border border-gray-100">
                <span className="text-[10px] text-gray-400 font-semibold block">ELECTRICITY</span>
                <span className="font-bold text-emerald-800 mt-0.5 block">
                  {land.electricityAvailability ? '3-Phase Active' : 'Solar / Off-grid'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F8F4] border border-gray-100">
                <span className="text-[10px] text-gray-400 font-semibold block">MAX DURATION</span>
                <span className="font-bold text-gray-900 mt-0.5 block">{land.availableDurationYears} Years</span>
              </div>
            </div>

            {/* Verification Assurance Tag */}
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#245C36] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-[#245C36] block">
                  State Land Registry Audited
                </span>
                <p className="text-[11px] text-emerald-900 leading-relaxed mt-0.5">
                  Patta and encumbrance certificate verified against district revenue records. Zero civil litigation flagged.
                </p>
              </div>
            </div>

            {/* Primary CTA: Apply for Land */}
            <button
              type="button"
              onClick={() => {
                setApplicationStep(1);
                setApplicationModalOpen(true);
              }}
              className="w-full py-3.5 rounded-2xl bg-[#245C36] hover:bg-[#1D4A2B] text-white font-bold text-sm shadow-elevation hover:shadow-premium transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#8DBF69]" />
              <span>Apply for this Agricultural Land</span>
            </button>

            <p className="text-center text-[10px] text-gray-400 leading-tight">
              Submitting a proposal does not obligate payment. Landowner reviews profile before formal lease generation.
            </p>
          </div>

          {/* Landowner Privacy Protected Profile */}
          <div className="bg-white rounded-3xl p-6 border border-[#E5E7EB] shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-heading font-bold text-sm text-[#1F2937]">Landowner Information</h4>
              <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">
                Privacy Protected
              </span>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F7F8F4] border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-[#245C36] text-white flex items-center justify-center font-bold text-sm">
                {land.ownerName.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h5 className="font-bold text-xs text-gray-900 truncate">{land.ownerName}</h5>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                </div>
                <p className="text-[11px] text-gray-500">Verified Landowner • Member since 2024</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl border border-dashed border-gray-200 text-xs text-gray-500 flex items-center gap-2">
              <Lock className="w-4 h-4 text-gray-400 shrink-0" />
              <span>Direct mobile number & WhatsApp revealed once proposal is accepted.</span>
            </div>
          </div>

          {/* Legal Compliance Disclaimer */}
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-[11px] text-gray-500 leading-relaxed space-y-1">
            <span className="font-bold text-gray-700 block">Statutory Leasing Transparency</span>
            <p>{t.legalDisclaimer}</p>
          </div>
        </div>
      </div>

      {/* 7-STEP APPLICATION FLOW MODAL (Requirement 5) */}
      {applicationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-2.5 py-0.5 rounded-full">
                  Step {applicationStep} of 4 • Lease Proposal
                </span>
                <h3 className="font-heading font-bold text-lg text-gray-900 mt-1">
                  Apply for {land.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setApplicationModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* 7-Step Visual Roadmap Indicator */}
            <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                Application Journey Roadmap
              </span>
              <div className="grid grid-cols-7 gap-1 text-center text-[9px] font-semibold">
                {[
                  { n: 1, label: 'Select' },
                  { n: 2, label: 'Review' },
                  { n: 3, label: 'Submit' },
                  { n: 4, label: 'Track' },
                  { n: 5, label: 'Decision' },
                  { n: 6, label: 'Contract' },
                  { n: 7, label: 'Confirm' },
                ].map(s => (
                  <div
                    key={s.n}
                    className={`p-1 rounded-lg border ${
                      s.n <= applicationStep
                        ? 'bg-[#245C36] text-white border-[#245C36]'
                        : 'bg-white text-gray-400 border-gray-200'
                    }`}
                  >
                    <span className="block font-bold">{s.n}</span>
                    <span className="truncate block">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* MODAL STEP 1: REVIEW TERMS */}
            {applicationStep === 1 && (
              <div className="space-y-4">
                <h4 className="font-heading font-bold text-sm text-gray-900">
                  Step 2. Review Landlord Requirements & Conditions
                </h4>
                <div className="space-y-2 text-xs text-gray-600 bg-[#F7F8F4] p-4 rounded-2xl border border-gray-200">
                  <div className="flex justify-between py-1 border-b border-gray-200/60">
                    <span className="text-gray-400">Total Parcel Size:</span>
                    <strong className="text-gray-900">{land.areaAcre} Acres</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200/60">
                    <span className="text-gray-400">Quoted Annual Rent:</span>
                    <strong className="text-[#245C36]">{formatINR(land.expectedRentPerYear)} / acre</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200/60">
                    <span className="text-gray-400">Soil Condition:</span>
                    <strong className="text-gray-900">{land.soilType}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-gray-200/60">
                    <span className="text-gray-400">Irrigation Setup:</span>
                    <strong className="text-gray-900">{land.waterAvailability}</strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-gray-400">Tenure Available:</span>
                    <strong className="text-gray-900">Up to {land.availableDurationYears} Years</strong>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setApplicationStep(2)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] cursor-pointer shadow-subtle"
                  >
                    <span>Proceed to Proposal Form</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* MODAL STEP 2 & 3: FORM SUBMISSION */}
            {applicationStep === 2 && (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <h4 className="font-heading font-bold text-sm text-gray-900">
                  Step 3. Submit Your Cultivation Proposal
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Proposed Crop(s)
                    </label>
                    <input
                      type="text"
                      value={proposedCrop}
                      onChange={e => setProposedCrop(e.target.value)}
                      placeholder="e.g. Vegetables, Cotton, Turmeric"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Requested Duration (Years)
                    </label>
                    <input
                      type="number"
                      value={requestedDuration}
                      onChange={e => setRequestedDuration(e.target.value)}
                      min="1"
                      max={land.availableDurationYears}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Intended Start Date
                    </label>
                    <input
                      type="date"
                      value={intendedStartDate}
                      onChange={e => setIntendedStartDate(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Your Farming Experience (Yrs)
                    </label>
                    <input
                      type="number"
                      value={farmingExperience}
                      onChange={e => setFarmingExperience(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Proposal Notes for Landowner ({land.ownerName})
                  </label>
                  <textarea
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Mention your irrigation practices, fertilizer approach, and market ties..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                    required
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setApplicationStep(1)}
                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl"
                  >
                    Back
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Submitting Proposal...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Application</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* MODAL STEP 4: CONFIRMATION & STATUS TRACKER */}
            {applicationStep === 4 && (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-subtle">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <h4 className="font-heading font-bold text-lg text-gray-900">
                    Application Successfully Dispatched!
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                    Your proposal for <strong>{land.title}</strong> has been transmitted to {land.ownerName}.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-gray-200 text-left text-xs space-y-2">
                  <div className="flex items-center gap-2 text-[#245C36] font-bold">
                    <Clock className="w-4 h-4" />
                    <span>Next Steps in Journey:</span>
                  </div>
                  <ul className="space-y-1.5 text-gray-600 list-disc list-inside text-[11px]">
                    <li>Landowner reviews your profile and proposed cultivation plan</li>
                    <li>You will receive an automated SMS & notification when accepted</li>
                    <li>Digital contract generation will automatically unlock for review</li>
                  </ul>
                </div>

                <div className="pt-2 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setApplicationModalOpen(false);
                      navigate('/land-requests');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer"
                  >
                    Track Application Status
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
