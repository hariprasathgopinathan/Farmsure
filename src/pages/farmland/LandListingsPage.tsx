import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Landmark,
  PlusCircle,
  MapPin,
  Calendar,
  CheckCircle2,
  Trash2,
  Edit,
  ArrowRight,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatINR } from '../../utils/formatters';
import { AddLandModal } from './AddLandModal';

export const LandListingsPage: React.FC = () => {
  const { landListings, currentUser } = useApp();
  const navigate = useNavigate();
  const [addModalOpen, setAddModalOpen] = useState(false);

  const myListings = landListings.filter(
    l => l.ownerId === currentUser.id || l.ownerName.toLowerCase().includes('bala') || l.ownerName.toLowerCase().includes('krishnan')
  );

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-2.5 py-0.5 rounded-full border border-[#CFDFD1]">
              Farmland Portfolio
            </span>
            <span className="text-xs text-gray-500">• {myListings.length} Registered Parcels</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
            My Land Listings
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
            Manage your registered agricultural holdings, review verification certificates, and monitor farmer lease applications.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle transition self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Agricultural Land</span>
        </button>
      </div>

      {myListings.length === 0 ? (
        <EmptyState
          title="No farmland parcels registered yet"
          description="List your unused or underutilized agricultural land to connect with verified cultivators."
          actionLabel="Add Farmland Now"
          onAction={() => setAddModalOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myListings.map(land => (
            <div
              key={land.id}
              className="bg-white rounded-3xl border border-[#E5E7EB] shadow-card hover:shadow-elevation hover:border-[#245C36]/30 transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative h-48 bg-gray-100 overflow-hidden">
                <img
                  src={land.imageUrl}
                  alt={land.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <VerificationBadge status={land.verified ? 'Verified' : 'Pending Verification'} size="sm" />
                </div>
                <div className="absolute top-3 right-3">
                  <StatusBadge status={land.status} size="sm" />
                </div>
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                  {land.areaAcre} Acres
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#245C36]" />
                    <span>{land.location.taluk}, {land.location.district}</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#1F2937] line-clamp-1">{land.title}</h3>

                  <div className="mt-3.5 space-y-1.5 text-xs bg-[#F7F8F4] p-3 rounded-2xl border border-gray-200">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Rent Quoted:</span>
                      <strong className="text-[#245C36]">{formatINR(land.expectedRentPerYear)} / Acre / Yr</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Arrangement:</span>
                      <strong className="text-gray-900">{land.proposedArrangement}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Max Lease Tenure:</span>
                      <span className="text-gray-700 font-medium">{land.availableDurationYears} Years</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">
                    {land.verified ? 'Verified Title Deed' : 'Under Officer Review'}
                  </span>
                  <Link
                    to={`/farmland/${land.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#245C36] hover:underline"
                  >
                    <span>View Listing Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {addModalOpen && <AddLandModal onClose={() => setAddModalOpen(false)} />}
    </div>
  );
};
