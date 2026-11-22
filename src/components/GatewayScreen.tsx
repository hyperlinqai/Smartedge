import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Landmark,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { formatInr } from '../data/mockData';
import { PortalTab, ScreenId, TransactionItem } from '../types';

interface GatewayScreenProps {
  onAddTransaction: (txn: TransactionItem) => void;
  onNavigate: (screen: ScreenId, portalTab?: PortalTab) => void;
}

const ROUTING_NODES = [
  { name: 'NPCI Direct UPI Switch', success: '99.96%', latency: '180 ms', status: 'Primary Active' },
  { name: 'HDFC Acquirer Gateway', success: '99.82%', latency: '240 ms', status: 'Primary Active' },
  { name: 'ICICI Rupay & Card Rail', success: '99.74%', latency: '290 ms', status: 'Hot Standby' },
  { name: 'Axis NetBanking Mesh', success: '99.61%', latency: '320 ms', status: 'Primary Active' },
];

export default function GatewayScreen({ onAddTransaction, onNavigate }: GatewayScreenProps) {
  const [amount, setAmount] = useState<string>('2499');
  const [merchantName, setMerchantName] = useState<string>('Indiranagar Roastery');
  const [selectedRail, setSelectedRail] = useState<'UPI Intent' | 'RuPay Credit' | 'Card Token'>('UPI Intent');
  const [customerRef, setCustomerRef] = useState<string>('arjun.nair@okaxis');
  const [simulating, setSimulating] = useState(false);
  const [receiptUtr, setReceiptUtr] = useState<string | null>(null);

  const numericAmount = Math.max(1, Number(amount) || 0);

  const handleSimulateCheckout = () => {
    setSimulating(true);
    setReceiptUtr(null);
    setTimeout(() => {
      const utr = `4326${Math.floor(10000000 + Math.random() * 89999999)}`;
      onAddTransaction({
        id: `TXN-${Math.floor(9100 + Math.random() * 899)}`,
        utr,
        customerOrVendor: `${merchantName} • ${customerRef}`,
        rail: selectedRail,
        amountInr: numericAmount,
        status: 'Settled',
        timestamp: 'Just now',
        bank: selectedRail === 'UPI Intent' ? 'HDFC Bank' : 'Axis Bank',
      });
      setReceiptUtr(utr);
      setSimulating(false);
    }, 650);
  };

  return (
    <div className="flex-1">
      {/* Navy Product Header + Interactive Checkout Simulator */}
      <section className="bg-brand-navy text-brand-on-navy py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy-elevated border border-brand-navy-border text-brand-emerald w-fit">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="font-label text-[11px] font-semibold">Direct NPCI Switch • 0% UPI MDR</span>
            </span>

            <h1 className="font-headline text-[32px] leading-[38px] lg:text-[44px] lg:leading-[52px] font-extrabold tracking-[-0.8px] text-brand-on-navy text-balance">
              High-conversion checkout built for <span className="text-brand-emerald">UPI &amp; RuPay</span>
            </h1>

            <p className="font-body text-[17px] leading-[26px] text-brand-on-navy-muted max-w-prose">
              Configure payment modes, test dynamic QR &amp; RuPay Credit on UPI flows, and inspect smart bank failover routing in real time.
            </p>

            {/* Builder Controls */}
            <div className="bg-brand-navy-card border border-brand-navy-border rounded-xl p-6 flex flex-col gap-4 mt-2">
              <h2 className="font-headline text-[18px] font-bold text-brand-on-navy">Checkout Sandbox Configurator</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-brand-on-navy-muted">Merchant Label</span>
                  <input
                    type="text"
                    value={merchantName}
                    onChange={(e) => setMerchantName(e.target.value)}
                    className="px-3.5 py-2.5 rounded-md bg-brand-navy border border-brand-navy-border text-[14px] text-brand-on-navy focus:outline-2 focus:outline-brand-emerald"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-brand-on-navy-muted">Amount (INR)</span>
                  <input
                    type="number"
                    min={1}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="px-3.5 py-2.5 rounded-md bg-brand-navy border border-brand-navy-border text-[14px] text-brand-on-navy font-mono tabular-nums focus:outline-2 focus:outline-brand-emerald"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-brand-on-navy-muted">
                  Customer VPA / Card Suffix
                </span>
                <input
                  type="text"
                  value={customerRef}
                  onChange={(e) => setCustomerRef(e.target.value)}
                  className="px-3.5 py-2.5 rounded-md bg-brand-navy border border-brand-navy-border text-[14px] text-brand-on-navy font-mono focus:outline-2 focus:outline-brand-emerald"
                />
              </label>

              <div className="flex flex-col gap-2">
                <span className="font-label text-[12px] font-semibold text-brand-on-navy-muted">
                  Select Active Checkout Rail
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['UPI Intent', 'RuPay Credit', 'Card Token'] as const).map((rail) => {
                    const active = selectedRail === rail;
                    return (
                      <button
                        key={rail}
                        type="button"
                        onClick={() => setSelectedRail(rail)}
                        className={`px-3 py-2 rounded-md font-label text-[12px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-brand-emerald text-brand-navy border-brand-emerald'
                            : 'bg-brand-navy text-brand-on-navy-muted border-brand-navy-border hover:text-brand-on-navy'
                        }`}
                      >
                        {rail}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Live Checkout Widget Preview */}
          <div className="lg:col-span-6">
            <div className="bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-xl p-6 lg:p-8 flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                <div>
                  <p className="font-label text-[11px] font-semibold text-light-primary uppercase tracking-wider">
                    BizIndiapay Checkout
                  </p>
                  <h2 className="font-headline text-[20px] font-bold text-light-on-surface mt-0.5">
                    {merchantName || 'Merchant Store'}
                  </h2>
                </div>
                <div className="text-right">
                  <p className="font-body text-[12px] text-light-on-surface-variant">Payable Total</p>
                  <p className="font-headline text-[24px] font-extrabold text-light-on-surface tabular-nums">
                    {formatInr(numericAmount)}
                  </p>
                </div>
              </div>

              {selectedRail === 'UPI Intent' && (
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-5 flex items-center gap-5">
                  <div className="w-24 h-24 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0">
                    <QrCode className="w-16 h-16 text-brand-navy" />
                  </div>
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <span className="font-label text-[12px] font-semibold text-light-primary">
                      Dynamic UPI QR &amp; App Intent
                    </span>
                    <p className="font-body text-[13px] text-light-on-surface-variant">
                      Scan with GPay, PhonePe, Paytm, or BHIM. Zero MDR applied.
                    </p>
                    <p className="font-mono text-[12px] text-light-on-surface truncate">VPA: {customerRef}</p>
                  </div>
                </div>
              )}

              {selectedRail === 'RuPay Credit' && (
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-label text-[13px] font-semibold text-light-secondary">
                      <Smartphone className="w-4 h-4" />
                      RuPay Credit Card linked to UPI
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-light-on-surface">45-day credit</span>
                  </div>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    Accept high-ticket orders from 60M+ RuPay Credit users directly inside any UPI app with OTP-free PIN flow.
                  </p>
                </div>
              )}

              {selectedRail === 'Card Token' && (
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-label text-[13px] font-semibold text-light-primary">
                      <CreditCard className="w-4 h-4" />
                      RBI Network Tokenized Card
                    </span>
                    <span className="font-mono text-[12px] text-success">Native 3DS 2.0</span>
                  </div>
                  <div className="p-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between">
                    <span className="font-mono text-[14px] text-light-on-surface tabular-nums">
                      4532 •••• •••• 8841
                    </span>
                    <span className="font-label text-[11px] font-semibold text-light-primary">HDFC Regalia</span>
                  </div>
                </div>
              )}

              <button
                type="button"
                disabled={simulating}
                onClick={handleSimulateCheckout}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
              >
                {simulating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span className="font-label text-[14px] font-semibold">Routing via NPCI Switch...</span>
                  </>
                ) : (
                  <>
                    <span className="font-label text-[14px] font-semibold">
                      Simulate {formatInr(numericAmount)} Payment
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {receiptUtr && (
                <div className="p-4 rounded-lg bg-light-surface-variant border border-light-outline-variant flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                    <div className="min-w-0">
                      <p className="font-label text-[13px] font-semibold text-light-on-surface">
                        Payment Captured &amp; Logged to Portal
                      </p>
                      <p className="font-mono text-[12px] text-light-on-surface-variant truncate">
                        UTR: {receiptUtr} • {selectedRail}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('portal', 'dashboard')}
                    className="font-label text-[12px] font-semibold text-light-primary hover:underline shrink-0 cursor-pointer"
                  >
                    View Ledger
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Smart Dynamic Routing Grid */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[28px] lg:text-[34px] font-bold text-light-on-surface">
                Smart Dynamic Bank Switch Routing
              </h2>
              <p className="font-body text-[15px] text-light-on-surface-variant mt-2 max-w-2xl">
                Automatic sub-second failover across sponsor banks prevents peak-hour drops during festive sales and IPL flash traffic.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portal', 'kyc')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-navy text-brand-on-navy font-label text-[13px] font-semibold hover:opacity-90 cursor-pointer w-fit"
            >
              <span>Activate Gateway KYC</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {ROUTING_NODES.map((node) => (
              <div
                key={node.name}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <Landmark className="w-5 h-5 text-light-primary" />
                  <span className="font-label text-[11px] font-semibold text-success">{node.status}</span>
                </div>
                <h3 className="font-headline text-[17px] font-bold text-light-on-surface">{node.name}</h3>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between text-[13px]">
                  <span className="font-body text-light-on-surface-variant">Success Rate</span>
                  <span className="font-mono font-semibold text-light-primary tabular-nums">{node.success}</span>
                </div>
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-body text-light-on-surface-variant">Avg Latency</span>
                  <span className="font-mono font-medium text-light-on-surface tabular-nums">{node.latency}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Pricing Table */}
      <section className="py-section bg-light-surface-container-low">
        <div className="max-w-5xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-6">
          <h2 className="font-headline text-[26px] font-bold text-light-on-surface">
            Transparent Indian Payment Pricing
          </h2>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                  <th className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Payment Instrument
                  </th>
                  <th className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Standard MDR
                  </th>
                  <th className="py-3.5 px-5 font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Settlement Cycle
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-[14px]">
                <tr>
                  <td className="py-3.5 px-5 font-medium text-light-on-surface">UPI Intent, QR &amp; RuPay Debit</td>
                  <td className="py-3.5 px-5 font-mono font-semibold text-light-primary tabular-nums">0.00%</td>
                  <td className="py-3.5 px-5 text-light-on-surface-variant">T+0 Instant / T+1</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-medium text-light-on-surface">RuPay Credit Card on UPI</td>
                  <td className="py-3.5 px-5 font-mono font-semibold text-light-on-surface tabular-nums">1.75%</td>
                  <td className="py-3.5 px-5 text-light-on-surface-variant">T+1 Bank Day</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-medium text-light-on-surface">Domestic Visa / Mastercard</td>
                  <td className="py-3.5 px-5 font-mono font-semibold text-light-on-surface tabular-nums">1.95%</td>
                  <td className="py-3.5 px-5 text-light-on-surface-variant">T+1 Bank Day</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-medium text-light-on-surface">NetBanking (58+ Indian Banks)</td>
                  <td className="py-3.5 px-5 font-mono font-semibold text-light-on-surface tabular-nums">1.40%</td>
                  <td className="py-3.5 px-5 text-light-on-surface-variant">T+1 Bank Day</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
