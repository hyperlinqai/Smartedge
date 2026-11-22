import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Search, Send, Zap } from 'lucide-react';
import { formatInr } from '../data/mockData';
import { PayoutRecord, TransactionItem } from '../types';

interface PayoutsScreenProps {
  payouts: PayoutRecord[];
  onAddPayout: (record: PayoutRecord, txn: TransactionItem) => void;
}

export default function PayoutsScreen({ payouts, onAddPayout }: PayoutsScreenProps) {
  const [beneficiary, setBeneficiary] = useState('Deccan Logistics LLP');
  const [ifscOrVpa, setIfscOrVpa] = useState('HDFC0000240 • 502000481920');
  const [mode, setMode] = useState<'IMPS' | 'NEFT' | 'RTGS' | 'UPI'>('IMPS');
  const [amount, setAmount] = useState('45000');
  const [filter, setFilter] = useState<'All' | 'Settled' | 'Processing'>('All');
  const [search, setSearch] = useState('');
  const [lastSuccess, setLastSuccess] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  // Split settlement calculator
  const [orderValue, setOrderValue] = useState<number>(100000);
  const [commissionPct, setCommissionPct] = useState<number>(8);

  const vendorShare = Math.round(orderValue * ((100 - commissionPct) / 100));
  const platformFee = orderValue - vendorShare;

  const handleDispatch = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!beneficiary.trim() || !ifscOrVpa.trim() || !numericAmount || numericAmount <= 0) {
      setFormError('Enter beneficiary name, valid IFSC/VPA, and an amount greater than ₹0.');
      return;
    }
    setFormError('');
    const utr = `UTR4326${Math.floor(1000000 + Math.random() * 8999999)}`;
    const id = `PAY-${Math.floor(8105 + Math.random() * 800)}`;
    const newRecord: PayoutRecord = {
      id,
      utr,
      beneficiary: beneficiary.trim(),
      ifscOrVpa: ifscOrVpa.trim(),
      mode,
      amountInr: numericAmount,
      status: 'Settled',
      createdAt: 'Just now',
    };
    const newTxn: TransactionItem = {
      id: `TXN-${Math.floor(9100 + Math.random() * 899)}`,
      utr,
      customerOrVendor: beneficiary.trim(),
      rail: 'IMPS Payout',
      amountInr: numericAmount,
      status: 'Settled',
      timestamp: 'Just now',
      bank: mode === 'UPI' ? 'NPCI UPI' : 'Connected Escrow',
    };
    onAddPayout(newRecord, newTxn);
    setLastSuccess(`${formatInr(numericAmount)} credited to ${beneficiary} (${utr})`);
  };

  const filteredPayouts = payouts.filter((item) => {
    const matchesFilter = filter === 'All' || item.status === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.beneficiary.toLowerCase().includes(q) ||
      item.utr.toLowerCase().includes(q) ||
      item.ifscOrVpa.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex-1">
      {/* Navy Payouts Header + Instant Transfer Console */}
      <section className="bg-brand-navy text-brand-on-navy py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy-elevated border border-brand-navy-border text-brand-saffron w-fit">
              <Zap className="w-4 h-4 shrink-0" />
              <span className="font-label text-[11px] font-semibold">24x7x365 Connected Banking • IMPS / NEFT / RTGS</span>
            </span>

            <h1 className="font-headline text-[32px] leading-[38px] lg:text-[44px] lg:leading-[52px] font-extrabold tracking-[-0.8px] text-brand-on-navy text-balance">
              Disburse vendor &amp; salary payouts in <span className="text-brand-saffron">under 2 seconds</span>
            </h1>

            <p className="font-body text-[17px] leading-[26px] text-brand-on-navy-muted max-w-prose">
              Automate marketplace splits, instant refunds, and GST-deducted contractor payouts via REST API or CSV batch upload—even on bank holidays.
            </p>

            {/* Split Settlement Calculator */}
            <div className="bg-brand-navy-card border border-brand-navy-border rounded-xl p-6 flex flex-col gap-4 mt-2">
              <h2 className="font-headline text-[18px] font-bold text-brand-on-navy">
                Marketplace Split Calculator
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-brand-on-navy-muted">
                    Gross Order Value (INR)
                  </span>
                  <input
                    type="number"
                    min={100}
                    value={orderValue}
                    onChange={(e) => setOrderValue(Math.max(0, Number(e.target.value) || 0))}
                    className="px-3.5 py-2.5 rounded-md bg-brand-navy border border-brand-navy-border text-[14px] text-brand-on-navy font-mono tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-brand-on-navy-muted">
                    Marketplace Commission ({commissionPct}%)
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    value={commissionPct}
                    onChange={(e) => setCommissionPct(Number(e.target.value))}
                    className="mt-2 accent-brand-emerald cursor-pointer"
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-brand-navy-border">
                <div>
                  <p className="font-body text-[12px] text-brand-on-navy-muted">Vendor Instant Split</p>
                  <p className="font-headline text-[20px] font-bold text-brand-emerald tabular-nums">
                    {formatInr(vendorShare)}
                  </p>
                </div>
                <div>
                  <p className="font-body text-[12px] text-brand-on-navy-muted">Platform Commission</p>
                  <p className="font-headline text-[20px] font-bold text-brand-saffron tabular-nums">
                    {formatInr(platformFee)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Dispatch Single Payout Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleDispatch}
              className="bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-xl p-6 lg:p-8 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                <div>
                  <p className="font-label text-[11px] font-semibold text-light-secondary uppercase tracking-wider">
                    Live Payout Console
                  </p>
                  <h2 className="font-headline text-[20px] font-bold text-light-on-surface mt-0.5">
                    Initiate Instant Bank Transfer
                  </h2>
                </div>
                <span className="font-mono text-[12px] font-semibold text-light-primary tabular-nums">
                  Escrow Bal: ₹18,40,000
                </span>
              </div>

              {formError && (
                <div className="p-3 rounded-md bg-light-error-container text-light-error text-[13px] font-medium">
                  {formError}
                </div>
              )}

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">Beneficiary Name</span>
                <input
                  type="text"
                  value={beneficiary}
                  onChange={(e) => setBeneficiary(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] text-light-on-surface"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  IFSC + Account Number or UPI VPA
                </span>
                <input
                  type="text"
                  value={ifscOrVpa}
                  onChange={(e) => setIfscOrVpa(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] text-light-on-surface font-mono"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">Amount (INR)</span>
                  <input
                    type="number"
                    min={1}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] text-light-on-surface font-mono tabular-nums"
                  />
                </label>

                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">Transfer Rail</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['IMPS', 'NEFT', 'RTGS', 'UPI'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={`py-2.5 rounded-md font-label text-[12px] font-semibold border cursor-pointer ${
                          mode === m
                            ? 'bg-brand-navy text-brand-on-navy border-brand-navy'
                            : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.99] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span className="font-label text-[14px] font-semibold">
                  Execute {mode} Payout Now
                </span>
              </button>

              {lastSuccess && (
                <div className="p-3.5 rounded-lg bg-light-surface-variant border border-light-outline-variant flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                  <p className="font-body text-[13px] font-medium text-light-on-surface">{lastSuccess}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Live Payout Ledger Table */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-[26px] font-bold text-light-on-surface">Live Payout Ledger</h2>
              <p className="font-body text-[14px] text-light-on-surface-variant">
                Real-time UTR tracking and beneficiary reconciliation across IMPS, NEFT, RTGS, and UPI.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search beneficiary or UTR..."
                  className="pl-9 pr-3.5 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] text-light-on-surface w-60"
                />
              </div>

              <div className="inline-flex p-1 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                {(['All', 'Settled', 'Processing'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1.5 rounded-sm font-label text-[12px] font-semibold cursor-pointer ${
                      filter === tab
                        ? 'bg-light-surface-container-lowest text-light-on-surface'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                  <th className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Beneficiary
                  </th>
                  <th className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Destination
                  </th>
                  <th className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Mode
                  </th>
                  <th className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface-variant">
                    UTR Reference
                  </th>
                  <th className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Status
                  </th>
                  <th className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface-variant text-right">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-[14px]">
                {filteredPayouts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 px-5 text-center text-light-on-surface-variant">
                      No payouts match your current search filter.
                    </td>
                  </tr>
                ) : (
                  filteredPayouts.map((row) => (
                    <tr key={row.id} className="hover:bg-light-surface-container-low/60">
                      <td className="py-3.5 px-5">
                        <p className="font-semibold text-light-on-surface">{row.beneficiary}</p>
                        <p className="font-body text-[12px] text-light-on-surface-variant">{row.createdAt}</p>
                      </td>
                      <td className="py-3.5 px-5 font-mono text-[13px] text-light-on-surface-variant">
                        {row.ifscOrVpa}
                      </td>
                      <td className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface">
                        {row.mode}
                      </td>
                      <td className="py-3.5 px-5 font-mono text-[13px] text-light-on-surface tabular-nums">
                        {row.utr}
                      </td>
                      <td className="py-3.5 px-5">
                        <span
                          className={`font-label text-[12px] font-semibold ${
                            row.status === 'Settled' ? 'text-success' : 'text-warning'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono font-semibold text-light-on-surface tabular-nums">
                        {formatInr(row.amountInr)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
