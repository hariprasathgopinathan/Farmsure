import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  MapPin,
  ArrowRight,
  Filter,
  Handshake,
  TrendingUp,
  Info,
  Calendar,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { calculateMatchScore } from '../../utils/matchingEngine';
import { formatINR, formatDate } from '../../utils/formatters';

export const MatchingPage: React.FC = () => {
  const { cropListings, buyerRequirements, createContract, currentRole } = useApp();
  const navigate = useNavigate();

  const [minScore, setMinScore] = useState<number>(60);
  const [selectedCropCategory, setSelectedCropCategory] = useState<string>('All');

  // Compute all pairwise combinations and sort by highest score
  const matches = useMemo(() => {
    const list: ReturnType<typeof calculateMatchScore>[] = [];

    cropListings.forEach(crop => {
      buyerRequirements.forEach(req => {
        const result = calculateMatchScore(crop, req);
        if (result.isCompatible && result.overallScore >= minScore) {
          if (selectedCropCategory === 'All' || crop.category === selectedCropCategory) {
            list.push(result);
          }
        }
      });
    });

    return list.sort((a, b) => b.overallScore - a.overallScore);
  }, [cropListings, buyerRequirements, minScore, selectedCropCategory]);

  const handleInitiateAgreement = (crop: any, req: any) => {
    const contractId = createContract(crop, req, crop.expectedPricePerUnit, req.requiredQuantity);
    navigate(`/contracts/${contractId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-bordercolor shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Transparent Rule-Based Matchmaking Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight">
            Farmer–Buyer Compatibility Matches
          </h1>
          <p className="text-xs sm:text-sm text-secondary mt-1 max-w-2xl">
            Simulated algorithmic alignment based on crop variety, harvest windows, volume satisfaction, proximity, and price expectations.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-secondary bg-offwhite p-3 rounded-2xl border border-bordercolor">
          <Info className="w-4 h-4 text-primary shrink-0" />
          <span>Scores reflect mathematical compatibility criteria, not guaranteed futures.</span>
        </div>
      </div>

      {/* Filter Bar */}
      <Card className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-xs font-semibold text-charcoal shrink-0">Filter by Category:</span>
          <select
            value={selectedCropCategory}
            onChange={e => setSelectedCropCategory(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl border border-bordercolor bg-offwhite text-charcoal focus:outline-none focus:border-primary"
          >
            <option value="All">All Produce Categories</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Grains & Cereals">Grains & Cereals</option>
            <option value="Commercial / Cash">Commercial / Cash</option>
            <option value="Fruits">Fruits</option>
            <option value="Spices">Spices</option>
          </select>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <span className="text-xs font-semibold text-charcoal shrink-0">Min Match Score:</span>
          <div className="flex gap-1.5">
            {[60, 75, 85].map(score => (
              <button
                key={score}
                onClick={() => setMinScore(score)}
                className={`text-xs px-3 py-1.5 rounded-xl border transition cursor-pointer ${
                  minScore === score
                    ? 'bg-forest text-white border-forest font-bold'
                    : 'bg-white text-secondary border-bordercolor hover:bg-offwhite'
                }`}
              >
                {score}%+
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Match Cards List */}
      <div className="space-y-6">
        {matches.length === 0 ? (
          <div className="p-12 bg-white rounded-3xl border border-dashed border-bordercolor text-center space-y-3">
            <Sparkles className="w-8 h-8 text-secondary/60 mx-auto" />
            <h3 className="text-base font-bold text-charcoal">No matches above {minScore}% threshold</h3>
            <p className="text-xs text-secondary max-w-sm mx-auto">
              Lower your threshold or explore the general produce marketplace to find other opportunities.
            </p>
            <Button variant="outline" size="sm" onClick={() => setMinScore(60)}>
              Reset to 60%
            </Button>
          </div>
        ) : (
          matches.map((item, idx) => {
            const { cropListing: crop, buyerRequirement: req, overallScore, reasons } = item;
            
            // Score badge color
            const scoreColor =
              overallScore >= 90
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : overallScore >= 80
                ? 'bg-primary-50 text-primary-800 border-primary-300'
                : 'bg-amber-50 text-amber-800 border-amber-300';

            return (
              <Card key={`${crop.id}-${req.id}`} className="p-6 space-y-5 border-bordercolor hover:border-primary-300 transition">
                {/* Header with Match Percentage */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-bordercolor">
                  <div className="flex items-center gap-3">
                    <div className={`px-4 py-2 rounded-2xl border text-center font-black text-xl sm:text-2xl ${scoreColor}`}>
                      {overallScore}%
                      <span className="block text-[10px] font-semibold uppercase tracking-wider">Match</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-charcoal">
                        {crop.cropName} Contract Opportunity
                      </h3>
                      <p className="text-xs text-secondary">
                        Cultivator: <strong className="text-charcoal">{crop.farmerName}</strong> • Buyer: <strong className="text-charcoal">{req.buyerCompany}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      icon={<Handshake className="w-4 h-4" />}
                      onClick={() => handleInitiateAgreement(crop, req)}
                      className="text-xs font-bold shadow-xs"
                    >
                      Initiate Contract Agreement
                    </Button>
                  </div>
                </div>

                {/* Counterparties Comparison Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Cultivator Offer */}
                  <div className="p-4 rounded-2xl bg-offwhite border border-bordercolor space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-forest uppercase tracking-wider">
                        Farmer Offer ({crop.farmerName})
                      </span>
                      <Badge variant="primary" size="sm">{crop.qualityGrade}</Badge>
                    </div>
                    <div className="space-y-1 text-xs">
                      <p className="text-secondary">
                        <strong className="text-charcoal">Available Batch:</strong> {crop.quantity} {crop.unit}
                      </p>
                      <p className="text-secondary">
                        <strong className="text-charcoal">Expected Price:</strong> <span className="text-primary font-bold">{formatINR(crop.expectedPricePerUnit)} / {crop.unit.slice(0, -1)}</span>
                      </p>
                      <p className="text-secondary">
                        <strong className="text-charcoal">Harvest Window:</strong> {formatDate(crop.harvestDate)}
                      </p>
                      <p className="text-secondary flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-secondary" />
                        {crop.farmerLocation.district}, {crop.farmerLocation.state}
                      </p>
                    </div>
                  </div>

                  {/* Buyer Requirement */}
                  <div className="p-4 rounded-2xl bg-offwhite border border-bordercolor space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">
                        Buyer Demand ({req.buyerCompany})
                      </span>
                      <Badge variant="status" statusText="Active Tender" size="sm" />
                    </div>
                    <div className="space-y-1 text-xs">
                      <p className="text-secondary">
                        <strong className="text-charcoal">Target Quantity:</strong> {req.requiredQuantity} {req.unit}
                      </p>
                      <p className="text-secondary">
                        <strong className="text-charcoal">Target Price Range:</strong> <span className="text-blue-700 font-bold">₹{req.targetPricePerUnit} – ₹{req.targetPriceMax}</span>
                      </p>
                      <p className="text-secondary">
                        <strong className="text-charcoal">Required Delivery:</strong> {req.deliveryDateRange}
                      </p>
                      <p className="text-secondary flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-secondary" />
                        {req.deliveryLocation}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compatibility Factors / Reasons Pill Array */}
                <div className="pt-2">
                  <p className="text-xs font-bold text-charcoal uppercase tracking-wider mb-2">
                    Why this match is suggested:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {reasons.map((reason, rIdx) => (
                      <span
                        key={rIdx}
                        className="inline-flex items-center gap-1.5 text-xs bg-emerald-50/80 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{reason}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};
