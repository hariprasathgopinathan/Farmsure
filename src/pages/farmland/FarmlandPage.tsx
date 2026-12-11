import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Search,
  Filter,
  PlusCircle,
  CheckCircle2,
  Calendar,
  Landmark,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Heart,
  Layers,
  Droplets,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { LandCard } from '../../components/ui/LandCard';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { EmptyState } from '../../components/ui/EmptyState';
import { AddLandModal } from './AddLandModal';

export const FarmlandPage: React.FC = () => {
  const { landListings, currentRole } = useApp();
  const { t, language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = searchParams.get('tab') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const initialSoil = searchParams.get('soil') || 'All';

  const [activeTab, setActiveTab] = useState<'all' | 'saved'>(initialTab === 'saved' ? 'saved' : 'all');
  const [search, setSearch] = useState(initialQuery);
  const [selectedSoil, setSelectedSoil] = useState<string>(initialSoil);
  const [selectedWater, setSelectedWater] = useState<string>('All');
  const [selectedArrangement, setSelectedArrangement] = useState<string>('All');
  const [savedIds, setSavedIds] = useState<string[]>(['land-01']); // sample initially saved land
  const [addModalOpen, setAddModalOpen] = useState(false);

  const handleSaveToggle = (id: string, isSaved: boolean) => {
    if (isSaved) {
      setSavedIds(prev => [...new Set([...prev, id])]);
    } else {
      setSavedIds(prev => prev.filter(x => x !== id));
    }
  };

  const filteredLands = useMemo(() => {
    return landListings.filter(land => {
      if (activeTab === 'saved' && !savedIds.includes(land.id)) {
        return false;
      }

      const matchesSearch =
        land.title.toLowerCase().includes(search.toLowerCase()) ||
        land.location.district.toLowerCase().includes(search.toLowerCase()) ||
        land.location.taluk.toLowerCase().includes(search.toLowerCase()) ||
        land.location.state.toLowerCase().includes(search.toLowerCase()) ||
        land.suitableCrops.some(c => c.toLowerCase().includes(search.toLowerCase()));

      const matchesSoil = selectedSoil === 'All' || land.soilType === selectedSoil;
      const matchesWater = selectedWater === 'All' || land.waterAvailability === selectedWater;
      const matchesArrangement = selectedArrangement === 'All' || land.proposedArrangement === selectedArrangement;

      return matchesSearch && matchesSoil && matchesWater && matchesArrangement;
    });
  }, [landListings, search, selectedSoil, selectedWater, selectedArrangement, activeTab, savedIds]);

  const handleResetFilters = () => {
    setSearch('');
    setSelectedSoil('All');
    setSelectedWater('All');
    setSelectedArrangement('All');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-2.5 py-0.5 rounded-full border border-[#CFDFD1]">
              Verified Farmland Marketplace
            </span>
            <span className="text-xs text-gray-500 font-medium">• {filteredLands.length} Available Holdings</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
            Agricultural Land Directory
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
            Transparent farmland listings with audited soil types, guaranteed irrigation facilities, and legally drafted leases.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {currentRole === 'landowner' && (
            <button
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle transition cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List New Farmland</span>
            </button>
          )}

          <Link
            to="/land-requests"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E5E7EB] text-gray-700 text-xs font-bold hover:bg-gray-50 shadow-subtle transition cursor-pointer"
          >
            <span>My Applications</span>
          </Link>
        </div>
      </div>

      {/* Tabs & Search Filter Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E5E7EB] shadow-card space-y-4">
        {/* Tab Selection */}
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#245C36] text-white shadow-xs'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            All Available Lands ({landListings.length})
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'saved'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Saved Lands ({savedIds.length})</span>
          </button>
        </div>

        {/* Filter Bar Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-4 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by District, Taluk, Crop..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={selectedSoil}
              onChange={e => setSelectedSoil(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium bg-white"
            >
              <option value="All">All Soil Types</option>
              <option value="Red Loamy">Red Loamy</option>
              <option value="Black Clay">Black Clay</option>
              <option value="Alluvial">Alluvial</option>
              <option value="Sandy Loam">Sandy Loam</option>
              <option value="Laterite">Laterite</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={selectedWater}
              onChange={e => setSelectedWater(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium bg-white"
            >
              <option value="All">All Water Sources</option>
              <option value="Borewell 24/7">Borewell 24/7</option>
              <option value="Canal Irrigation">Canal Irrigation</option>
              <option value="Open Well">Open Well</option>
              <option value="Rainfed">Rainfed</option>
            </select>
          </div>

          <div className="sm:col-span-2 flex items-center gap-2">
            <button
              onClick={handleResetFilters}
              className="w-full py-2 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              title="Reset all filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Lands Grid */}
      {filteredLands.length === 0 ? (
        <EmptyState
          title={activeTab === 'saved' ? 'No Saved Farmlands' : 'No Agricultural Holdings Found'}
          description={
            activeTab === 'saved'
              ? 'You have not saved any farmland parcels yet. Tap the heart icon on any land card to bookmark it.'
              : 'Try broadening your search query or reset your soil and irrigation filters.'
          }
          actionLabel="Clear Filters"
          onAction={handleResetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLands.map(land => (
            <LandCard
              key={land.id}
              land={land}
              onSaveToggle={handleSaveToggle}
              isInitiallySaved={savedIds.includes(land.id)}
            />
          ))}
        </div>
      )}

      {/* Add Land Multi-Step Wizard Modal for Landowner */}
      {addModalOpen && <AddLandModal onClose={() => setAddModalOpen(false)} />}
    </div>
  );
};
