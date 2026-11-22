import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Landmark,
  Lock,
  LogOut,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { formatInr } from '../data/mockData';
import { PortalTab, ScreenId, TransactionItem } from '../types';

interface PortalScreenProps {
  activeTab: PortalTab;
  isLoggedIn: boolean;
  merchantBusinessName: string;
  availableBalance: number;
  transactions: TransactionItem[];
  onTabChange: (tab: PortalTab) => void;
  onLoginSuccess: (businessName: string) => void;
  onLogout: () => void;
  onSettleNow: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export default function PortalScreen({
  activeTab,
  isLoggedIn,
  merchantBusinessName,
  availableBalance,
  transactions,
  onTabChange,
  onLoginSuccess,
  onLogout,
  onSettleNow,
  onNavigate,
}: PortalScreenProps) {
  // Login state
  const [loginEmail, setLoginEmail] = useState('finance@indiranagarroastery.in');
  const [loginPassword, setLoginPassword] = useState('••••••••••••');
  const [loginError, setLoginError] = useState('');

  // KYC Onboarding state
  const [kycBusiness, setKycBusiness] = useState('Kaveri Craft Foods Pvt Ltd');
  const [kycPan, setKycPan] = useState('AAACK4921M');
  const [kycGstin, setKycGstin] = useState('29AAACK4921M1Z5');
  const [kycIfsc, setKycIfsc] = useState('HDFC0000240');
  const [kycAccount, setKycAccount] = useState('50200048192014');
  const [kycError, setKycError] = useState('');
  const [pennyDropVerified, setPennyDropVerified] = useState(false);

  // Dashboard table state
  const [search, setSearch] = useState('');
  const [railFilter, setRailFilter] = useState<'All' | TransactionItem['rail']>('All');
  const [settlementNotice, setSettlementNotice] = useState<string | null>(null);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!loginEmail.includes('@') || !loginPassword.trim()) {
      setLoginError('Please enter your registered merchant email and password.');
      return;
    }
    setLoginError('');
    onLoginSuccess('Indiranagar Roastery Pvt Ltd');
  };

  const handleKycSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (kycPan.trim().length < 10 || kycIfsc.trim().length < 8 || kycAccount.trim().length < 8) {
      setKycError('Enter a valid 10-character PAN, bank IFSC code, and account number.');
      return;
    }
    setKycError('');
    setPennyDropVerified(true);
    setTimeout(() => {
      onLoginSuccess(kycBusiness.trim() || 'New Merchant Account');
    }, 800);
  };

  const handleInstantSettle = () => {
    if (availableBalance <= 0) return;
    const settledAmount = availableBalance;
    onSettleNow();
    setSettlementNotice(
      `${formatInr(settledAmount)} credited to HDFC Bank (••••8819) via IMPS in 1.6s.`
    );
  };

  const handleDownloadCsv = () => {
    const header = 'ID,UTR,Counterparty,Rail,Amount(INR),Status,Bank,Timestamp\n';
    const rows = transactions
      .map(
        (t) =>
          `${t.id},${t.utr},"${t.customerOrVendor}",${t.rail},${t.amountInr},${t.status},${t.bank},${t.timestamp}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bizindiapay-settlement-ledger.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredTxns = transactions.filter((t) => {
    const matchesRail = railFilter === 'All' || t.rail === railFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      t.customerOrVendor.toLowerCase().includes(q) ||
      t.utr.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q);
    return matchesRail && matchesSearch;
  });

  const totalVolume = transactions.reduce((sum, t) => sum + t.amountInr, 0);

  if (isLoggedIn && activeTab === 'dashboard') {
    return (
      <div className="flex-1 bg-light-surface">
        {/* Merchant Workspace Top Band */}
        <section className="bg-brand-navy text-brand-on-navy py-8 border-b border-brand-navy-border">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="font-label text-[12px] font-semibold text-brand-emerald uppercase tracking-wider">
                Live Merchant Portal • MID: BIP_IND_90421
              </p>
              <h1 className="font-headline text-[26px] lg:text-[32px] font-extrabold text-brand-on-navy mt-1">
                {merchantBusinessName}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleInstantSettle}
                disabled={availableBalance <= 0}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-emerald text-brand-navy font-label text-[13px] font-semibold hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                <Landmark className="w-4 h-4" />
                <span>
                  {availableBalance > 0
                    ? `Settle ${formatInr(availableBalance)} (T+0)`
                    : 'All Funds Settled'}
                </span>
              </button>

              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand-navy-elevated border border-brand-navy-border text-brand-on-navy-muted hover:text-brand-on-navy font-label text-[13px] font-semibold cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </section>

        <section className="py-8 lg:py-10">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-6">
            {settlementNotice && (
              <div className="p-4 rounded-lg bg-light-surface-variant border border-light-outline-variant flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                  <p className="font-body text-[14px] font-medium text-light-on-surface">{settlementNotice}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSettlementNotice(null)}
                  className="font-label text-[12px] font-semibold text-light-primary cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5">
                <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                  Settled &amp; Logged Volume
                </p>
                <p className="font-headline text-[26px] font-extrabold text-light-on-surface tabular-nums mt-2">
                  {formatInr(totalVolume)}
                </p>
                <p className="font-body text-[12px] text-success mt-1">{transactions.length} transactions today</p>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5">
                <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                  Available for T+0 Settlement
                </p>
                <p className="font-headline text-[26px] font-extrabold text-light-primary tabular-nums mt-2">
                  {formatInr(availableBalance)}
                </p>
                <p className="font-body text-[12px] text-light-on-surface-variant mt-1">
                  HDFC Bank ••••8819 linked
                </p>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5">
                <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                  NPCI Switch Success Rate
                </p>
                <p className="font-headline text-[26px] font-extrabold text-light-on-surface tabular-nums mt-2">
                  99.95%
                </p>
                <p className="font-body text-[12px] text-light-on-surface-variant mt-1">0% MDR on UPI Intent</p>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Quick Action
                  </p>
                  <p className="font-body text-[13px] text-light-on-surface mt-1.5">
                    Test live UPI checkout or dispatch a 24x7 IMPS payout.
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('gateway')}
                    className="font-label text-[12px] font-semibold text-light-primary hover:underline cursor-pointer"
                  >
                    + Test Checkout
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('payouts')}
                    className="font-label text-[12px] font-semibold text-light-secondary hover:underline cursor-pointer"
                  >
                    + New Payout
                  </button>
                </div>
              </div>
            </div>

            {/* Transaction & Settlement Ledger */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 lg:p-6 flex flex-col gap-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h2 className="font-headline text-[20px] font-bold text-light-on-surface">
                    Unified Collection &amp; Payout Ledger
                  </h2>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    Transactions simulated in Payment Gateway, BizPayouts, or BBPS appear here immediately.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Filter by UTR or party..."
                      className="pl-9 pr-3.5 py-2 rounded-md border border-light-outline-variant bg-light-surface text-[13px] w-56"
                    />
                  </div>

                  <select
                    value={railFilter}
                    onChange={(e) => setRailFilter(e.target.value as 'All' | TransactionItem['rail'])}
                    className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface text-[13px] font-medium"
                  >
                    <option value="All">All Rails</option>
                    <option value="UPI Intent">UPI Intent</option>
                    <option value="RuPay Credit">RuPay Credit</option>
                    <option value="Card Token">Card Token</option>
                    <option value="IMPS Payout">IMPS Payout</option>
                    <option value="BBPS">BBPS</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low font-label text-[12px] font-semibold text-light-on-surface hover:border-light-primary cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download CSV</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                      <th className="py-3 px-4 font-label text-[12px] font-semibold text-light-on-surface-variant">
                        Txn ID
                      </th>
                      <th className="py-3 px-4 font-label text-[12px] font-semibold text-light-on-surface-variant">
                        Customer / Vendor
                      </th>
                      <th className="py-3 px-4 font-label text-[12px] font-semibold text-light-on-surface-variant">
                        Rail
                      </th>
                      <th className="py-3 px-4 font-label text-[12px] font-semibold text-light-on-surface-variant">
                        UTR
                      </th>
                      <th className="py-3 px-4 font-label text-[12px] font-semibold text-light-on-surface-variant">
                        Status
                      </th>
                      <th className="py-3 px-4 font-label text-[12px] font-semibold text-light-on-surface-variant text-right">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant text-[14px]">
                    {filteredTxns.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 px-4 text-center text-light-on-surface-variant">
                          No matching transactions found.
                        </td>
                      </tr>
                    ) : (
                      filteredTxns.map((txn) => (
                        <tr key={txn.id} className="hover:bg-light-surface-container-low/50">
                          <td className="py-3 px-4 font-mono text-[13px] font-medium text-light-on-surface">
                            {txn.id}
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-medium text-light-on-surface">{txn.customerOrVendor}</p>
                            <p className="font-body text-[12px] text-light-on-surface-variant">
                              {txn.bank} • {txn.timestamp}
                            </p>
                          </td>
                          <td className="py-3 px-4 font-label text-[12px] font-semibold text-light-on-surface">
                            {txn.rail}
                          </td>
                          <td className="py-3 px-4 font-mono text-[13px] text-light-on-surface-variant tabular-nums">
                            {txn.utr}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`font-label text-[12px] font-semibold ${
                                txn.status === 'Settled' ? 'text-success' : 'text-warning'
                              }`}
                            >
                              {txn.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-mono font-semibold text-light-on-surface tabular-nums">
                            {formatInr(txn.amountInr)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-brand-navy text-brand-on-navy py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy-elevated border border-brand-navy-border text-brand-emerald w-fit">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span className="font-label text-[11px] font-semibold">RBI Compliant • Paperless Onboarding</span>
          </span>

          <h1 className="font-headline text-[30px] lg:text-[40px] leading-tight font-extrabold text-brand-on-navy">
            {activeTab === 'kyc'
              ? 'Activate your merchant account in 15 minutes'
              : 'Sign in to your BizIndiapay Merchant Portal'}
          </h1>

          <p className="font-body text-[16px] leading-[24px] text-brand-on-navy-muted">
            {activeTab === 'kyc'
              ? 'Instant PAN, GSTIN, and bank penny-drop verification with zero setup fees or annual maintenance charges.'
              : 'Access real-time UPI collections, T+0 instant bank settlements, 24x7 vendor payouts, and GST reports.'}
          </p>

          <div className="inline-flex p-1 rounded-full bg-brand-navy-elevated border border-brand-navy-border w-fit">
            <button
              type="button"
              onClick={() => onTabChange('kyc')}
              className={`px-4 py-2 rounded-full font-label text-[13px] font-semibold cursor-pointer ${
                activeTab === 'kyc'
                  ? 'bg-brand-emerald text-brand-navy'
                  : 'text-brand-on-navy-muted hover:text-brand-on-navy'
              }`}
            >
              15-Min KYC Signup
            </button>
            <button
              type="button"
              onClick={() => onTabChange('login')}
              className={`px-4 py-2 rounded-full font-label text-[13px] font-semibold cursor-pointer ${
                activeTab === 'login'
                  ? 'bg-brand-emerald text-brand-navy'
                  : 'text-brand-on-navy-muted hover:text-brand-on-navy'
              }`}
            >
              Merchant Login
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-xl p-6 lg:p-8">
          {activeTab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                <h2 className="font-headline text-[20px] font-bold text-light-on-surface">Merchant Login</h2>
                <Lock className="w-4 h-4 text-light-primary" />
              </div>

              {loginError && (
                <div className="p-3 rounded-md bg-light-error-container text-light-error text-[13px] font-medium">
                  {loginError}
                </div>
              )}

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">Merchant Email</span>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">Password</span>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px]"
                />
              </label>

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container cursor-pointer"
              >
                <span>Open Live Merchant Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleKycSubmit} className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                <h2 className="font-headline text-[20px] font-bold text-light-on-surface">
                  Paperless KYC &amp; Penny-Drop Setup
                </h2>
                <span className="font-mono text-[12px] font-semibold text-light-primary">0% Setup Fee</span>
              </div>

              {kycError && (
                <div className="p-3 rounded-md bg-light-error-container text-light-error text-[13px] font-medium">
                  {kycError}
                </div>
              )}

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  Registered Business Name
                </span>
                <input
                  type="text"
                  value={kycBusiness}
                  onChange={(e) => setKycBusiness(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">Business PAN</span>
                  <input
                    type="text"
                    value={kycPan}
                    onChange={(e) => setKycPan(e.target.value.toUpperCase())}
                    className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] font-mono uppercase"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">GSTIN (Optional)</span>
                  <input
                    type="text"
                    value={kycGstin}
                    onChange={(e) => setKycGstin(e.target.value.toUpperCase())}
                    className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] font-mono uppercase"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">Bank IFSC</span>
                  <input
                    type="text"
                    value={kycIfsc}
                    onChange={(e) => setKycIfsc(e.target.value.toUpperCase())}
                    className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] font-mono uppercase"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-light-on-surface">
                    Settlement Account Number
                  </span>
                  <input
                    type="text"
                    value={kycAccount}
                    onChange={(e) => setKycAccount(e.target.value)}
                    className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] font-mono tabular-nums"
                  />
                </label>
              </div>

              {pennyDropVerified && (
                <div className="p-3 rounded-md bg-light-surface-variant text-success text-[13px] font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>₹1.00 Penny-Drop Verified! Provisioning Merchant Dashboard...</span>
                </div>
              )}

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container cursor-pointer"
              >
                <span>Verify Bank &amp; Launch Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
