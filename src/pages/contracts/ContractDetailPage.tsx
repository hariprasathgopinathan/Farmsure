import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  FileText,
  Handshake,
  CheckCircle2,
  XCircle,
  Clock,
  Truck,
  CreditCard,
  Building2,
  Sprout,
  Calendar,
  MapPin,
  AlertTriangle,
  Send,
  PlusCircle,
  FileCheck,
  ShieldCheck,
  RotateCcw,
  History,
  DollarSign,
  Printer,
  Download,
  Lock,
  Stamp,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { formatINR } from '../../utils/formatters';
import { NegotiationProposal, DeliveryMilestone } from '../../types';

export const ContractDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    contracts,
    currentRole,
    currentUser,
    submitProposal,
    acceptProposal,
    rejectProposal,
    withdrawProposal,
    updateContractMilestone,
    recordPayment,
    addToast,
  } = useApp();

  const contract = contracts.find(c => c.id === id);

  // Counteroffer form state
  const [counterModalOpen, setCounterModalOpen] = useState(false);
  const [newPrice, setNewPrice] = useState(contract?.agreedUnitPrice.toString() || '2400');
  const [newQty, setNewQty] = useState(contract?.quantity.toString() || '300');
  const [newDeliveryTerms, setNewDeliveryTerms] = useState(
    contract?.proposals[contract.proposals.length - 1]?.deliveryTerms ||
    'Door delivery at destination packhouse with standard moisture tolerance.'
  );
  const [newPaymentConditions, setNewPaymentConditions] = useState(
    contract?.proposals[contract.proposals.length - 1]?.paymentConditions ||
    '25% advance escrow on confirmation, 75% within 48h of weighment.'
  );
  const [counterMessage, setCounterMessage] = useState('');

  // Milestone confirmation modal state
  const [milestoneModalOpen, setMilestoneModalOpen] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState<DeliveryMilestone | null>(null);
  const [milestoneNote, setMilestoneNote] = useState('');

  // Payment recording state
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('50000');

  // Digital Signature / Consent workflow state (Requirement 8)
  const [consentModalOpen, setConsentModalOpen] = useState(false);
  const [aadhaarOtp, setAadhaarOtp] = useState('748192');
  const [consentAgreed, setConsentAgreed] = useState(false);
  const [isSigning, setIsSigning] = useState(false);
  const [signatureConfirmed, setSignatureConfirmed] = useState(false);

  // PDF Download / Print preview modal
  const [printModalOpen, setPrintModalOpen] = useState(false);

  if (!contract) {
    return (
      <div className="text-center py-16 space-y-4">
        <h2 className="font-heading font-bold text-xl text-[#1F2937]">Contract Agreement Not Found</h2>
        <p className="text-xs text-gray-500">The specified contract ID does not exist in the active session.</p>
        <Link
          to="/contracts"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#245C36] text-white text-xs font-bold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Contracts</span>
        </Link>
      </div>
    );
  }

  const latestProposal = contract.proposals[contract.proposals.length - 1];
  const canRespondToLatest =
    latestProposal &&
    latestProposal.status === 'pending' &&
    (currentRole === 'admin' || latestProposal.proposerRole !== currentRole);

  const canWithdrawLatest =
    latestProposal &&
    latestProposal.status === 'pending' &&
    latestProposal.proposerRole === currentRole;

  const handleCounterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrice || !newQty || !counterMessage.trim()) {
      alert('Please fill out all counterproposal terms and rationale.');
      return;
    }

    submitProposal(contract.id, {
      unitPrice: Number(newPrice),
      quantity: Number(newQty),
      deliveryTerms: newDeliveryTerms,
      paymentConditions: newPaymentConditions,
      message: counterMessage,
    });
    setCounterModalOpen(false);
  };

  const handleDigitalSignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentAgreed) {
      alert('Please confirm your digital legal consent.');
      return;
    }

    setIsSigning(true);
    setTimeout(() => {
      setIsSigning(false);
      setSignatureConfirmed(true);
      if (latestProposal) {
        acceptProposal(contract.id, latestProposal.id);
      }
      setTimeout(() => {
        setConsentModalOpen(false);
        setSignatureConfirmed(false);
      }, 1500);
    }, 1000);
  };

  const handleMilestoneSignOff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMilestone) return;

    updateContractMilestone(
      contract.id,
      selectedMilestone.id,
      currentRole === 'farmer' ? 'farmer' : 'buyer',
      milestoneNote || `Verified sign-off by ${currentUser.name}`
    );
    setMilestoneModalOpen(false);
    setSelectedMilestone(null);
    setMilestoneNote('');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(paymentAmount);
    if (!amt || amt <= 0) return;

    recordPayment(contract.id, amt);
    setPaymentModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* 1. Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate('/contracts')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-[#245C36] transition cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Contracts</span>
          </button>
          <div className="flex items-center gap-3">
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
              Contract #{contract.contractRef}
            </h1>
            <StatusBadge status={contract.status} size="md" />
            <span className="text-xs bg-[#F4F8F4] text-[#245C36] font-bold px-2.5 py-1 rounded-lg border border-[#CFDFD1]">
              Version {contract.currentVersion}.0
            </span>
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            Initiated on {contract.createdAt} • Model Agricultural Tenancy & Procurement Framework
          </p>
        </div>

        {/* Action Buttons: Sign, Print & Counter */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPrintModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-700 shadow-subtle transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Agreement Certificate</span>
          </button>

          {canRespondToLatest && (
            <>
              <button
                type="button"
                onClick={() => setCounterModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-bold text-gray-800 shadow-subtle transition cursor-pointer"
              >
                <span>Propose Counteroffer</span>
              </button>

              <button
                type="button"
                onClick={() => setConsentModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-elevation transition cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-[#8DBF69]" />
                <span>Sign Digital Consent</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* 2. Dual Party Identification Cards (Requirement 8) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Farmer Party */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E7EB] shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-2.5 py-0.5 rounded-full border border-[#CFDFD1]">
              First Party: Cultivator / Farmer
            </span>
            <VerificationBadge status="Verified" size="sm" />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#245C36] flex items-center justify-center font-bold">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-gray-900">{contract.farmerName}</h3>
              <p className="text-xs text-gray-500">{contract.farmerLocation}</p>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-100 text-xs text-gray-600 space-y-1">
            <p>Aadhaar e-KYC: <strong>Verified (UIDAI Biometric Auth)</strong></p>
            <p>Assigned Responsibilities: Full agronomic compliance, quality harvest grading.</p>
          </div>
        </div>

        {/* Counterparty (Buyer / Landowner) */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E7EB] shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              Second Party: Procurement / Landowner
            </span>
            <VerificationBadge status="Verified" size="sm" />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-gray-900">{contract.buyerCompany}</h3>
              <p className="text-xs text-gray-500">Representative: {contract.buyerName}</p>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-100 text-xs text-gray-600 space-y-1">
            <p>Corporate GSTIN: <strong>27AAACA9482Q1ZN (Verified)</strong></p>
            <p>Assigned Responsibilities: Timely escrow disbursal, weighment certificate.</p>
          </div>
        </div>
      </div>

      {/* 3. Core Agreement Commercial Terms Breakdown */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card space-y-6">
        <h3 className="font-heading font-bold text-lg text-[#1F2937]">Commercial Agreement Terms</h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#F7F8F4] border border-gray-200 text-xs">
          <div>
            <span className="text-gray-400 font-semibold block text-[10px] uppercase">COMMODITY / PARCEL</span>
            <span className="font-bold text-gray-900 text-sm mt-0.5 block">{contract.cropName}</span>
            <span className="text-gray-500 text-[11px]">{contract.variety}</span>
          </div>
          <div>
            <span className="text-gray-400 font-semibold block text-[10px] uppercase">CONTRACT QUANTITY</span>
            <span className="font-bold text-gray-900 text-sm mt-0.5 block">
              {contract.quantity} {contract.unit}
            </span>
            <span className="text-gray-500 text-[11px]">Quality Grade: {contract.qualityGrade}</span>
          </div>
          <div>
            <span className="text-gray-400 font-semibold block text-[10px] uppercase">AGREED UNIT PRICE</span>
            <span className="font-bold text-[#245C36] text-sm mt-0.5 block">
              ₹{contract.agreedUnitPrice} / {contract.unit}
            </span>
            <span className="text-gray-500 text-[11px]">Fixed rate contract</span>
          </div>
          <div>
            <span className="text-gray-400 font-semibold block text-[10px] uppercase">TOTAL CONTRACT VALUE</span>
            <span className="font-extrabold font-heading text-lg text-[#245C36] mt-0.5 block">
              {formatINR(contract.totalAgreedValue)}
            </span>
            <span className="text-gray-500 text-[11px]">Escrow Protected</span>
          </div>
        </div>

        {/* Responsibilities Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="space-y-2">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-gray-900">
              Cultivator Obligations
            </h4>
            <ul className="space-y-2 text-xs text-gray-600">
              {contract.responsibilities.farmer.map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-gray-900">
              Procurement & Payment Terms
            </h4>
            <ul className="space-y-2 text-xs text-gray-600">
              {contract.responsibilities.buyer.map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold">Statutory Legal Notice</span>
            <p className="text-[11px] leading-relaxed">
              This digital consent records audit timestamps, biometric/OTP tokens, and mutual consent under the Information Technology Act, 2000. 
              Users are advised that digital consent is not automatically equivalent to statutory stamp duty execution in jurisdictions where formal registration is mandated by local state tenancy acts.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Delivery Milestones & Progress Tracking */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h3 className="font-heading font-bold text-lg text-[#1F2937]">Delivery Milestones & Escrow Stages</h3>
            <p className="text-xs text-[#6B7280]">
              Milestones require role-specific dual sign-off before financial tranches disburse.
            </p>
          </div>
          <span className="text-xs font-bold text-[#245C36]">
            {contract.deliveryMilestones.filter(m => m.status === 'completed').length} of {contract.deliveryMilestones.length} Completed
          </span>
        </div>

        <div className="space-y-3">
          {contract.deliveryMilestones.map((milestone, idx) => {
            const isCompleted = milestone.status === 'completed';
            const inProgress = milestone.status === 'in_progress';

            return (
              <div
                key={milestone.id}
                className={`p-4 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isCompleted
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : inProgress
                    ? 'bg-white border-[#245C36] ring-2 ring-[#245C36]/10 shadow-subtle'
                    : 'bg-gray-50/60 border-gray-200 opacity-70'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-500">Step {milestone.stepNumber}:</span>
                    <h4 className="font-heading font-bold text-sm text-gray-900">{milestone.title}</h4>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-800'
                          : inProgress
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {milestone.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">{milestone.description}</p>
                  <p className="text-[10px] text-gray-400">Scheduled: {milestone.scheduledDate}</p>
                </div>

                {inProgress && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMilestone(milestone);
                      setMilestoneModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle transition shrink-0 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Confirm Milestone Sign-off</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Escrow Payment Ledger */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h3 className="font-heading font-bold text-lg text-[#1F2937]">Escrow Payment Records</h3>
            <p className="text-xs text-[#6B7280]">
              Direct bank disbursements logged against contract milestones.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPaymentModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B]"
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Simulate Escrow Deposit</span>
          </button>
        </div>

        {contract.paymentRecords.map(pay => (
          <div
            key={pay.id}
            className="p-5 rounded-2xl bg-[#F7F8F4] border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-gray-900">{formatINR(pay.totalAmount)}</span>
                <StatusBadge status={pay.paymentStatus} size="sm" />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Paid: <strong>{formatINR(pay.amountPaid)}</strong> • Balance Outstanding: <strong>{formatINR(pay.balanceOutstanding)}</strong>
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">{pay.paymentMethodNotes}</p>
            </div>

            <span className="text-xs text-gray-500">Due Date: {pay.dueDate}</span>
          </div>
        ))}
      </div>

      {/* DIGITAL SIGNATURE / CONSENT MODAL */}
      {consentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <Stamp className="w-5 h-5 text-[#245C36]" />
                <h4 className="font-heading font-bold text-base text-gray-900">
                  Digital Consent & Execution
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setConsentModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {signatureConfirmed ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h4 className="font-heading font-bold text-lg text-gray-900">
                  Digital Signature Authenticated!
                </h4>
                <p className="text-xs text-gray-500">
                  Contract #{contract.contractRef} is now Confirmed and Active.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDigitalSignSubmit} className="space-y-4 text-xs">
                <p className="text-gray-600 leading-relaxed">
                  You are digitally executing Contract #{contract.contractRef} as{' '}
                  <strong className="text-gray-900">{currentUser.name}</strong> ({currentRole.toUpperCase()}).
                </p>

                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1">
                  <span className="font-bold text-[#245C36] block">Aadhaar e-Sign Simulated OTP:</span>
                  <input
                    type="text"
                    value={aadhaarOtp}
                    onChange={e => setAadhaarOtp(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-emerald-300 font-bold bg-white"
                  />
                  <span className="text-[10px] text-gray-400">Demo OTP auto-populated for review.</span>
                </div>

                <label className="flex items-start gap-2.5 text-gray-700 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={consentAgreed}
                    onChange={e => setConsentAgreed(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded text-[#245C36] focus:ring-[#245C36]/20 border-gray-300"
                  />
                  <span>
                    I confirm that I have read the contract terms, covenants, and escrow schedules, and I authorize digital execution under the IT Act 2000.
                  </span>
                </label>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setConsentModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSigning}
                    className="px-5 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer disabled:opacity-60 flex items-center gap-1.5"
                  >
                    {isSigning ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Applying e-Sign...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Authorize & Confirm Signature</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* PRINTABLE LEGAL CERTIFICATE PREVIEW MODAL */}
      {printModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto border-4 border-[#245C36]">
            {/* Certificate Header */}
            <div className="text-center border-b-2 border-gray-800 pb-4">
              <span className="text-[10px] font-bold tracking-widest text-[#245C36] uppercase">
                GOVERNMENT OF INDIA • MODEL AGRICULTURAL TENANCY FRAMEWORK
              </span>
              <h2 className="font-heading font-extrabold text-2xl text-gray-900 mt-1">
                FARMSURE DIGITAL AGRICULTURAL AGREEMENT
              </h2>
              <span className="text-xs font-bold text-gray-600">
                Official Reference: #{contract.contractRef} • Hash: SHA256-84F9A2B1
              </span>
            </div>

            {/* Certificate Body */}
            <div className="space-y-4 text-xs text-gray-800 leading-relaxed">
              <p>
                This agreement is digitally recorded on this day between <strong>First Party (Cultivator): {contract.farmerName}</strong> residing at {contract.farmerLocation}, and <strong>Second Party: {contract.buyerCompany}</strong>.
              </p>

              <div className="grid grid-cols-2 gap-4 p-4 border border-gray-300 rounded-xl bg-gray-50/50">
                <div>
                  <span className="font-bold block">Produce / Parcel:</span>
                  <span>{contract.cropName} ({contract.variety})</span>
                </div>
                <div>
                  <span className="font-bold block">Total Quantity:</span>
                  <span>{contract.quantity} {contract.unit}</span>
                </div>
                <div>
                  <span className="font-bold block">Contract Valuation:</span>
                  <span>{formatINR(contract.totalAgreedValue)} (₹{contract.agreedUnitPrice}/{contract.unit})</span>
                </div>
                <div>
                  <span className="font-bold block">Delivery Schedule:</span>
                  <span>{contract.deliveryScheduleDate}</span>
                </div>
              </div>

              <div className="pt-2">
                <span className="font-bold block mb-1">Key Legal Conditions:</span>
                <p className="text-[11px] text-gray-600">
                  {contract.paymentTerms} Both parties confirm strict adherence to fair trade pricing, quality testing, and dispute conciliation before judicial tribunals.
                </p>
              </div>

              {/* Signatures */}
              <div className="pt-6 grid grid-cols-2 gap-8 text-center">
                <div className="p-3 border-t-2 border-gray-800">
                  <span className="text-xs font-bold text-[#245C36] block">✓ Digitally Signed</span>
                  <span className="text-[10px] text-gray-600 block">{contract.farmerName}</span>
                  <span className="text-[9px] text-gray-400">Aadhaar e-KYC Verified</span>
                </div>
                <div className="p-3 border-t-2 border-gray-800">
                  <span className="text-xs font-bold text-blue-700 block">✓ Digitally Signed</span>
                  <span className="text-[10px] text-gray-600 block">{contract.buyerName}</span>
                  <span className="text-[9px] text-gray-400">Corporate Seal Certified</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPrintModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Close Preview
              </button>
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save PDF / Print</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MILESTONE SIGN OFF MODAL */}
      {milestoneModalOpen && selectedMilestone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h4 className="font-heading font-bold text-base text-gray-900">
              Confirm Milestone: {selectedMilestone.title}
            </h4>
            <p className="text-xs text-gray-600">{selectedMilestone.description}</p>
            <form onSubmit={handleMilestoneSignOff} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Inspection / Compliance Verification Note
                </label>
                <textarea
                  value={milestoneNote}
                  onChange={e => setMilestoneNote(e.target.value)}
                  placeholder="e.g. Unloaded 300 Quintals at hub. QC moisture verified at 11.4%."
                  rows={2}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setMilestoneModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B]"
                >
                  Confirm Sign-off
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SIMULATED PAYMENT MODAL */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h4 className="font-heading font-bold text-base text-gray-900">
              Simulate Escrow Milestone Payment
            </h4>
            <form onSubmit={handlePaymentSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Tranche Amount (INR)
                </label>
                <input
                  type="number"
                  value={paymentAmount}
                  onChange={e => setPaymentAmount(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-bold"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B]"
                >
                  Record Disbursal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
