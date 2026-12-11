import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Landmark,
  MapPin,
  FileCheck2,
  Users,
  PlusCircle,
  CheckCircle2,
  XCircle,
  Eye,
  Calendar,
  Sparkles,
  AlertCircle,
  ShieldCheck,
  Clock,
  ArrowRight,
  Send,
  FileText,
  Layers,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { StatCard } from '../../components/ui/StatCard';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatINR } from '../../utils/formatters';
import { AddLandModal } from '../farmland/AddLandModal';
import { LandRequest } from '../../types';

export const LandownerDashboard: React.FC = () => {
  const { currentUser, landListings, landRequests, updateLandRequestStatus, addToast, contracts } = useApp();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [addLandModalOpen, setAddLandModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<LandRequest | null>(null);

  // Filter listings belonging to landowner
  const myListings = landListings.filter(
    l => l.ownerId === currentUser.id || l.ownerName.toLowerCase().includes('bala') || l.ownerName.toLowerCase().includes('krishnan')
  );

  const verifiedProperties = myListings.filter(l => l.verified);
  const pendingProperties = myListings.filter(l => !l.verified);
  const pendingRequests = landRequests.filter(r => r.status === 'Pending');
  const activeAgreements = contracts.filter(c => c.status === 'Active' || c.status === 'Delivery in Progress');

  const handleAcceptProposal = (req: LandRequest) => {
    updateLandRequestStatus(req.id, 'Approved');
    addToast(
      'Proposal Accepted!',
      `You accepted ${req.farmerName}'s application. Digital lease agreement generated.`,
      'success'
    );
    setSelectedRequest(null);
  };

  const handleRejectProposal = (req: LandRequest) => {
    updateLandRequestStatus(req.id, 'Declined');
    addToast('Proposal Declined', `Proposal from ${req.farmerName} has been declined.`, 'warning');
    setSelectedRequest(null);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. Header with Title & Action */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-600 animate-pulse" />
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
              Landowner Estate Portal
            </span>
            <VerificationBadge status="Verified" size="sm" />
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
            Welcome, {currentUser.name}
          </h1>

          <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
            {currentUser.location.district}, {currentUser.location.state} • {myListings.length} Registered Land Parcels • Protected Title Deeds
          </p>
        </div>

        {/* Action Button */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setAddLandModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle transition cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Agricultural Land</span>
          </button>

          <Link
            to="/land-listings"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E5E7EB] text-gray-700 text-xs font-bold hover:bg-gray-50 shadow-subtle transition cursor-pointer"
          >
            <span>My Listings ({myListings.length})</span>
          </Link>
        </div>
      </div>

      {/* 2. Overview 5 Stat Cards (Requirement 6) */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          label="Total Properties"
          value={myListings.length}
          subValue="Registered parcels"
          icon={<Landmark className="w-5 h-5 text-amber-700" />}
          onClick={() => navigate('/land-listings')}
        />
        <StatCard
          label="Verified Properties"
          value={verifiedProperties.length}
          subValue="Patta records certified"
          icon={<ShieldCheck className="w-5 h-5 text-emerald-600" />}
          onClick={() => navigate('/land-listings')}
        />
        <StatCard
          label="Pending Verification"
          value={pendingProperties.length}
          subValue="Under administrative audit"
          icon={<Clock className="w-5 h-5 text-amber-600" />}
          onClick={() => navigate('/land-listings')}
        />
        <StatCard
          label="Active Agreements"
          value={activeAgreements.length}
          subValue="Current leases in effect"
          icon={<FileText className="w-5 h-5 text-blue-600" />}
          onClick={() => navigate('/contracts')}
        />
        <StatCard
          label="Farmer Applications"
          value={pendingRequests.length}
          subValue="Proposals awaiting action"
          icon={<FileCheck2 className="w-5 h-5 text-purple-600" />}
          trend={{ value: `${pendingRequests.length} new`, isPositive: pendingRequests.length > 0 }}
          onClick={() => navigate('/land-requests')}
        />
      </div>

      {/* 3. Farmer Applications Pending Review (Requirement 6) */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E7EB] shadow-card space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-[#245C36]" />
            <h3 className="font-heading font-bold text-base text-[#1F2937]">
              Farmer Lease Applications Requiring Review ({pendingRequests.length})
            </h3>
          </div>
          <Link to="/land-requests" className="text-xs font-bold text-[#245C36] hover:underline">
            View All Applications
          </Link>
        </div>

        {pendingRequests.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-xs">
            <p>No pending farmer applications at the moment.</p>
            <p className="mt-1">When farmers apply for your listed parcels, they will appear here with full cultivation proposals.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingRequests.map(req => (
              <div
                key={req.id}
                className="p-4 rounded-2xl border border-gray-200 bg-[#F7F8F4] hover:border-[#245C36]/30 transition space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#245C36] text-white flex items-center justify-center font-bold text-xs">
                      {req.farmerName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-xs text-gray-900">{req.farmerName}</h4>
                      <span className="text-[10px] text-gray-400">{req.farmerLocation}</span>
                    </div>
                  </div>
                  <StatusBadge status={req.status} size="sm" />
                </div>

                <div className="text-xs text-gray-600 space-y-1 bg-white p-3 rounded-xl border border-gray-100">
                  <p>Applied for: <strong className="text-gray-900">{req.landTitle}</strong></p>
                  <p>Proposed Crop: <strong className="text-[#245C36]">{req.proposedCrop}</strong></p>
                  <p>Requested Lease: {req.requestedDurationYears} Years • Experience: {req.farmingExperienceYears} Yrs</p>
                  <p className="text-[11px] text-gray-500 italic mt-1 line-clamp-2">"{req.message}"</p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedRequest(req)}
                    className="text-xs font-bold text-[#245C36] hover:underline cursor-pointer"
                  >
                    Review Profile & Proposal →
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleRejectProposal(req)}
                      className="px-2.5 py-1 rounded-lg border border-gray-200 hover:bg-gray-100 text-xs font-semibold text-gray-600 cursor-pointer"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAcceptProposal(req)}
                      className="px-3 py-1 rounded-lg bg-[#245C36] hover:bg-[#1D4A2B] text-xs font-bold text-white shadow-subtle cursor-pointer"
                    >
                      Accept Proposal
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. My Agricultural Properties & Verification Status (Requirement 6) */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E7EB] shadow-card space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h3 className="font-heading font-bold text-base text-[#1F2937]">
              My Farmland Holdings & Verification Status
            </h3>
            <p className="text-xs text-[#6B7280]">
              Every parcel displays statutory status: Verified, Pending Verification, Under Review, or Resubmission.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAddLandModalOpen(true)}
            className="text-xs font-bold text-[#245C36] hover:underline cursor-pointer flex items-center gap-1"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Add New Parcel</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {myListings.map(land => (
            <div
              key={land.id}
              className="rounded-2xl border border-gray-200 overflow-hidden shadow-subtle hover:shadow-card transition flex flex-col justify-between"
            >
              <div className="relative h-40 bg-gray-100">
                <img src={land.imageUrl} alt={land.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3">
                  <VerificationBadge status={land.verified ? 'Verified' : 'Pending Verification'} size="sm" />
                </div>
                <div className="absolute top-3 right-3">
                  <StatusBadge status={land.status} size="sm" />
                </div>
              </div>

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-heading font-bold text-sm text-gray-900 line-clamp-1">{land.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {land.location.taluk}, {land.location.district} • {land.areaAcre} Acres
                  </p>
                  <div className="mt-2 text-xs font-bold text-[#245C36]">
                    {formatINR(land.expectedRentPerYear)} / acre / year
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">
                    {land.verified ? 'Certified Title Deed' : 'Awaiting Officer Audit'}
                  </span>
                  <Link
                    to={`/farmland/${land.id}`}
                    className="text-xs font-bold text-[#245C36] hover:underline"
                  >
                    View Parcel →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Farmer Profile Review Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#245C36]" />
                <h4 className="font-heading font-bold text-base text-gray-900">
                  Review Farmer Profile: {selectedRequest.farmerName}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs bg-[#F7F8F4] p-4 rounded-2xl border border-gray-200">
              <div className="flex justify-between">
                <span className="text-gray-500">Applicant:</span>
                <strong className="text-gray-900">{selectedRequest.farmerName}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Origin / Location:</span>
                <strong className="text-gray-900">{selectedRequest.farmerLocation}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Cultivation Experience:</span>
                <strong className="text-gray-900">{selectedRequest.farmingExperienceYears} Years Active</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Proposed Crop:</span>
                <strong className="text-[#245C36] font-bold">{selectedRequest.proposedCrop}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Requested Tenure:</span>
                <strong className="text-gray-900">{selectedRequest.requestedDurationYears} Years</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Intended Start:</span>
                <strong className="text-gray-900">{selectedRequest.intendedStartDate}</strong>
              </div>
              <div className="pt-2 border-t border-gray-200 text-gray-600">
                <span className="font-bold text-gray-800 block mb-0.5">Farmer Proposal Message:</span>
                <p className="italic">"{selectedRequest.message}"</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleRejectProposal(selectedRequest)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                Decline Proposal
              </button>
              <button
                type="button"
                onClick={() => handleAcceptProposal(selectedRequest)}
                className="px-5 py-2 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer"
              >
                Accept & Generate Digital Agreement
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Land Modal */}
      {addLandModalOpen && <AddLandModal onClose={() => setAddLandModalOpen(false)} />}
    </div>
  );
};
