import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Landmark,
  QrCode,
  ShieldCheck,
  Smartphone,
  Store,
  Volume2,
  Zap,
} from 'lucide-react';
import { SDK_SNIPPETS, formatInr } from '../data/mockData';
import { PaymentRail, PortalTab, ScreenId } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: ScreenId, portalTab?: PortalTab) => void;
  onOpenDemo: () => void;
}

export default function HomeScreen({ onNavigate, onOpenDemo }: HomeScreenProps) {
  const [heroRail, setHeroRail] = useState<PaymentRail>('upi');
  const [sdkLang, setSdkLang] = useState<'node' | 'python' | 'curl'>('node');
  const [copied, setCopied] = useState(false);
  const [settlementBatch, setSettlementBatch] = useState({
    batchId: 'BIP-9042',
    amount: 284500,
    bank: 'HDFC Bank',
    seconds: '1.8s',
  });

  const handleCopySdk = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SDK_SNIPPETS[sdkLang]).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSimulateRailPing = (rail: PaymentRail) => {
    setHeroRail(rail);
    const additions: Record<PaymentRail, { amount: number; bank: string; seconds: string }> = {
      upi: { amount: 18450, bank: 'HDFC Bank', seconds: '1.4s' },
      cards: { amount: 24990, bank: 'Axis Bank', seconds: '1.9s' },
      payout: { amount: 124000, bank: 'ICICI Bank', seconds: '1.2s' },
    };
    const nextNum = 9043 + Math.floor(Math.random() * 80);
    setSettlementBatch((prev) => ({
      batchId: `BIP-${nextNum}`,
      amount: prev.amount + additions[rail].amount,
      bank: additions[rail].bank,
      seconds: additions[rail].seconds,
    }));
  };

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="bg-brand-navy text-brand-on-navy pt-12 pb-16 lg:pt-16 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy-elevated border border-brand-navy-border text-brand-saffron w-fit">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-[11px] leading-[14px] font-semibold tracking-wide">
                Built for Bharat • NPCI UPI 2.0 &amp; RBI Compliant
              </span>
            </span>

            <h1 className="font-headline text-[32px] leading-[38px] lg:text-[56px] lg:leading-[64px] font-extrabold tracking-[-0.6px] lg:tracking-[-1.2px] text-brand-on-navy text-balance">
              Powering India&apos;s fastest <span className="text-brand-emerald">payments</span> and{' '}
              <span className="text-brand-saffron">payouts</span>
            </h1>

            <p className="font-body text-[18px] leading-[28px] text-brand-on-navy-muted max-w-prose text-pretty">
              Accept UPI, RuPay Credit, cards, and netbanking with 99.95% success rates—and settle bulk vendor or salary payouts 24x7 via IMPS, NEFT, and RTGS.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <button
                type="button"
                onClick={() => onNavigate('portal', 'kyc')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-emerald text-brand-navy hover:opacity-90 active:scale-95 transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald cursor-pointer"
              >
                <span className="font-label text-[14px] leading-5 font-semibold whitespace-nowrap">
                  Start Accepting Payments
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-navy-elevated text-brand-on-navy border border-brand-navy-border hover:border-brand-emerald active:scale-95 transition-transform duration-150 cursor-pointer"
              >
                <span className="font-label text-[14px] leading-5 font-semibold whitespace-nowrap">
                  Book Live Demo
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pt-6 border-t border-brand-navy-border">
              <div>
                <p className="font-headline text-[28px] leading-[36px] font-bold text-brand-emerald tabular-nums">
                  ₹4,500+ Cr
                </p>
                <p className="font-body text-[13px] leading-[18px] text-brand-on-navy-muted">
                  Annualized TPV settled
                </p>
              </div>
              <div>
                <p className="font-headline text-[28px] leading-[36px] font-bold text-brand-on-navy tabular-nums">
                  99.95%
                </p>
                <p className="font-body text-[13px] leading-[18px] text-brand-on-navy-muted">
                  UPI &amp; gateway uptime
                </p>
              </div>
              <div>
                <p className="font-headline text-[28px] leading-[36px] font-bold text-brand-saffron tabular-nums">
                  1.2M+
                </p>
                <p className="font-body text-[13px] leading-[18px] text-brand-on-navy-muted">
                  Indian merchants &amp; SMEs
                </p>
              </div>
            </div>
          </div>

          {/* Animated Live Payment Motion Graphic Widget */}
          <div className="lg:col-span-5 relative flex flex-col gap-gutter-md">
            <div className="bg-brand-navy-card border border-brand-navy-border rounded-xl p-6 flex flex-col gap-5 relative">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    role="status"
                    aria-label="Live settlement rail active"
                    className="inline-block w-2.5 h-2.5 rounded-full bg-brand-emerald shrink-0"
                  />
                  <span className="font-label text-[12px] leading-4 font-semibold text-brand-on-navy">
                    Live Simulator
                  </span>
                </div>
                <span className="font-mono text-[12px] font-medium text-brand-emerald tabular-nums shrink-0">
                  0% MDR on UPI
                </span>
              </div>

              {/* Interactive Rail Switcher */}
              <div
                className="grid grid-cols-3 gap-2 p-1 rounded-md bg-brand-navy border border-brand-navy-border"
                role="tablist"
                aria-label="Checkout rail"
              >
                {(
                  [
                    { id: 'upi', label: 'UPI QR' },
                    { id: 'cards', label: 'Cards' },
                    { id: 'payout', label: 'Payouts' },
                  ] as const
                ).map((rail) => {
                  const active = heroRail === rail.id;
                  return (
                    <button
                      key={rail.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSimulateRailPing(rail.id)}
                      className={`px-2 py-2 rounded-sm font-label text-[11px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-brand-emerald text-brand-navy'
                          : 'text-brand-on-navy-muted hover:text-brand-on-navy'
                      }`}
                    >
                      {rail.label}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Rail Panels */}
              {heroRail === 'upi' && (
                <div className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-5 flex items-center gap-5">
                  <div className="relative w-28 h-28 shrink-0 rounded-md bg-light-surface-container-low border border-light-outline-variant p-2.5 flex items-center justify-center overflow-hidden">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-brand-navy" aria-hidden="true">
                      <rect x="6" y="6" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                      <rect x="14" y="14" width="12" height="12" rx="2" fill="currentColor" />
                      <rect x="66" y="6" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                      <rect x="74" y="14" width="12" height="12" rx="2" fill="currentColor" />
                      <rect x="6" y="66" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                      <rect x="14" y="74" width="12" height="12" rx="2" fill="currentColor" />
                      <rect x="44" y="10" width="8" height="8" fill="currentColor" />
                      <rect x="44" y="26" width="12" height="8" fill="currentColor" />
                      <rect x="10" y="44" width="12" height="8" fill="currentColor" />
                      <rect x="30" y="44" width="14" height="14" rx="3" fill="#008744" />
                      <rect x="52" y="44" width="10" height="8" fill="currentColor" />
                      <rect x="70" y="44" width="20" height="8" fill="currentColor" />
                      <rect x="44" y="66" width="12" height="12" fill="currentColor" />
                      <rect x="66" y="66" width="12" height="12" fill="#FF8C00" />
                      <rect x="82" y="82" width="12" height="12" fill="currentColor" />
                      <rect x="66" y="84" width="10" height="10" fill="currentColor" />
                    </svg>
                    <div className="animate-scan absolute inset-x-1 top-1 h-0.5 bg-brand-emerald" />
                  </div>
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <span className="font-label text-[11px] font-semibold text-light-primary uppercase tracking-wider">
                      Instant UPI Intent
                    </span>
                    <p className="font-headline text-[22px] leading-[28px] font-bold text-light-on-surface tabular-nums">
                      ₹18,450.00
                    </p>
                    <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                      PhonePe, GPay, Paytm, BHIM
                    </p>
                    <span className="font-mono text-[12px] font-medium text-light-on-surface-variant">
                      bizindiapay@okaxis
                    </span>
                  </div>
                </div>
              )}

              {heroRail === 'cards' && (
                <div className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-[11px] font-semibold text-light-primary">
                      Tokenized RuPay / Visa / MC
                    </span>
                    <span className="font-mono text-[12px] font-medium text-light-on-surface tabular-nums">
                      ₹24,990.00
                    </span>
                  </div>
                  <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
                    <span className="font-mono text-[14px] font-medium text-light-on-surface tabular-nums">
                      4532 •••• •••• 8841
                    </span>
                    <span className="font-label text-[11px] font-semibold text-success">OTP-less 1-Tap</span>
                  </div>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    RBI-compliant card tokenization with 3DS 2.0 native checkout.
                  </p>
                </div>
              )}

              {heroRail === 'payout' && (
                <div className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-[11px] font-semibold text-light-secondary">
                      24x7 IMPS Vendor Payout
                    </span>
                    <span className="font-mono text-[12px] font-medium text-success tabular-nums">
                      UTR: 43261984721
                    </span>
                  </div>
                  <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
                    <span className="font-body text-[15px] text-light-on-surface">Kaveri Textiles Pvt Ltd</span>
                    <span className="font-headline text-[20px] font-bold text-light-primary tabular-nums">
                      ₹1,24,000
                    </span>
                  </div>
                  <p className="font-body text-[13px] text-light-on-surface-variant">
                    Credited in 1.4 seconds via connected banking API.
                  </p>
                </div>
              )}

              {/* Animated SVG Flow Line */}
              <div className="flex items-center justify-between px-2 pt-1">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-brand-emerald" aria-hidden="true" />
                  <span className="font-label text-[11px] font-semibold text-brand-on-navy-muted">Customer</span>
                </div>
                <svg className="w-28 sm:w-36 h-4" viewBox="0 0 144 16" aria-hidden="true">
                  <line x1="0" y1="8" x2="144" y2="8" stroke="#253144" strokeWidth="2" />
                  <line x1="0" y1="8" x2="144" y2="8" stroke="#00D65B" strokeWidth="2" className="animate-dash" />
                </svg>
                <div className="flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-brand-saffron" aria-hidden="true" />
                  <span className="font-label text-[11px] font-semibold text-brand-on-navy">T+0 Bank Credit</span>
                </div>
              </div>
            </div>

            {/* Floating Settlement Card */}
            <div className="animate-float bg-brand-navy-elevated border border-brand-navy-border rounded-lg px-4 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-brand-navy-card flex items-center justify-center text-brand-emerald shrink-0">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-label text-[12px] font-semibold text-brand-on-navy truncate">
                    Settlement Credited • {settlementBatch.bank}
                  </p>
                  <p className="font-body text-[13px] text-brand-on-navy-muted">
                    Batch #{settlementBatch.batchId} settled in {settlementBatch.seconds}
                  </p>
                </div>
              </div>
              <span className="font-headline text-[18px] lg:text-[20px] font-bold text-brand-emerald tabular-nums shrink-0">
                +{formatInr(settlementBatch.amount)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Payment Rail Marquee */}
      <section
        className="bg-brand-navy-elevated border-y border-brand-navy-border py-4 overflow-hidden"
        aria-label="Supported Indian payment rails"
      >
        <div className="flex w-max animate-marquee gap-12 items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-12 shrink-0" aria-hidden={dup === 1}>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-emerald shrink-0" />
                <span className="font-label text-[14px] font-semibold text-brand-on-navy whitespace-nowrap">
                  NPCI UPI 2.0 &amp; AutoPay
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-saffron shrink-0" />
                <span className="font-label text-[14px] font-semibold text-brand-on-navy-muted whitespace-nowrap">
                  RuPay Credit on UPI
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-emerald shrink-0" />
                <span className="font-label text-[14px] font-semibold text-brand-on-navy whitespace-nowrap">
                  IMPS / NEFT / RTGS 24x7
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-saffron shrink-0" />
                <span className="font-label text-[14px] font-semibold text-brand-on-navy-muted whitespace-nowrap">
                  Bharat BillPay (BBPS)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-emerald shrink-0" />
                <span className="font-label text-[14px] font-semibold text-brand-on-navy whitespace-nowrap">
                  AEPS &amp; Micro-ATM
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-saffron shrink-0" />
                <span className="font-label text-[14px] font-semibold text-brand-on-navy-muted whitespace-nowrap">
                  Smart Soundbox • 11 Languages
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full-Stack Indian Payment Suite */}
      <section className="py-section lg:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant w-fit">
                <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                <span className="font-label text-[11px] font-semibold">Unified Fintech Stack</span>
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
                Everything Indian businesses need to collect, disburse, and reconcile
              </h2>
            </div>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant max-w-md">
              Built for high-volume D2C brands, SaaS platforms, NBFCs, and kirana retail networks across 28 states.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {[
              {
                title: 'UPI & Gateway',
                subtitle: '100+ payment modes',
                description:
                  'Direct NPCI UPI switch, RuPay Credit on UPI, EMI, and NetBanking with smart dynamic routing.',
                stat: '0% UPI MDR',
                statColor: 'text-light-primary',
                iconBg: 'text-light-primary',
                Icon: QrCode,
                screen: 'gateway' as ScreenId,
              },
              {
                title: 'BizPayouts 24x7',
                subtitle: 'IMPS, NEFT & RTGS',
                description:
                  'Bulk vendor payouts, marketplace split settlements, and instant refunds via API or CSV upload.',
                stat: '< 2s transfer',
                statColor: 'text-light-secondary',
                iconBg: 'text-light-secondary',
                Icon: Zap,
                screen: 'payouts' as ScreenId,
              },
              {
                title: 'Retail & BBPS',
                subtitle: 'AEPS, DMT & Bills',
                description:
                  'Empower local merchants with Aadhaar banking, Micro-ATM, FASTag, and Bharat BillPay services.',
                stat: '22,000+ billers',
                statColor: 'text-light-primary',
                iconBg: 'text-light-primary',
                Icon: Store,
                screen: 'retail' as ScreenId,
              },
              {
                title: 'Smart Soundbox',
                subtitle: '11 Indian languages',
                description:
                  'Instant voice payment alerts in Hindi, Tamil, Telugu, Marathi, Bengali, and Kannada with 4G SIM.',
                stat: '48hr battery',
                statColor: 'text-light-secondary',
                iconBg: 'text-light-secondary',
                Icon: Volume2,
                screen: 'retail' as ScreenId,
              },
            ].map((card) => {
              const CardIcon = card.Icon;
              return (
                <article
                  key={card.title}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform duration-200 h-full"
                >
                  <div className="flex flex-col gap-3">
                    <header className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-md bg-light-surface-container-low flex items-center justify-center shrink-0 ${card.iconBg}`}
                      >
                        <CardIcon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-headline text-[20px] leading-[26px] font-bold text-light-on-surface">
                          {card.title}
                        </h3>
                        <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                          {card.subtitle}
                        </p>
                      </div>
                    </header>
                    <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant text-pretty">
                      {card.description}
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
                    <span className={`font-mono text-[12px] font-medium tabular-nums ${card.statColor}`}>
                      {card.stat}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(card.screen)}
                      className="inline-flex items-center gap-1 font-label text-[14px] font-semibold text-light-primary hover:underline cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Real-World Merchant Showcase */}
      <section className="py-section bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="w-full h-72 lg:h-96 rounded-xl border border-light-outline-variant overflow-hidden">
              <img
                src="/assets/cafe-indiranagar.jpg"
                alt="Indian cafe owner accepting contactless UPI QR payment on a BizIndiapay Smart Soundbox"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-[24px] leading-[30px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
              From Indiranagar cafes to pan-India marketplaces
            </h2>
            <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant text-pretty">
              Whether you process 50 walk-in QR scans a day or 50,000 API checkouts an hour, BizIndiapay reconciles every rupee automatically with GST-ready settlement reports.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4">
                <p className="font-headline text-[20px] font-bold text-light-primary tabular-nums">15-Min KYC</p>
                <p className="font-body text-[13px] text-light-on-surface-variant mt-1">
                  Paperless PAN, GSTIN &amp; bank penny-drop verification
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4">
                <p className="font-headline text-[20px] font-bold text-light-secondary tabular-nums">T+0 Instant</p>
                <p className="font-body text-[13px] text-light-on-surface-variant mt-1">
                  On-demand settlements even on bank holidays
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grow With Us — Partner Network Tiers */}
      <section className="py-section lg:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-[12px] leading-4 font-semibold text-light-primary uppercase tracking-wider">
                Grow with us
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
                One network. Three ways to earn.
              </h2>
              <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant text-pretty">
                Join at the level that fits your ambition — and earn not just on your own transactions, but on the network you build beneath you.
              </p>
            </div>
          </div>

          {/* Commission Cascade Strip */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
              <span className="font-headline text-[18px] font-bold text-light-on-surface">Retailer</span>
              <ArrowRight className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-headline text-[18px] font-bold text-light-primary">Distributor</span>
              <ArrowRight className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
              <span className="font-headline text-[18px] font-bold text-light-secondary">Super Distributor</span>
            </div>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-2xl">
              Customers transact at the Retailer. Commission is shared upward — the Distributor and Super Distributor earn an override on every transaction in their network.
            </p>
          </div>

          {/* Three Tier Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {[
              {
                level: 'Level 01 · Entry',
                title: 'Retailer',
                description:
                  'The face of BizIndiapay in your locality — the shop or counter that serves customers directly.',
                features: [
                  'Offer every service to walk-in customers',
                  'Earn commission on each transaction',
                  'Instant settlement to your wallet',
                  'Free onboarding & same-day KYC',
                ],
                earnFrom: 'your own transactions',
                cta: 'Become a Retailer',
                featured: false,
              },
              {
                level: 'Level 02 · Growth',
                title: 'Distributor',
                description:
                  'Build and manage a network of retailers across your city, and earn from all of them.',
                features: [
                  'Onboard & manage your own retailers',
                  'Set retailer commission slabs',
                  'Override earnings on every retailer sale',
                  'Fund & monitor your network in real time',
                  'Dedicated relationship manager',
                ],
                earnFrom: 'your sales + your retailers',
                cta: 'Become a Distributor',
                featured: true,
              },
              {
                level: 'Level 03 · Scale',
                title: 'Super Distributor',
                description:
                  'Lead a region. Appoint distributors, expand across districts, and earn on the entire chain.',
                features: [
                  'Appoint & manage multiple distributors',
                  'Highest commission slabs on the platform',
                  'Override on your whole multi-tier network',
                  'Regional territory & branding support',
                  'Priority onboarding & API access',
                ],
                earnFrom: 'the entire network below you',
                cta: 'Become a Super Distributor',
                featured: false,
              },
            ].map((tier) => (
              <article
                key={tier.title}
                className={`rounded-xl p-6 lg:p-7 flex flex-col justify-between gap-6 border transition-transform duration-200 hover:-translate-y-1 h-full ${
                  tier.featured
                    ? 'bg-brand-navy text-brand-on-navy border-brand-navy-border'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                }`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <span
                      className={`font-label text-[12px] font-semibold ${
                        tier.featured ? 'text-brand-emerald' : 'text-light-primary'
                      }`}
                    >
                      {tier.level}
                    </span>
                    <h3
                      className={`font-headline text-[24px] leading-[30px] font-extrabold ${
                        tier.featured ? 'text-brand-on-navy' : 'text-light-on-surface'
                      }`}
                    >
                      {tier.title}
                    </h3>
                    <p
                      className={`font-body text-[14px] leading-[22px] ${
                        tier.featured ? 'text-brand-on-navy-muted' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {tier.description}
                    </p>
                  </div>

                  <ul
                    className={`flex flex-col gap-3 pt-4 border-t ${
                      tier.featured ? 'border-brand-navy-border' : 'border-light-outline-variant'
                    }`}
                  >
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            tier.featured ? 'text-brand-emerald' : 'text-light-primary'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`font-body text-[14px] leading-[20px] ${
                            tier.featured ? 'text-brand-on-navy' : 'text-light-on-surface'
                          }`}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`flex flex-col gap-4 pt-4 border-t ${
                    tier.featured ? 'border-brand-navy-border' : 'border-light-outline-variant'
                  }`}
                >
                  <p
                    className={`font-body text-[13px] leading-[18px] ${
                      tier.featured ? 'text-brand-on-navy-muted' : 'text-light-on-surface-variant'
                    }`}
                  >
                    You earn from:{' '}
                    <span
                      className={`font-semibold ${
                        tier.featured ? 'text-brand-saffron' : 'text-light-on-surface'
                      }`}
                    >
                      {tier.earnFrom}
                    </span>
                  </p>

                  <button
                    type="button"
                    onClick={() => onNavigate('portal', 'kyc')}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-label text-[14px] font-semibold active:scale-95 transition-transform duration-150 cursor-pointer ${
                      tier.featured
                        ? 'bg-brand-emerald text-brand-navy hover:opacity-90'
                        : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                    }`}
                  >
                    <span className="whitespace-nowrap">{tier.cta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Developer-First Integration Preview */}
      <section className="py-section lg:py-section-lg bg-brand-navy text-brand-on-navy">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <span className="font-label text-[12px] font-semibold text-brand-emerald uppercase tracking-wider">
              Developer-First APIs
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[-0.5px] text-brand-on-navy text-balance">
              Go live in under 30 minutes
            </h2>
            <p className="font-body text-[18px] leading-[28px] text-brand-on-navy-muted text-pretty">
              Clean REST APIs, idempotent webhooks, and drop-in SDKs for Web, Android, iOS, Flutter, and React Native.
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0" aria-hidden="true" />
                <span className="font-body text-[15px] text-brand-on-navy">
                  Sandbox keys with instant UPI intent simulation
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0" aria-hidden="true" />
                <span className="font-body text-[15px] text-brand-on-navy">
                  HMAC-SHA256 signed webhooks with auto-retry
                </span>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('developers')}
                className="inline-flex items-center gap-2 font-label text-[14px] font-semibold text-brand-emerald hover:underline cursor-pointer"
              >
                <span>Open Interactive API Sandbox</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-brand-navy-card border border-brand-navy-border rounded-xl p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-navy-border pb-3">
              <div role="tablist" aria-label="SDK examples" className="inline-flex items-center gap-2">
                {(
                  [
                    { id: 'node', label: 'Node.js' },
                    { id: 'python', label: 'Python' },
                    { id: 'curl', label: 'cURL' },
                  ] as const
                ).map((tab) => {
                  const active = sdkLang === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSdkLang(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-brand-emerald text-brand-navy'
                          : 'text-brand-on-navy-muted hover:text-brand-on-navy'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleCopySdk}
                className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-brand-on-navy-muted hover:text-brand-emerald whitespace-nowrap cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-brand-emerald" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy snippet'}</span>
              </button>
            </div>
            <pre className="font-mono text-[14px] leading-[22px] text-brand-on-navy overflow-x-auto">
              <code>{SDK_SNIPPETS[sdkLang]}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-section bg-light-surface">
        <div className="max-w-5xl mx-auto px-gutter-md lg:px-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="font-headline text-[28px] leading-[36px] font-bold text-light-on-surface">
                Ready to upgrade your payment stack?
              </h2>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                Zero setup fees, zero annual maintenance, and dedicated Indian merchant support.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portal', 'kyc')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-95 transition-transform duration-150 shrink-0 w-fit cursor-pointer"
            >
              <span className="font-label text-[14px] font-semibold whitespace-nowrap">Create Free Account</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
