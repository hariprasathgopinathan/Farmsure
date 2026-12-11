import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  FileText,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  DollarSign,
  CreditCard,
  Building2,
  Sprout,
  Landmark,
  Eye,
  FileCheck2,
  Clock,
  Settings,
  History,
  MapPin,
  Check,
  X,
  FileSearch,
  ExternalLink,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/ui/StatCard';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatINR } from '../../utils/formatters';
import { LandListing } from '../../types';

interface AuditLog {
  id: string;
  action: string;
  target: string;
  adminOfficer: string;
  timestamp: string;
  reason?: string;
  status: 'Approved' | 'Rejected' | 'Documents Requested' | 'Audited';
}

export const AdminDashboard: React.FC = () => {
  const { contracts, landListings, landRequests, addToast } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  // Tab mapping corresponding to Admin Sidebar
  const tabParam = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState<string>(tabParam);
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Land Listing for verification action
  const [selectedLand, setSelectedLand] = useState<LandListing | null>(null);
  const [verificationAction, setVerificationAction] = useState<'approve' | 'reject' | 'request_doc' | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    {
      id: 'log-101',
      action: 'Verified Agricultural Land Holding',
      target: 'Kongu Valley Organic Farmland (Survey #142/3B)',
      adminOfficer: 'Govt Agritech Officer - R. Murugesan',
      timestamp: 'Today, 10:14 AM',
      reason: 'Cross-verified Patta/Chitta with Coimbatore district revenue portal.',
      status: 'Approved',
    },
    {
      id: 'log-102',
      action: 'Requested Additional Encumbrance Certificate',
      target: 'Cauvery Basin High Yield Paddy Land (Survey #88/1A)',
      adminOfficer: 'Verification Desk Officer - S. Anand',
      timestamp: 'Yesterday, 04:30 PM',
      reason: '15-year EC certificate needed due to boundary partition note.',
      status: 'Documents Requested',
    },
    {
      id: 'log-103',
      action: 'Approved Model Tenancy Lease Agreement',
      target: 'Agreement #FS-CNT-2026-042',
      adminOfficer: 'Legal Governance Auditor',
      timestamp: '28 Oct 2026',
      reason: 'Dual-party digital consent and escrow milestone covenants confirmed.',
      status: 'Approved',
    },
  ]);

  // Statistics required by Prompt:
  // 1. Total users
  // 2. Registered farmers
  // 3. Registered landowners
  // 4. Total listings
  // 5. Pending verification
  // 6. Approved listings
  // 7. Rejected listings
  // 8. Active agreements
  const totalUsers = 12480;
  const registeredFarmers = 9840;
  const registeredLandowners = 2640;
  const totalListings = landListings.length;
  const pendingVerificationListings = landListings.filter(l => !l.verified);
  const approvedListings = landListings.filter(l => l.verified);
  const rejectedListingsCount = 2; // tracked in rejection queue
  const activeAgreements = contracts.filter(c => c.status === 'Active' || c.status === 'Delivery in Progress');

  // Handle Verification Action
  const handleConfirmVerification = () => {
    if (!selectedLand) return;

    if (verificationAction === 'reject' && !rejectionReason.trim()) {
      alert('Mandatory rejection reason is required for administrative audit.');
      return;
    }

    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      action:
        verificationAction === 'approve'
          ? 'Approved Land Parcel for Listing'
          : verificationAction === 'reject'
          ? 'Rejected Land Parcel Listing'
          : 'Requested Additional Revenue Deeds',
      target: `${selectedLand.title} (Survey #${selectedLand.id})`,
      adminOfficer: 'System Administrator - Audit Officer',
      timestamp: 'Just now',
      reason:
        verificationAction === 'reject'
          ? rejectionReason
          : verificationAction === 'approve'
          ? 'Patta, Chitta & physical survey inspection confirmed compliant.'
          : 'Additional 10-year nil encumbrance extract requested from landowner.',
      status:
        verificationAction === 'approve'
          ? 'Approved'
          : verificationAction === 'reject'
          ? 'Rejected'
          : 'Documents Requested',
    };

    setAuditLogs(prev => [newLog, ...prev]);

    if (verificationAction === 'approve') {
      selectedLand.verified = true;
      addToast(
        'Listing Verified & Approved',
        `${selectedLand.title} is now marked as Verified and visible on the marketplace.`,
        'success'
      );
    } else if (verificationAction === 'reject') {
      addToast(
        'Listing Rejected',
        `Rejection notice and reason logged. Landowner has been notified.`,
        'warning'
      );
    } else {
      addToast(
        'Document Request Dispatched',
        `Notification sent to landowner for additional revenue documentation.`,
        'info'
      );
    }

    setSelectedLand(null);
    setVerificationAction(null);
    setRejectionReason('');
  };

  return (
    <div className="space-y-8 pb-16">
      {/* 1. Admin Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse" />
            <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
              Governance & Verification Control Desk
            </span>
            <span className="text-[10px] bg-purple-50 text-purple-800 font-bold px-2 py-0.5 rounded-full">
              State Revenue Registry Interface
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
            Administrative Control Center
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
            Supervise land verifications, dispute arbitrations, audit trails, and institutional compliance.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-medium">Session: Active Admin Auth</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
        </div>
      </div>

      {/* 2. Admin 8 Metrics Grid (Requirement 7) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Users"
          value={totalUsers.toLocaleString()}
          subValue="Registered participants"
          icon={<Users className="w-5 h-5 text-purple-600" />}
          trend={{ value: '+14% MoM', isPositive: true }}
        />
        <StatCard
          label="Registered Farmers"
          value={registeredFarmers.toLocaleString()}
          subValue="Cultivating farmers"
          icon={<Sprout className="w-5 h-5 text-emerald-600" />}
        />
        <StatCard
          label="Registered Landowners"
          value={registeredLandowners.toLocaleString()}
          subValue="Verified titleholders"
          icon={<Landmark className="w-5 h-5 text-amber-700" />}
        />
        <StatCard
          label="Total Land Listings"
          value={totalListings}
          subValue="Cultivable parcels"
          icon={<MapPin className="w-5 h-5 text-blue-600" />}
        />
        <StatCard
          label="Pending Verification"
          value={pendingVerificationListings.length}
          subValue="Requires officer audit"
          icon={<Clock className="w-5 h-5 text-amber-600" />}
          trend={{ value: 'Action needed', isPositive: false }}
          onClick={() => setActiveTab('queue')}
        />
        <StatCard
          label="Approved Listings"
          value={approvedListings.length}
          subValue="Live on marketplace"
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
        />
        <StatCard
          label="Rejected Listings"
          value={rejectedListingsCount}
          subValue="Non-compliant title/patta"
          icon={<XCircle className="w-5 h-5 text-rose-600" />}
        />
        <StatCard
          label="Active Agreements"
          value={activeAgreements.length}
          subValue="Protected lease tenure"
          icon={<FileText className="w-5 h-5 text-purple-600" />}
          onClick={() => setActiveTab('contracts')}
        />
      </div>

      {/* 3. Tab Navigation matching Admin Sidebar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-gray-200 text-xs font-bold">
        {[
          { id: 'overview', label: 'Verification Queue', count: pendingVerificationListings.length },
          { id: 'queue', label: 'All Land Listings', count: landListings.length },
          { id: 'users', label: 'User Directory', count: totalUsers },
          { id: 'applications', label: 'Lease Proposals', count: landRequests.length },
          { id: 'contracts', label: 'Agreements Audit', count: contracts.length },
          { id: 'disputes', label: 'Disputes & Claims', count: 1 },
          { id: 'audit', label: 'System Audit Logs', count: auditLogs.length },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => {
              setActiveTab(t.id);
              setSearchParams({ tab: t.id });
            }}
            className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition cursor-pointer flex items-center gap-2 ${
              activeTab === t.id
                ? 'bg-[#245C36] text-white shadow-xs'
                : 'text-gray-600 hover:bg-white hover:text-gray-900'
            }`}
          >
            <span>{t.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                activeTab === t.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* 4. VERIFICATION WORKFLOW QUEUE (Requirement 7) */}
      {(activeTab === 'overview' || activeTab === 'queue') && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E7EB] shadow-card space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <h3 className="font-heading font-bold text-base text-[#1F2937]">
                Agricultural Land Verification Queue
              </h3>
              <p className="text-xs text-[#6B7280]">
                Compare submitted ownership details, inspect Patta/Chitta scans, and approve or reject with mandatory audit reasons.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search survey #, owner, taluk..."
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-gray-200 focus:outline-hidden font-medium"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-bold">Property & Title</th>
                  <th className="pb-3 font-bold">Location & Survey #</th>
                  <th className="pb-3 font-bold">Area</th>
                  <th className="pb-3 font-bold">Landowner</th>
                  <th className="pb-3 font-bold">Patta Status</th>
                  <th className="pb-3 font-bold text-right">Verification Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {landListings.map(land => (
                  <tr key={land.id} className="hover:bg-gray-50/70 transition">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={land.imageUrl}
                          alt={land.title}
                          className="w-10 h-10 rounded-xl object-cover border border-gray-200"
                        />
                        <div>
                          <p className="font-bold text-gray-900 truncate max-w-xs">{land.title}</p>
                          <span className="text-[10px] text-gray-400">ID: #{land.id}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 pr-4 text-gray-600">
                      <p className="font-medium text-gray-900">{land.location.taluk}, {land.location.district}</p>
                      <span className="text-[10px] text-gray-400">Survey Cadastral #184/2A</span>
                    </td>

                    <td className="py-3.5 pr-4 font-semibold text-gray-900">
                      {land.areaAcre} Acres
                    </td>

                    <td className="py-3.5 pr-4 text-gray-700">
                      <p className="font-semibold text-gray-900">{land.ownerName}</p>
                      <span className="text-[10px] text-gray-400">{land.ownerPhone}</span>
                    </td>

                    <td className="py-3.5 pr-4">
                      <VerificationBadge status={land.verified ? 'Verified' : 'Pending Verification'} size="sm" />
                    </td>

                    <td className="py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLand(land);
                          setVerificationAction('approve');
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#245C36] text-white font-bold text-xs hover:bg-[#1D4A2B] shadow-subtle transition cursor-pointer"
                      >
                        <FileSearch className="w-3.5 h-3.5" />
                        <span>Audit Deeds</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. SYSTEM AUDIT LOGS (Requirement 7) */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E7EB] shadow-card space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="font-heading font-bold text-base text-[#1F2937]">
                Official Verification Audit Trail
              </h3>
              <p className="text-xs text-[#6B7280]">
                Immutable tamper-evident record of all administrative verifications, approvals, and rejections.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
              SHA-256 Log Verified
            </span>
          </div>

          <div className="space-y-3">
            {auditLogs.map(log => (
              <div
                key={log.id}
                className="p-4 rounded-2xl border border-gray-200 bg-[#F7F8F4] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-gray-900">{log.action}</span>
                    <span className="text-[10px] bg-white border border-gray-200 px-2 py-0.5 rounded font-semibold text-gray-700">
                      {log.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 font-medium">Target: {log.target}</p>
                  {log.reason && (
                    <p className="text-[11px] text-gray-500 italic">Audit Note: "{log.reason}"</p>
                  )}
                </div>

                <div className="text-right text-[11px] text-gray-400 shrink-0">
                  <span className="block font-medium text-gray-700">{log.adminOfficer}</span>
                  <span>{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. DISPUTES TAB */}
      {activeTab === 'disputes' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E5E7EB] shadow-card space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="font-heading font-bold text-base text-[#1F2937]">Active Arbitration & Disputes</h3>
              <p className="text-xs text-[#6B7280]">
                Dispute resolution procedures under Model Tenancy guidelines.
              </p>
            </div>
            <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full">
              1 Open Case
            </span>
          </div>

          <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-gray-900">Case #DISP-2026-08 • Lease Tenure Boundary Query</span>
              <StatusBadge status="Pending" size="sm" />
            </div>
            <p className="text-xs text-gray-700">
              Parties: <strong>Murugan K. (Farmer)</strong> vs. <strong>K. Ramasamy (Landowner)</strong>
            </p>
            <p className="text-xs text-gray-600">
              Issue: Mutual agreement on borewell electricity meter billing partition during Kharif harvest.
            </p>
            <div className="pt-2 flex items-center justify-between">
              <span className="text-[10px] text-gray-400">Escrow Tranche on Hold: ₹24,000</span>
              <button
                type="button"
                onClick={() => addToast('Mediation Meeting Scheduled', 'Both parties sent notice for virtual conciliation.')}
                className="px-3 py-1.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B]"
              >
                Schedule Virtual Conciliation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. VERIFICATION ACTION & DOCUMENT PREVIEW MODAL (Requirement 7) */}
      {selectedLand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#245C36]" />
                <h4 className="font-heading font-bold text-base text-gray-900">
                  Land Verification Workflow: {selectedLand.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLand(null)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Document Preview Box */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <span className="text-xs font-bold text-gray-900 uppercase tracking-wider block">
                Attached Ownership Documents (Patta / Chitta & 7/12 Extract)
              </span>

              <div className="h-56 rounded-xl bg-gray-900 overflow-hidden relative flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1568667256549-094345857637?w=1000&auto=format&fit=crop&q=80"
                  alt="Official Patta Certificate Document"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-4 text-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mb-1" />
                  <span className="text-xs font-bold">Patta Passbook No. TN-CMB-84920</span>
                  <span className="text-[10px] text-gray-300">Revenue Inspector Digital Seal Verified</span>
                </div>
              </div>
            </div>

            {/* Compared Data Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs bg-[#F7F8F4] p-4 rounded-2xl border border-gray-200">
              <div>
                <span className="text-gray-400 block">Submitted Owner:</span>
                <strong className="text-gray-900">{selectedLand.ownerName}</strong>
              </div>
              <div>
                <span className="text-gray-400 block">Registry Owner Match:</span>
                <strong className="text-emerald-700">100% Aadhaar & Patta Match</strong>
              </div>
              <div>
                <span className="text-gray-400 block">Submitted Acreage:</span>
                <strong className="text-gray-900">{selectedLand.areaAcre} Acres</strong>
              </div>
              <div>
                <span className="text-gray-400 block">Encumbrance Status:</span>
                <strong className="text-emerald-700">Clear Title (Nil Encumbrance)</strong>
              </div>
            </div>

            {/* Action Selector */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-gray-900 uppercase tracking-wider block">
                Select Administrative Decision:
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setVerificationAction('approve')}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                    verificationAction === 'approve'
                      ? 'bg-[#245C36] text-white border-[#245C36]'
                      : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>Approve & Verify</span>
                </button>

                <button
                  type="button"
                  onClick={() => setVerificationAction('request_doc')}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                    verificationAction === 'request_doc'
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Request Docs</span>
                </button>

                <button
                  type="button"
                  onClick={() => setVerificationAction('reject')}
                  className={`p-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                    verificationAction === 'reject'
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <X className="w-4 h-4" />
                  <span>Reject Listing</span>
                </button>
              </div>

              {/* Mandatory Rejection Reason (Requirement 7) */}
              {verificationAction === 'reject' && (
                <div className="space-y-1.5 pt-2 animate-in fade-in">
                  <label className="block text-xs font-bold text-rose-700 uppercase">
                    Mandatory Rejection Reason *
                  </label>
                  <textarea
                    value={rejectionReason}
                    onChange={e => setRejectionReason(e.target.value)}
                    rows={2}
                    placeholder="Provide specific legal or documentary reason for rejecting this listing..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-rose-300 focus:outline-hidden focus:ring-2 focus:ring-rose-500 font-medium"
                    required
                  />
                </div>
              )}
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setSelectedLand(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmVerification}
                className="px-5 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer"
              >
                Record Verification Decision & Notify
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
