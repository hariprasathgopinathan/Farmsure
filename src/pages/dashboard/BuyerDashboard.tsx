import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  FileText,
  Search,
  Handshake,
  Truck,
  PlusCircle,
  ArrowRight,
  TrendingUp,
  MapPin,
  Calendar,
  Sparkles,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/ui/StatCard';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { formatINR, formatDate } from '../../utils/formatters';
import { PostRequirementModal } from '../requirements/PostRequirementModal';

export const BuyerDashboard: React.FC = () => {
  const { currentUser, contracts, buyerRequirements, cropListings } = useApp();
  const navigate = useNavigate();
  const [postModalOpen, setPostModalOpen] = useState(false);

  const activeContracts = contracts.filter(c => c.status === 'Active' || c.status === 'Delivery in Progress');
  const openReqs = buyerRequirements.filter(r => r.status === 'Active');
  const pendingNegotiations = contracts.filter(c => c.status === 'Negotiation');
  const deliveriesExpected = contracts.filter(c => c.status === 'Delivery in Progress');

  // Procurement volume chart
  const procurementData = [
    { month: 'Jun', procuredTons: 45, targetTons: 50 },
    { month: 'Jul', procuredTons: 70, targetTons: 75 },
    { month: 'Aug', procuredTons: 95, targetTons: 90 },
    { month: 'Sep', procuredTons: 110, targetTons: 120 },
    { month: 'Oct', procuredTons: 145, targetTons: 140 },
    { month: 'Nov (Plan)', procuredTons: 180, targetTons: 180 },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome & Procurement Header */}
      <div className="bg-white rounded-xl p-6 sm:p-7 border border-bordercolor shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-forest" />
            <span className="text-xs font-semibold text-forest uppercase tracking-wider">
              Procurement Desk
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight">
            {currentUser.organization || 'AgriFresh Retail Logistics Ltd.'}
          </h1>
          <p className="text-xs sm:text-sm text-secondary mt-1">
            Lead: {currentUser.name} • Hub: {currentUser.location.district}, {currentUser.location.state}
          </p>
        </div>

        {/* Quick action buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            icon={<PlusCircle className="w-4 h-4" />}
            onClick={() => setPostModalOpen(true)}
          >
            Post Requirement
          </Button>
          <Link to="/matching">
            <Button variant="secondary" size="sm" icon={<Sparkles className="w-4 h-4 text-emerald-700" />}>
              Discover Farmers
            </Button>
          </Link>
          <Link to="/marketplace">
            <Button variant="outline" size="sm" icon={<Search className="w-4 h-4" />}>
              Browse Produce
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Contracts"
          value={activeContracts.length}
          subValue="Assured sourcing orders"
          icon={<FileText className="w-5 h-5 text-primary" />}
          trend={{ value: '1 in transit', isPositive: true }}
          onClick={() => navigate('/contracts')}
        />
        <StatCard
          label="Open Requirements"
          value={openReqs.length}
          subValue="Active tender postings"
          icon={<Layers className="w-5 h-5 text-blue-600" />}
          onClick={() => navigate('/requirements')}
        />
        <StatCard
          label="Pending Offers"
          value={pendingNegotiations.length}
          subValue="Terms under negotiation"
          icon={<Handshake className="w-5 h-5 text-amber-600" />}
          trend={{ value: '1 counteroffer received', isPositive: true }}
          onClick={() => navigate('/contracts?tab=Negotiation')}
        />
        <StatCard
          label="Deliveries Expected"
          value={deliveriesExpected.length}
          subValue="Scheduled transit arrivals"
          icon={<Truck className="w-5 h-5 text-emerald-600" />}
          trend={{ value: 'Tomato batch Oct 28', isPositive: true }}
          onClick={() => navigate('/contracts?tab=Delivery in Progress')}
        />
      </div>

      {/* Action Required: Counteroffers or Deliveries Needing Attention */}
      {(pendingNegotiations.length > 0 || deliveriesExpected.length > 0) && (
        <div className="bg-amber-50/80 rounded-xl p-5 border border-amber-200/90 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600 animate-pulse" />
              <h3 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                Action Required: {pendingNegotiations.length} Pending Negotiation{pendingNegotiations.length === 1 ? '' : 's'} &amp; {deliveriesExpected.length} Active Transit Arrival{deliveriesExpected.length === 1 ? '' : 's'}
              </h3>
            </div>
            <Link to="/contracts" className="text-xs text-amber-800 font-semibold hover:underline">
              View All Contracts →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pendingNegotiations.slice(0, 2).map(c => {
              const latest = c.proposals[c.proposals.length - 1];
              return (
                <div key={c.id} className="bg-white p-4 rounded-lg border border-amber-200 shadow-xs flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-charcoal">{c.contractRef}</span>
                      <span className="text-xs font-semibold text-charcoal truncate">• {c.cropName}</span>
                    </div>
                    <p className="text-xs text-secondary mt-0.5 truncate">
                      Cultivator: <strong className="text-charcoal">{c.farmerName}</strong>
                    </p>
                    <p className="text-xs text-forest font-bold mt-1">
                      Terms: {formatINR(latest?.unitPrice || c.agreedUnitPrice)} / {c.unit.slice(0, -1)} ({c.quantity} {c.unit})
                    </p>
                  </div>

                  <Link to={`/contracts/${c.id}`}>
                    <Button variant="forest" size="sm" className="text-xs shrink-0 font-semibold">
                      Review Proposal
                    </Button>
                  </Link>
                </div>
              );
            })}

            {deliveriesExpected.slice(0, 2).map(c => (
              <div key={c.id} className="bg-white p-4 rounded-lg border border-emerald-200 shadow-xs flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-charcoal">{c.contractRef}</span>
                    <Badge variant="status" statusText="Delivery in Progress" size="sm" />
                  </div>
                  <p className="text-xs text-secondary mt-0.5 truncate">
                    Batch: <strong className="text-charcoal">{c.cropName}</strong> ({c.quantity} {c.unit})
                  </p>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">
                    ETA: {formatDate(c.deliveryScheduleDate)}
                  </p>
                </div>

                <Link to={`/contracts/${c.id}`}>
                  <Button variant="secondary" size="sm" className="text-xs shrink-0 font-semibold">
                    Inspect &amp; Verify
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-charcoal">Monthly Sourcing Volume (Metric Tons)</h3>
              <p className="text-xs text-secondary mt-0.5">
                Contract vs Target fulfillment over past quarters
              </p>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              98.2% Target Met
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={procurementData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProcure" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#24734B" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#24734B" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F4F0" vertical={false} />
                <XAxis dataKey="month" stroke="#68736A" fontSize={12} tickLine={false} />
                <YAxis stroke="#68736A" fontSize={11} tickLine={false} tickFormatter={val => `${val} T`} />
                <Tooltip
                  formatter={(val: number) => [`${val} Metric Tons`, 'Volume']}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    border: '1px solid #E3E8E1',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="procuredTons"
                  stroke="#24734B"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorProcure)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-bordercolor text-xs text-secondary">
            <span>Direct Farm Gate Assured Procurement</span>
            <span className="text-primary font-semibold">Zero Mandi Commission Surcharges</span>
          </div>
        </Card>

        {/* Expected Deliveries */}
        <Card className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-charcoal">Expected Deliveries</h3>
              <Link to="/contracts?tab=Delivery in Progress" className="text-xs text-primary font-semibold hover:underline">
                View Tracker
              </Link>
            </div>

            <div className="space-y-3">
              {deliveriesExpected.length === 0 ? (
                <p className="text-xs text-secondary py-4 text-center">No active transit batches at this moment.</p>
              ) : (
                deliveriesExpected.map(c => (
                  <div
                    key={c.id}
                    className="p-3.5 rounded-2xl bg-offwhite border border-bordercolor space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-charcoal">{c.cropName}</span>
                      <Badge variant="status" statusText="Delivery in Progress" size="sm" />
                    </div>
                    <div className="flex items-center justify-between text-xs text-secondary">
                      <span>Cultivator: {c.farmerName}</span>
                      <span className="font-semibold text-charcoal">{c.quantity} {c.unit}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-secondary pt-1 border-t border-bordercolor/80">
                      <span>Scheduled: {formatDate(c.deliveryScheduleDate)}</span>
                      <Link to={`/contracts/${c.id}`} className="text-primary font-semibold hover:underline">
                        Review Details →
                      </Link>
                    </div>
                  </div>
                ))
              )}

              {/* Quality inspection alert */}
              <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Dockside QC Verification</span>
                </div>
                <p className="text-blue-800 text-[11px] leading-relaxed">
                  Upon batch arrival, weighbridge calibration and moisture sampling can be logged directly from the contract screen.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-bordercolor">
            <Link to="/contracts">
              <Button variant="outline" size="sm" className="w-full">
                All Contracts ({contracts.length})
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Active Procurement Portfolio Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-charcoal">Active Procurement Portfolio</h3>
            <p className="text-xs text-secondary">
              Live contracts and delivery milestones under fulfillment
            </p>
          </div>
          <Link to="/contracts" className="text-xs text-primary font-semibold hover:underline">
            Manage All Contracts ({contracts.length}) →
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-bordercolor overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-bordercolor text-secondary font-semibold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Contract Ref</th>
                  <th className="py-3 px-4">Crop Variety</th>
                  <th className="py-3 px-4">Cultivator</th>
                  <th className="py-3 px-4">Target Volume</th>
                  <th className="py-3 px-4">Agreed Rate</th>
                  <th className="py-3 px-4">Scheduled Arrival</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bordercolor">
                {contracts.slice(0, 5).map(contract => (
                  <tr key={contract.id} className="hover:bg-stone-50/60 transition">
                    <td className="py-3.5 px-4 font-mono font-bold text-charcoal">
                      {contract.contractRef}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-charcoal">
                      {contract.cropName}
                    </td>
                    <td className="py-3.5 px-4 text-secondary">
                      {contract.farmerName}
                    </td>
                    <td className="py-3.5 px-4 text-charcoal font-medium">
                      {contract.quantity} {contract.unit}
                    </td>
                    <td className="py-3.5 px-4 text-forest font-bold">
                      {formatINR(contract.agreedUnitPrice)} / {contract.unit.slice(0, -1)}
                    </td>
                    <td className="py-3.5 px-4 text-secondary">
                      {formatDate(contract.deliveryScheduleDate)}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge variant="status" statusText={contract.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link to={`/contracts/${contract.id}`}>
                        <Button variant="ghost" size="sm" className="text-xs text-primary hover:text-forest">
                          View Details →
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recommended Cultivator Listings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-charcoal">Recommended Farmer Listings</h3>
            <p className="text-xs text-secondary">
              Verified crop batches matching your active procurement criteria
            </p>
          </div>
          <Link to="/matching" className="text-xs text-primary font-semibold hover:underline">
            Launch AI Matcher
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cropListings.slice(0, 3).map(crop => (
            <Card key={crop.id} hoverable className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between">
                  <Badge variant="primary" size="sm">
                    {crop.qualityGrade}
                  </Badge>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Verified Farm
                  </span>
                </div>

                <h4 className="text-base font-bold text-charcoal mt-2.5">{crop.cropName}</h4>
                <p className="text-xs text-secondary font-medium">
                  {crop.farmerName} • {crop.farmerLocation.district}, {crop.farmerLocation.state}
                </p>

                <div className="mt-3 space-y-1.5 text-xs bg-offwhite p-3 rounded-xl border border-bordercolor">
                  <div className="flex justify-between">
                    <span className="text-secondary">Available Batch:</span>
                    <span className="font-semibold text-charcoal">{crop.quantity} {crop.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Expected Price:</span>
                    <span className="font-bold text-primary">{formatINR(crop.expectedPricePerUnit)} / {crop.unit.slice(0, -1)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Harvest Date:</span>
                    <span className="text-charcoal font-medium">{formatDate(crop.harvestDate)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-bordercolor flex gap-2">
                <Link to={`/marketplace/${crop.id}`} className="flex-1">
                  <Button variant="primary" size="sm" className="w-full">
                    Propose Contract
                  </Button>
                </Link>
                <Link to="/matching" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    Check Match
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Post Requirement Modal */}
      <PostRequirementModal
        isOpen={postModalOpen}
        onClose={() => setPostModalOpen(false)}
      />
    </div>
  );
};
