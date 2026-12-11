import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Search,
  Filter,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  FileText,
  PlusCircle,
  Eye,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/ui/StatCard';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { formatINR, formatDate } from '../../utils/formatters';

export const PaymentsPage: React.FC = () => {
  const { contracts, recordPayment, currentRole } = useApp();

  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [recordModalOpen, setRecordModalOpen] = useState(false);
  const [selectedContractId, setSelectedContractId] = useState(contracts[0]?.id || '');
  const [paymentAmount, setPaymentAmount] = useState('50000');
  const [paymentNote, setPaymentNote] = useState('Disbursed via Simulated NEFT Escrow');

  // Extract all payment records from contracts
  const allPayments = contracts.flatMap(c =>
    c.paymentRecords.map(pay => ({
      ...pay,
      cropName: c.cropName,
      farmerName: c.farmerName,
      buyerCompany: c.buyerCompany,
      quantity: `${c.quantity} ${c.unit}`,
      status: c.status,
    }))
  );

  const filteredPayments = allPayments.filter(pay => {
    const matchesSearch =
      pay.contractRef.toLowerCase().includes(search.toLowerCase()) ||
      pay.counterpartyName.toLowerCase().includes(search.toLowerCase()) ||
      pay.cropName.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = selectedStatus === 'All' || pay.paymentStatus === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  // Calculate totals
  const totalAgreed = allPayments.reduce((acc, p) => acc + p.totalAmount, 0);
  const totalPaid = allPayments.reduce((acc, p) => acc + p.amountPaid, 0);
  const totalOutstanding = allPayments.reduce((acc, p) => acc + p.balanceOutstanding, 0);

  const handleRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContractId || !paymentAmount) return;
    recordPayment(selectedContractId, Number(paymentAmount), paymentNote);
    setRecordModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Financial Escrow & Records
            </span>
            <span className="text-xs text-secondary">• {filteredPayments.length} Contract Accounts</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight">
            Payment Status & Records
          </h1>
          <p className="text-xs sm:text-sm text-secondary mt-0.5">
            Transparent tracking of advance deposits, weighbridge settlements, and escrow clearances
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={<PlusCircle className="w-4 h-4" />}
          onClick={() => setRecordModalOpen(true)}
        >
          Record Mock Payment
        </Button>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total Contracted Value"
          value={formatINR(totalAgreed)}
          subValue="Across all executed contracts"
          icon={<CreditCard className="w-5 h-5 text-forest" />}
        />
        <StatCard
          label="Settled & Disbursed"
          value={formatINR(totalPaid)}
          subValue="Advance & milestone releases"
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
          trend={{ value: `${Math.round((totalPaid / (totalAgreed || 1)) * 100)}% Cleared`, isPositive: true }}
        />
        <StatCard
          label="Outstanding Escrow Balance"
          value={formatINR(totalOutstanding)}
          subValue="Pending milestone releases"
          icon={<Clock className="w-5 h-5 text-amber-600" />}
          trend={{ value: 'Protected in Escrow', isPositive: true }}
        />
      </div>

      {/* Prototype Notice */}
      <div className="bg-sage/70 rounded-2xl p-4 border border-bordercolor flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="text-xs text-charcoal leading-relaxed">
          <strong>Demonstration Sandbox Environment:</strong> Simulated transaction records for prototype evaluation.
          No live banking integration, card requests, or real money transfers occur. All balances are stored in local browser state.
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search contract ref, partner, or produce..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full text-xs pl-10 pr-3 py-2.5 rounded-xl border border-bordercolor bg-offwhite focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {[
              'All',
              'Paid',
              'Partially Paid',
              'Awaiting Payment',
              'Due Soon',
              'Not Due',
            ].map(tab => (
              <button
                key={tab}
                onClick={() => setSelectedStatus(tab)}
                className={`text-xs px-3.5 py-1.5 rounded-xl border transition cursor-pointer shrink-0 ${
                  selectedStatus === tab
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

      {/* Payments Table */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-offwhite text-secondary uppercase font-semibold border-b border-bordercolor">
              <tr>
                <th className="py-3.5 px-4">Contract Reference</th>
                <th className="py-3.5 px-4">Counterparty</th>
                <th className="py-3.5 px-4">Produce Details</th>
                <th className="py-3.5 px-4">Total Contract Value</th>
                <th className="py-3.5 px-4">Disbursed to Date</th>
                <th className="py-3.5 px-4">Balance Outstanding</th>
                <th className="py-3.5 px-4">Payment Due Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bordercolor">
              {filteredPayments.map(pay => (
                <tr key={pay.id} className="hover:bg-offwhite/50 transition">
                  <td className="py-4 px-4 font-mono font-bold text-primary">
                    <Link to={`/contracts/${pay.contractId}`} className="hover:underline">
                      {pay.contractRef}
                    </Link>
                  </td>

                  <td className="py-4 px-4 font-semibold text-charcoal">
                    {pay.counterpartyName}
                  </td>

                  <td className="py-4 px-4">
                    <p className="font-semibold text-charcoal">{pay.cropName}</p>
                    <p className="text-[11px] text-secondary">{pay.quantity}</p>
                  </td>

                  <td className="py-4 px-4 font-bold text-charcoal">
                    {formatINR(pay.totalAmount)}
                  </td>

                  <td className="py-4 px-4 font-bold text-emerald-700">
                    {formatINR(pay.amountPaid)}
                  </td>

                  <td className="py-4 px-4 font-bold text-rose-600">
                    {formatINR(pay.balanceOutstanding)}
                  </td>

                  <td className="py-4 px-4 text-secondary">
                    {formatDate(pay.dueDate)}
                  </td>

                  <td className="py-4 px-4">
                    <Badge variant="status" statusText={pay.paymentStatus} size="sm" />
                  </td>

                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/contracts/${pay.contractId}`}>
                        <Button variant="outline" size="sm" icon={<Eye className="w-3.5 h-3.5" />} className="text-xs">
                          Audit
                        </Button>
                      </Link>
                      {pay.balanceOutstanding > 0 && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setSelectedContractId(pay.contractId);
                            setPaymentAmount(Math.min(50000, pay.balanceOutstanding).toString());
                            setRecordModalOpen(true);
                          }}
                          className="text-xs"
                        >
                          Disburse
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Record Payment Modal */}
      <Modal
        isOpen={recordModalOpen}
        onClose={() => setRecordModalOpen(false)}
        title="Record Mock Payment Disbursement"
        subtitle="Simulate milestone tranche or final settlement release"
      >
        <form onSubmit={handleRecordSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5">
              Select Contract
            </label>
            <select
              value={selectedContractId}
              onChange={e => setSelectedContractId(e.target.value)}
              className="w-full text-xs px-3 py-2 rounded-xl border border-bordercolor bg-offwhite focus:outline-none focus:border-primary"
            >
              {contracts.map(c => (
                <option key={c.id} value={c.id}>
                  {c.contractRef} — {c.cropName} ({formatINR(c.totalAgreedValue)})
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Payment Tranche (₹ INR)"
            type="number"
            value={paymentAmount}
            onChange={e => setPaymentAmount(e.target.value)}
            required
          />

          <Input
            label="Disbursement Reference / Ledger Note"
            value={paymentNote}
            onChange={e => setPaymentNote(e.target.value)}
            placeholder="e.g. 2nd Milestone Release via RTGS-991244"
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" type="button" onClick={() => setRecordModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Log Tranche in Ledger
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
