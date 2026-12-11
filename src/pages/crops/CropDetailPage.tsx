import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Star,
  Sprout,
  ArrowLeft,
  Handshake,
  Truck,
  Sparkles,
  Info,
  Clock,
  Layers,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { formatINR, formatDate } from '../../utils/formatters';

export const CropDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cropListings, createContract, currentRole } = useApp();

  const crop = cropListings.find(c => c.id === id);

  // Proposal modal state
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [offerPrice, setOfferPrice] = useState(crop?.expectedPricePerUnit.toString() || '2400');
  const [orderQuantity, setOrderQuantity] = useState(crop ? Math.min(crop.quantity, 200).toString() : '100');
  const [notes, setNotes] = useState('Standard dockside inspection and advance escrow agreement.');

  if (!crop) {
    return (
      <div className="text-center py-16 space-y-4">
        <h2 className="text-xl font-bold text-charcoal">Produce Listing Not Found</h2>
        <p className="text-xs text-secondary">The requested agricultural crop batch might have been fulfilled or removed.</p>
        <Link to="/marketplace">
          <Button variant="primary" size="sm">Back to Marketplace</Button>
        </Link>
      </div>
    );
  }

  const handleCreateContract = (e: React.FormEvent) => {
    e.preventDefault();
    const contractId = createContract(
      crop,
      undefined,
      Number(offerPrice),
      Number(orderQuantity)
    );
    setProposalModalOpen(false);
    navigate(`/contracts/${contractId}`);
  };

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/marketplace')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-primary transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Marketplace</span>
        </button>

        <Link to="/matching">
          <Button variant="outline" size="sm" icon={<Sparkles className="w-3.5 h-3.5 text-emerald-600" />}>
            Run Match Check
          </Button>
        </Link>
      </div>

      {/* Main Crop Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Image Gallery and Quality Specs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative rounded-3xl overflow-hidden bg-stone-100 border border-bordercolor shadow-card h-80 sm:h-96">
            <img
              src={crop.imageUrl}
              alt={crop.cropName}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge variant="primary" size="md">
                {crop.qualityGrade}
              </Badge>
              {crop.organicCertified && (
                <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  Organic Certified
                </span>
              )}
            </div>
            <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-bordercolor shadow-card">
              <p className="text-[10px] text-secondary font-medium uppercase">Expected Rate</p>
              <p className="text-xl font-extrabold text-primary">
                {formatINR(crop.expectedPricePerUnit)} <span className="text-xs font-normal text-secondary">/{crop.unit.slice(0, -1)}</span>
              </p>
            </div>
          </div>

          {/* Description & Agronomic Details */}
          <Card className="space-y-4">
            <h3 className="text-base font-bold text-charcoal">Agronomic Overview & Specifications</h3>
            <p className="text-sm text-secondary leading-relaxed">
              {crop.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
              <div className="bg-offwhite p-3 rounded-xl border border-bordercolor">
                <span className="text-secondary block text-[11px]">Quality Benchmark</span>
                <span className="font-bold text-charcoal mt-0.5 block">{crop.qualityGrade}</span>
              </div>
              <div className="bg-offwhite p-3 rounded-xl border border-bordercolor">
                <span className="text-secondary block text-[11px]">Min Order Lot</span>
                <span className="font-bold text-charcoal mt-0.5 block">{crop.minContractQuantity} {crop.unit}</span>
              </div>
              <div className="bg-offwhite p-3 rounded-xl border border-bordercolor">
                <span className="text-secondary block text-[11px]">Cultivation Mode</span>
                <span className="font-bold text-charcoal mt-0.5 block">{crop.organicCertified ? 'Natural Organic' : 'Drip Fertigated'}</span>
              </div>
              <div className="bg-offwhite p-3 rounded-xl border border-bordercolor">
                <span className="text-secondary block text-[11px]">Harvest Window</span>
                <span className="font-bold text-charcoal mt-0.5 block">{formatDate(crop.harvestDate)}</span>
              </div>
            </div>
          </Card>

          {/* Assured Contract Farming Protections */}
          <div className="bg-sage/60 rounded-3xl p-6 border border-bordercolor space-y-3">
            <h4 className="text-sm font-bold text-forest flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span>Assured Contract Governance Rules</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Price locked prior to dispatch; no mandi post-harvest cuts</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Verifiable 6-stage delivery milestones & QC sign-off</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Escrow advance release prior to farm gate loading</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Objective mediation desk for transit force majeure</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing, Farmer Profile & Primary Action */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="space-y-5">
            <div>
              <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                {crop.category}
              </span>
              <h1 className="text-2xl font-extrabold text-charcoal mt-1 tracking-tight">
                {crop.cropName}
              </h1>
              <p className="text-sm font-medium text-secondary">{crop.variety}</p>
            </div>

            <div className="p-4 rounded-2xl bg-offwhite border border-bordercolor space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-secondary">Total Available Volume:</span>
                <span className="font-bold text-charcoal text-sm">{crop.quantity} {crop.unit}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary">Expected Price:</span>
                <span className="font-bold text-primary text-base">
                  {formatINR(crop.expectedPricePerUnit)} / {crop.unit.slice(0, -1)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-bordercolor">
                <span className="text-secondary">Total Batch Valuation:</span>
                <span className="font-bold text-charcoal text-sm">
                  {formatINR(crop.expectedPricePerUnit * crop.quantity)}
                </span>
              </div>
            </div>

            {/* Farmer Profile Card */}
            <div className="p-4 rounded-2xl bg-white border border-bordercolor shadow-xs flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-forest flex items-center justify-center text-white shrink-0">
                <Sprout className="w-6 h-6 text-fresh" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-charcoal truncate">{crop.farmerName}</h4>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{crop.farmerRating}</span>
                  </div>
                </div>
                <p className="text-xs text-secondary flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3" />
                  {crop.farmerLocation.district}, {crop.farmerLocation.state}
                </p>
                <div className="flex items-center gap-2 mt-2 text-[11px] text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Cultivator • 14 Contracts Executed</span>
                </div>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="space-y-2 pt-2">
              <Button
                variant="primary"
                size="lg"
                icon={<Handshake className="w-5 h-5" />}
                onClick={() => setProposalModalOpen(true)}
                className="w-full text-base font-bold shadow-card"
              >
                Propose Assured Contract
              </Button>
              <p className="text-[11px] text-center text-secondary">
                Initiates interactive contract terms and version-controlled price negotiation
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Propose Contract Modal */}
      <Modal
        isOpen={proposalModalOpen}
        onClose={() => setProposalModalOpen(false)}
        title="Propose Contract Agreement"
        subtitle={`Initiate contract purchase order for ${crop.cropName}`}
        maxWidth="lg"
      >
        <form onSubmit={handleCreateContract} className="space-y-4">
          <div className="p-3 bg-offwhite rounded-xl border border-bordercolor text-xs space-y-1">
            <p className="text-secondary">
              <strong className="text-charcoal">Cultivator:</strong> {crop.farmerName} ({crop.farmerLocation.district}, {crop.farmerLocation.state})
            </p>
            <p className="text-secondary">
              <strong className="text-charcoal">Quality Standard:</strong> {crop.qualityGrade}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label={`Offer Unit Price (₹ / ${crop.unit.slice(0, -1)})`}
              type="number"
              value={offerPrice}
              onChange={e => setOfferPrice(e.target.value)}
              helperText={`Farmer base ask: ₹${crop.expectedPricePerUnit}`}
              required
            />
            <Input
              label={`Contract Quantity (${crop.unit})`}
              type="number"
              value={orderQuantity}
              onChange={e => setOrderQuantity(e.target.value)}
              helperText={`Max available: ${crop.quantity} ${crop.unit}`}
              required
            />
          </div>

          <div className="p-3 rounded-xl bg-primary-50/60 border border-primary-200 text-xs flex justify-between items-center">
            <span className="text-primary-800 font-medium">Estimated Initial Agreement Value:</span>
            <span className="font-extrabold text-primary text-base">
              {formatINR((Number(offerPrice) || 0) * (Number(orderQuantity) || 0))}
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5">
              Initial Proposal Message & Commercial Terms
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="State delivery warehouse, packaging preference, advance escrow percentage..."
              className="w-full rounded-xl border border-bordercolor p-3 text-xs focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-bordercolor">
            <Button variant="outline" size="sm" type="button" onClick={() => setProposalModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" icon={<Handshake className="w-4 h-4" />}>
              Create Contract & Enter Negotiation
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
