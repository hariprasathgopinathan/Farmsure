import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck2,
  CheckCircle2,
  XCircle,
  MapPin,
  Calendar,
  User,
  ArrowRight,
  Sprout,
  Landmark,
  Clock,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatDate } from '../../utils/formatters';

export const LandRequestsPage: React.FC = () => {
  const { landRequests, updateLandRequestStatus, currentRole, addToast } = useApp();

  const handleStatusUpdate = (id: string, status: 'Approved' | 'Declined', farmerName: string) => {
    updateLandRequestStatus(id, status);
    if (status === 'Approved') {
      addToast('Application Approved', `Proposal from ${farmerName} accepted. Digital agreement generated.`);
    } else {
      addToast('Application Declined', `Proposal from ${farmerName} marked as declined.`, 'warning');
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-2.5 py-0.5 rounded-full border border-[#CFDFD1]">
              Lease Application Tracker
            </span>
            <span className="text-xs text-gray-500 font-medium">• {landRequests.length} Proposals</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
            {currentRole === 'farmer' ? 'My Farmland Applications' : 'Farmer Lease Proposals'}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
            {currentRole === 'farmer'
              ? 'Track review status, landowner decisions, and unlock digital agreements for your applications.'
              : 'Evaluate cultivator applications, review farming experience, and approve lease agreements.'}
          </p>
        </div>

        <Link
          to="/farmland"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle transition self-start sm:self-auto"
        >
          <MapPin className="w-4 h-4" />
          <span>Browse Farmland Directory</span>
        </Link>
      </div>

      {landRequests.length === 0 ? (
        <EmptyState
          title={currentRole === 'farmer' ? 'No applications submitted yet' : 'No farmer proposals received yet'}
          description="Explore available agricultural parcels in the directory and submit cultivation proposals directly to verified landowners."
          actionLabel="Browse Available Farmland"
          onAction={() => {}}
        />
      ) : (
        <div className="space-y-4">
          {landRequests.map(req => (
            <div
              key={req.id}
              className="bg-white rounded-3xl p-6 border border-[#E5E7EB] shadow-card space-y-4 hover:border-[#245C36]/30 transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-bold text-base text-[#1F2937]">{req.landTitle}</h3>
                    <StatusBadge status={req.status} size="sm" />
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Landowner: <strong className="text-gray-900">{req.landOwnerName}</strong> • Submitted on {formatDate(req.submittedAt)}
                  </p>
                </div>

                <Link
                  to={`/farmland/${req.landId}`}
                  className="text-xs font-bold text-[#245C36] hover:underline flex items-center gap-1"
                >
                  <span>View Farmland Parcel Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-gray-200 space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-[#245C36] mb-2">
                    <Sprout className="w-4 h-4" />
                    <span>Applicant Cultivator Profile</span>
                  </div>
                  <p className="text-gray-600"><strong className="text-gray-900">Farmer:</strong> {req.farmerName}</p>
                  <p className="text-gray-600"><strong className="text-gray-900">Origin / District:</strong> {req.farmerLocation}</p>
                  <p className="text-gray-600"><strong className="text-gray-900">Experience:</strong> {req.farmingExperienceYears} Years Active Cultivation</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-gray-200 space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-amber-800 mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>Proposed Cultivation Terms</span>
                  </div>
                  <p className="text-gray-600"><strong className="text-gray-900">Target Crop:</strong> {req.proposedCrop}</p>
                  <p className="text-gray-600"><strong className="text-gray-900">Duration:</strong> {req.requestedDurationYears} Years Lease</p>
                  <p className="text-gray-600"><strong className="text-gray-900">Intended Sowing:</strong> {formatDate(req.intendedStartDate)}</p>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 text-xs text-gray-600">
                <span className="font-bold text-gray-800 block mb-0.5">Proposal Note:</span>
                <p className="italic">"{req.message}"</p>
              </div>

              {/* Action buttons for landowner */}
              {currentRole === 'landowner' && req.status === 'Pending' && (
                <div className="pt-2 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate(req.id, 'Declined', req.farmerName)}
                    className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    Decline
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusUpdate(req.id, 'Approved', req.farmerName)}
                    className="px-5 py-2 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer"
                  >
                    Accept & Initialize Digital Agreement
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
