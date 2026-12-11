import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  FileText,
  Handshake,
  Truck,
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Eye,
  Calendar,
  Building2,
  Sprout,
  ShieldCheck,
  Download,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatINR } from '../../utils/formatters';

export const ContractsListPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'All';
  const { contracts, currentRole } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  // Clearly distinguishable statuses per Requirement 8:
  // Draft, Awaiting Confirmation, Confirmed, Active, Completed, Cancelled, Disputed
  const tabs = [
    'All',
    'Active',
    'Negotiation',
    'Delivery in Progress',
    'Awaiting Payment',
    'Completed',
    'Disputed',
  ];

  const filteredContracts = contracts.filter(c => {
    const matchesTab = activeTab === 'All' || c.status === activeTab;
    const matchesSearch =
      c.contractRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.buyerCompany.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-2.5 py-0.5 rounded-full border border-[#CFDFD1]">
              Digital Agreement Governance
            </span>
            <span className="text-xs text-gray-500 font-medium">• {filteredContracts.length} Legal Contracts</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
            Digital Farming & Lease Agreements
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
            Legally drafted agricultural lease and procurement contracts with dual-party digital consent and escrow milestone tracking.
          </p>
        </div>

        <Link
          to="/marketplace"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle transition self-start sm:self-auto cursor-pointer"
        >
          <Handshake className="w-4 h-4" />
          <span>Initiate New Contract</span>
        </Link>
      </div>

      {/* Filter and Tab Bar */}
      <div className="bg-white rounded-3xl p-5 border border-[#E5E7EB] shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search contract ref, crop, party..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-10 pr-3 py-2 rounded-xl border border-gray-200 bg-[#F7F8F4] focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
            />
          </div>

          <div className="flex gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-xs px-3.5 py-1.5 rounded-xl font-bold transition cursor-pointer shrink-0 ${
                  activeTab === tab
                    ? 'bg-[#245C36] text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contracts List */}
      {filteredContracts.length === 0 ? (
        <EmptyState
          title="No Contracts Found"
          description="No digital agreements match your selected filter. Switch tabs or initiate a proposal from the marketplace."
          actionLabel="Show All Contracts"
          onAction={() => {
            setActiveTab('All');
            setSearchQuery('');
          }}
        />
      ) : (
        <div className="space-y-3.5">
          {filteredContracts.map(contract => (
            <div
              key={contract.id}
              className="bg-white rounded-2xl p-5 border border-[#E5E7EB] shadow-card hover:shadow-elevation hover:border-[#245C36]/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="font-heading font-extrabold text-sm text-[#1F2937] group-hover:text-[#245C36] transition-colors">
                    #{contract.contractRef}
                  </span>
                  <StatusBadge status={contract.status} size="sm" />
                  <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-semibold">
                    v{contract.currentVersion}.0
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-[#6B7280]">
                  <span className="font-medium text-gray-900">
                    Produce: <strong>{contract.cropName}</strong> ({contract.quantity} {contract.unit})
                  </span>
                  <span>•</span>
                  <span>Farmer: <strong>{contract.farmerName}</strong></span>
                  <span>•</span>
                  <span>Counterparty: <strong>{contract.buyerCompany}</strong></span>
                </div>

                <p className="text-[11px] text-gray-400">
                  Delivery Destination: {contract.deliveryLocation} • Scheduled: {contract.deliveryScheduleDate}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100 shrink-0">
                <div className="text-left sm:text-right">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-semibold">
                    Total Contract Value
                  </span>
                  <span className="font-heading font-extrabold text-base text-[#245C36]">
                    {formatINR(contract.totalAgreedValue)}
                  </span>
                  <span className="text-[10px] text-gray-500 block">
                    ₹{contract.agreedUnitPrice}/{contract.unit}
                  </span>
                </div>

                <Link
                  to={`/contracts/${contract.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F4F8F4] hover:bg-[#245C36] text-[#245C36] hover:text-white border border-[#CFDFD1] hover:border-transparent text-xs font-bold transition-all shadow-subtle cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Review Agreement</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
