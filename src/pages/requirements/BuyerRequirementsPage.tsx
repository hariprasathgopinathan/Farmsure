import React, { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  PlusCircle,
  Building2,
  MapPin,
  Calendar,
  Layers,
  Sparkles,
  CheckCircle2,
  Clock,
  PauseCircle,
  PlayCircle,
  XCircle,
  Handshake,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatINR } from '../../utils/formatters';
import { PostRequirementModal } from './PostRequirementModal';
import { BuyerRequirement } from '../../types';

export const BuyerRequirementsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { buyerRequirements, updateRequirementStatus, currentRole, cropListings, createContract, currentUser } = useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Fulfilled' | 'Paused'>('All');
  const [postModalOpen, setPostModalOpen] = useState(searchParams.get('action') === 'new');

  // Proposal modal state for farmers
  const [selectedReq, setSelectedReq] = useState<BuyerRequirement | null>(null);
  const [offeredPrice, setOfferedPrice] = useState('');
  const [offeredQuantity, setOfferedQuantity] = useState('');
  const [proposalMessage, setProposalMessage] = useState('');

  const filteredReqs = buyerRequirements.filter(req => {
    const matchesSearch =
      req.cropName.toLowerCase().includes(search.toLowerCase()) ||
      req.buyerCompany.toLowerCase().includes(search.toLowerCase()) ||
      req.variety.toLowerCase().includes(search.toLowerCase()) ||
      req.deliveryLocation.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'All' || req.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Procurement Sourcing Board
            </span>
            <span className="text-xs text-secondary">• {filteredReqs.length} Active Tenders</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight">
            Buyer Sourcing Requirements
          </h1>
          <p className="text-xs sm:text-sm text-secondary mt-0.5">
            Verified corporate buyers seeking assured contract farming partnerships
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            icon={<PlusCircle className="w-4 h-4" />}
            onClick={() => setPostModalOpen(true)}
          >
            Post Sourcing Requirement
          </Button>
          <Link to="/matching">
            <Button variant="secondary" size="sm" icon={<Sparkles className="w-4 h-4 text-emerald-700" />}>
              Match With My Crops
            </Button>
          </Link>
        </div>
      </div>

      {/* Filter Row */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by produce, buyer company, or hub..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full text-xs pl-10 pr-3 py-2.5 rounded-xl border border-bordercolor bg-offwhite focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {(['All', 'Active', 'Fulfilled', 'Paused'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`text-xs px-3.5 py-1.5 rounded-xl border transition cursor-pointer shrink-0 ${
                  statusFilter === tab
                    ? 'bg-forest text-white border-forest font-semibold'
                    : 'bg-white text-secondary border-bordercolor hover:bg-offwhite'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Requirements Grid */}
      {filteredReqs.length === 0 ? (
        <EmptyState
          title="No sourcing requirements found"
          description="Try modifying search keywords or status filter."
          actionLabel="Reset Search"
          onAction={() => { setSearch(''); setStatusFilter('All'); }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReqs.map(req => (
            <Card key={req.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between">
                  <Badge variant="status" statusText={req.status} size="sm" />
                  <span className="text-xs font-mono text-secondary">
                    Posted: {req.postedDate}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-charcoal mt-3">{req.cropName}</h3>
                <p className="text-xs text-secondary font-medium">{req.variety}</p>

                <div className="mt-2.5 flex items-center gap-2 text-xs text-secondary">
                  <Building2 className="w-3.5 h-3.5 text-blue-600" />
                  <span className="font-semibold text-charcoal">{req.buyerCompany}</span>
                </div>

                <div className="mt-4 space-y-2 text-xs bg-offwhite p-3.5 rounded-2xl border border-bordercolor">
                  <div className="flex justify-between">
                    <span className="text-secondary">Required Volume:</span>
                    <span className="font-bold text-charcoal">{req.requiredQuantity} {req.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Target Price Bracket:</span>
                    <span className="font-bold text-primary">₹{req.targetPricePerUnit} – ₹{req.targetPriceMax}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Required Quality:</span>
                    <Badge variant="primary" size="sm">{req.qualityGrade}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Delivery Window:</span>
                    <span className="text-charcoal font-medium">{req.deliveryDateRange}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-bordercolor/80">
                    <span className="text-secondary">Destination Hub:</span>
                    <span className="text-secondary truncate max-w-[150px]">{req.deliveryLocation}</span>
                  </div>
                </div>

                {req.additionalTerms && (
                  <p className="text-[11px] text-secondary/80 mt-3 italic line-clamp-2">
                    "{req.additionalTerms}"
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t border-bordercolor">
                {currentRole === 'buyer' ? (
                  <div className="flex gap-2">
                    {req.status === 'Active' ? (
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<PauseCircle className="w-3.5 h-3.5 text-amber-600" />}
                        onClick={() => updateRequirementStatus(req.id, 'Paused')}
                        className="flex-1 text-xs"
                      >
                        Pause Demand
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={<PlayCircle className="w-3.5 h-3.5 text-primary" />}
                        onClick={() => updateRequirementStatus(req.id, 'Active')}
                        className="flex-1 text-xs"
                      >
                        Re-activate
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      icon={<XCircle className="w-3.5 h-3.5 text-rose-500" />}
                      onClick={() => updateRequirementStatus(req.id, 'Closed')}
                      className="text-xs"
                    >
                      Close
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      variant="forest"
                      size="sm"
                      icon={<Handshake className="w-3.5 h-3.5" />}
                      onClick={() => {
                        setSelectedReq(req);
                        setOfferedPrice(req.targetPricePerUnit.toString());
                        setOfferedQuantity(req.requiredQuantity.toString());
                        setProposalMessage(`Direct contract proposal from ${currentUser.name} for ${req.cropName}. Meets ${req.qualityGrade} standard.`);
                      }}
                      className="flex-1 text-xs"
                    >
                      Propose Terms
                    </Button>
                    <Link to="/matching" className="flex-1">
                      <Button variant="outline" size="sm" className="w-full text-xs">
                        Match Check
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Propose Contract Terms Modal (Farmer -> Buyer) */}
      <Modal
        isOpen={!!selectedReq}
        onClose={() => setSelectedReq(null)}
        title={selectedReq ? `Propose Contract: ${selectedReq.cropName}` : 'Propose Terms'}
        subtitle={selectedReq ? `Submit terms to ${selectedReq.buyerCompany}` : ''}
      >
        {selectedReq && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Find matching or best fitting crop from farmer's listings
              const matchingCrop =
                cropListings.find(c => c.cropName.toLowerCase() === selectedReq.cropName.toLowerCase()) ||
                cropListings[0];

              const newContractId = createContract(
                matchingCrop,
                selectedReq,
                Number(offeredPrice),
                Number(offeredQuantity)
              );
              setSelectedReq(null);
              navigate(`/contracts/${newContractId}`);
            }}
            className="space-y-4"
          >
            <div className="p-3.5 rounded-xl bg-stone-50 border border-bordercolor space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-secondary">Buyer Hub:</span>
                <span className="font-semibold text-charcoal">{selectedReq.buyerCompany} ({selectedReq.deliveryLocation})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Buyer Target Bracket:</span>
                <span className="font-bold text-forest">₹{selectedReq.targetPricePerUnit} – ₹{selectedReq.targetPriceMax} / {selectedReq.unit.slice(0, -1)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Required Grade:</span>
                <span className="font-medium text-charcoal">{selectedReq.qualityGrade}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input
                label={`Your Offered Price (₹ / ${selectedReq.unit.slice(0, -1)})`}
                type="number"
                value={offeredPrice}
                onChange={e => setOfferedPrice(e.target.value)}
                required
                min="1"
              />
              <Input
                label={`Offered Volume (${selectedReq.unit})`}
                type="number"
                value={offeredQuantity}
                onChange={e => setOfferedQuantity(e.target.value)}
                required
                min="1"
              />
            </div>

            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs flex justify-between items-center">
              <span className="text-secondary font-medium">Estimated Contract Value:</span>
              <span className="text-sm font-bold text-forest">
                {formatINR((Number(offeredPrice) || 0) * (Number(offeredQuantity) || 0))}
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1">
                Proposal Note & Delivery Terms
              </label>
              <textarea
                value={proposalMessage}
                onChange={e => setProposalMessage(e.target.value)}
                rows={3}
                className="w-full text-xs p-3 rounded-xl border border-bordercolor bg-offwhite focus:outline-none focus:border-forest-600 focus:ring-1 focus:ring-forest-600/20"
                placeholder="Mention harvest window, farm-gate packing, transport readiness..."
                required
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-bordercolor">
              <Button variant="outline" size="sm" type="button" onClick={() => setSelectedReq(null)}>
                Cancel
              </Button>
              <Button variant="forest" size="sm" type="submit" icon={<Handshake className="w-4 h-4" />}>
                Submit Contract Proposal
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Post Sourcing Modal */}
      <PostRequirementModal
        isOpen={postModalOpen}
        onClose={() => setPostModalOpen(false)}
      />
    </div>
  );
};
