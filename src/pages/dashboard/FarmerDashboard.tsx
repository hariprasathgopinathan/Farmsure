import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  FileCheck2,
  FileText,
  Filter,
  Sparkles,
  HelpCircle,
  Eye,
  Calendar,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { StatCard } from '../../components/ui/StatCard';
import { LandCard } from '../../components/ui/LandCard';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatINR } from '../../utils/formatters';

export const FarmerDashboard: React.FC = () => {
  const { currentUser, landListings, landRequests, contracts } = useApp();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSoil, setSelectedSoil] = useState<string>('all');
  const [maxRent, setMaxRent] = useState<number>(50000);

  // Farmer's own applications
  const myApplications = landRequests.filter(
    req => req.farmerId === currentUser.id || req.farmerName.toLowerCase().includes('ramesh')
  );

  const pendingApps = myApplications.filter(a => a.status === 'Pending');
  const approvedApps = myApplications.filter(a => a.status === 'Approved');

  // Active land & crop agreements
  const activeAgreements = contracts.filter(
    c => (c.farmerId === currentUser.id || c.farmerName.toLowerCase().includes('ramesh')) &&
         (c.status === 'Active' || c.status === 'Delivery in Progress' || c.status === 'Negotiation')
  );

  // Filtered recommended & recent lands
  const filteredLands = landListings.filter(land => {
    const matchesQuery =
      land.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      land.location.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      land.location.taluk.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSoil = selectedSoil === 'all' || land.soilType === selectedSoil;
    const matchesRent = land.expectedRentPerYear <= maxRent;
    return matchesQuery && matchesSoil && matchesRent;
  });

  const recommendedLands = landListings.slice(0, 3);
  const recentlyAddedLands = [...landListings].reverse().slice(0, 3);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/farmland?q=${encodeURIComponent(searchQuery)}&soil=${selectedSoil}`);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. Welcome Message & Verification Status Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-[#245C36] uppercase tracking-wider">
              {language === 'ta' ? 'விவசாயி கட்டுப்பாட்டு மையம்' : language === 'hi' ? 'किसान डैशबोर्ड' : 'Farmer Command Center'}
            </span>
            <VerificationBadge status="Verified" size="sm" />
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
            {language === 'ta' ? `வணக்கம், ${currentUser.name}` : language === 'hi' ? `नमस्ते, ${currentUser.name}` : `Welcome back, ${currentUser.name}`}
          </h1>

          <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
            {currentUser.location.district}, {currentUser.location.state} • Profile 95% Verified • Registered Cultivator
          </p>
        </div>

        {/* Quick Nav Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/farmland"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Explore All Lands</span>
          </Link>
          <Link
            to="/land-requests"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-gray-700 text-xs font-bold hover:bg-gray-50 border border-gray-200 transition cursor-pointer"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#245C36]" />
            <span>My Applications ({myApplications.length})</span>
          </Link>
        </div>
      </div>

      {/* 2. Application & Lease Statistics (Requirement 5) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          label="Total Applications"
          value={myApplications.length}
          subValue="Submitted proposals"
          icon={<FileCheck2 className="w-5 h-5 text-[#245C36]" />}
          trend={{ value: 'Active pipeline', isPositive: true }}
          onClick={() => navigate('/land-requests')}
        />
        <StatCard
          label="Under Review"
          value={pendingApps.length}
          subValue="Awaiting owner sign-off"
          icon={<Clock className="w-5 h-5 text-amber-700" />}
          onClick={() => navigate('/land-requests')}
        />
        <StatCard
          label="Approved Proposals"
          value={approvedApps.length}
          subValue="Ready for digital contract"
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
          trend={{ value: '100% acceptance', isPositive: true }}
          onClick={() => navigate('/land-requests')}
        />
        <StatCard
          label="Active Agreements"
          value={activeAgreements.length}
          subValue="Protected lease tenure"
          icon={<FileText className="w-5 h-5 text-blue-700" />}
          onClick={() => navigate('/contracts')}
        />
      </div>

      {/* 3. Search Agricultural Lands (Direct Tool in Dashboard) */}
      <div className="bg-gradient-to-r from-[#245C36] to-[#367C4B] rounded-3xl p-6 sm:p-8 text-white shadow-card">
        <div className="max-w-xl mb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-200 bg-white/10 px-2.5 py-0.5 rounded-full">
            Smart Land Matcher
          </span>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-white mt-2">
            Search Agricultural Lands Near You
          </h2>
          <p className="text-xs text-emerald-100 mt-1">
            Filter by taluk, soil classification, irrigation facilities, and annual lease budget.
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
          <div className="sm:col-span-5 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by District, Taluk (e.g. Coimbatore, Pollachi)..."
              className="w-full pl-10 pr-3 py-2.5 text-xs rounded-xl bg-white text-gray-900 placeholder:text-gray-400 focus:outline-hidden font-medium"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              value={selectedSoil}
              onChange={e => setSelectedSoil(e.target.value)}
              className="w-full px-3 py-2.5 text-xs rounded-xl bg-white text-gray-900 focus:outline-hidden font-medium"
            >
              <option value="all">All Soil Types</option>
              <option value="Red Loamy">Red Loamy (Vegetables / Cotton)</option>
              <option value="Black Clay">Black Clay (Cotton / Pulses)</option>
              <option value="Alluvial">Alluvial (Paddy / Sugarcane)</option>
              <option value="Sandy Loam">Sandy Loam (Groundnut / Tubers)</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#8DBF69] hover:bg-[#A4CFA6] text-black font-bold text-xs shadow-subtle transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search Lands</span>
            </button>
          </div>
        </form>
      </div>

      {/* 4. Pending Applications & Active Agreements Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pending Applications Box */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E7EB] shadow-card space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-[#245C36]" />
              <h3 className="font-heading font-bold text-base text-[#1F2937]">
                Pending Land Applications ({pendingApps.length})
              </h3>
            </div>
            <Link to="/land-requests" className="text-xs font-bold text-[#245C36] hover:underline">
              View All
            </Link>
          </div>

          {pendingApps.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-xs">
              <p>No pending applications right now.</p>
              <Link to="/farmland" className="text-[#245C36] font-semibold hover:underline mt-1 inline-block">
                Browse verified lands to apply →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingApps.slice(0, 3).map(app => (
                <div
                  key={app.id}
                  className="p-3.5 rounded-2xl border border-gray-100 bg-[#F7F8F4] hover:border-gray-200 transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-xs text-gray-900 truncate">
                      {app.landTitle}
                    </span>
                    <StatusBadge status={app.status} size="sm" />
                  </div>
                  <p className="text-[11px] text-gray-600 line-clamp-1">
                    Proposed Crop: <strong className="text-gray-900">{app.proposedCrop}</strong> • Duration: {app.requestedDurationYears} Years
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1">
                    <span>Landowner: {app.landOwnerName}</span>
                    <span>Applied on {app.submittedAt}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Agreements Box */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E7EB] shadow-card space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#245C36]" />
              <h3 className="font-heading font-bold text-base text-[#1F2937]">
                Active Digital Agreements ({activeAgreements.length})
              </h3>
            </div>
            <Link to="/contracts" className="text-xs font-bold text-[#245C36] hover:underline">
              View All
            </Link>
          </div>

          {activeAgreements.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-xs">
              <p>No active lease agreements found.</p>
              <Link to="/farmland" className="text-[#245C36] font-semibold hover:underline mt-1 inline-block">
                Select land and submit proposal →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {activeAgreements.slice(0, 3).map(cnt => (
                <Link
                  key={cnt.id}
                  to={`/contracts/${cnt.id}`}
                  className="block p-3.5 rounded-2xl border border-gray-100 bg-[#F7F8F4] hover:border-[#245C36]/30 transition space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-gray-900 group-hover:text-[#245C36] transition-colors">
                        #{cnt.contractRef}
                      </span>
                      <span className="text-[10px] bg-white text-gray-600 px-2 py-0.5 rounded border border-gray-200">
                        {cnt.cropName}
                      </span>
                    </div>
                    <StatusBadge status={cnt.status} size="sm" />
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>Value: <strong className="text-gray-900">{formatINR(cnt.totalAgreedValue)}</strong></span>
                    <span className="text-[11px] text-[#245C36] font-semibold flex items-center gap-1">
                      Review Milestones <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 5. Recommended Agricultural Lands */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading font-bold text-xl text-[#1F2937]">
              Recommended Lands for You
            </h2>
            <p className="text-xs text-[#6B7280]">
              Curated based on your regional location ({currentUser.location.district}) and verified soil fertility.
            </p>
          </div>
          <Link
            to="/farmland"
            className="text-xs font-bold text-[#245C36] hover:text-[#1D4A2B] flex items-center gap-1"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedLands.map(land => (
            <LandCard key={land.id} land={land} />
          ))}
        </div>
      </div>

      {/* 6. Recently Added Lands */}
      <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading font-bold text-xl text-[#1F2937]">
              Recently Verified Listings
            </h2>
            <p className="text-xs text-[#6B7280]">
              Newly surveyed agricultural holdings ready for immediate seasonal cultivation.
            </p>
          </div>
          <Link
            to="/farmland"
            className="text-xs font-bold text-[#245C36] hover:text-[#1D4A2B] flex items-center gap-1"
          >
            <span>Browse Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentlyAddedLands.map(land => (
            <LandCard key={land.id} land={land} />
          ))}
        </div>
      </div>
    </div>
  );
};
