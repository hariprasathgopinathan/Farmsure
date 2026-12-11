import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Droplets,
  Layers,
  Zap,
  ArrowRight,
  Heart,
  ShieldCheck,
  Check,
  Sparkles,
} from 'lucide-react';
import { LandListing } from '../../types';
import { VerificationBadge } from './VerificationBadge';
import { useLanguage } from '../../context/LanguageContext';

interface LandCardProps {
  land: LandListing;
  onSaveToggle?: (id: string, isSaved: boolean) => void;
  isInitiallySaved?: boolean;
}

export const LandCard: React.FC<LandCardProps> = ({
  land,
  onSaveToggle,
  isInitiallySaved = false,
}) => {
  const { t, language } = useLanguage();
  const [isSaved, setIsSaved] = useState(isInitiallySaved);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextSaved = !isSaved;
    setIsSaved(nextSaved);
    if (onSaveToggle) {
      onSaveToggle(land.id, nextSaved);
    }
  };

  const formattedRent = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(land.expectedRentPerYear);

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-card hover:shadow-elevation hover:border-[#245C36]/30 transition-all duration-200 overflow-hidden flex flex-col group">
      {/* Image & Badges Banner */}
      <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
        <img
          src={land.imageUrl}
          alt={land.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            // Fallback high quality agricultural farmland image
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <VerificationBadge status={land.verified ? 'Verified' : 'Pending Verification'} size="sm" />
          <button
            type="button"
            onClick={handleSave}
            className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer shadow-subtle ${
              isSaved
                ? 'bg-rose-500 text-white scale-110'
                : 'bg-white/80 text-gray-700 hover:bg-white hover:text-rose-500'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save this farmland'}
            aria-label="Save farmland"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Bottom Banner Info */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <div className="bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20 text-xs font-semibold">
            <span>{land.areaAcre} Acres</span>
          </div>
          <div className="bg-[#245C36]/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-emerald-400/30 text-xs font-bold text-white shadow-xs">
            <span>{land.proposedArrangement}</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-[#6B7280] font-medium mb-1">
            <MapPin className="w-3.5 h-3.5 text-[#245C36] shrink-0" />
            <span className="truncate">
              {land.location.taluk}, {land.location.district}, {land.location.state}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-heading font-bold text-base text-[#1F2937] leading-snug group-hover:text-[#245C36] transition-colors line-clamp-1">
            {land.title}
          </h3>

          <p className="text-xs text-[#6B7280] mt-1.5 line-clamp-2 leading-relaxed">
            {land.description}
          </p>

          {/* Key Agriculture Chips */}
          <div className="grid grid-cols-2 gap-2 mt-3.5 pt-3 border-t border-[#E5E7EB] text-xs">
            <div className="flex items-center gap-1.5 text-gray-700">
              <Layers className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span className="truncate">{land.soilType}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-700">
              <Droplets className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="truncate">{land.waterAvailability}</span>
            </div>
            {land.electricityAvailability && (
              <div className="flex items-center gap-1.5 text-emerald-800">
                <Zap className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate">3-Phase Power</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-gray-700">
              <Sparkles className="w-3.5 h-3.5 text-[#245C36] shrink-0" />
              <span className="truncate">{land.availableDurationYears} Yrs Lease</span>
            </div>
          </div>
        </div>

        {/* Footer: Price & CTA */}
        <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-[#6B7280] uppercase tracking-wider block font-medium">
              {t.rentPerYear}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-extrabold font-heading text-[#245C36]">
                {formattedRent}
              </span>
              <span className="text-[11px] text-[#6B7280]">/ acre</span>
            </div>
          </div>

          <Link
            to={`/farmland/${land.id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#245C36] hover:bg-[#1D4A2B] text-white text-xs font-semibold shadow-subtle transition-all cursor-pointer group/btn"
          >
            <span>{t.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

