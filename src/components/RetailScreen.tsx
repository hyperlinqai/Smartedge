import { useState } from 'react';
import { CheckCircle2, Receipt, Store, Volume2 } from 'lucide-react';
import { BBPS_BILLERS, SOUNDBOX_LANGUAGES, formatInr } from '../data/mockData';
import { BbpsBiller, TransactionItem } from '../types';

interface RetailScreenProps {
  onAddTransaction: (txn: TransactionItem) => void;
}

const CATEGORIES: BbpsBiller['category'][] = ['Electricity', 'FASTag', 'Broadband', 'Piped Gas', 'DTH'];

export default function RetailScreen({ onAddTransaction }: RetailScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<BbpsBiller['category']>('Electricity');
  const categoryBillers = BBPS_BILLERS.filter((b) => b.category === selectedCategory);
  const [selectedBillerId, setSelectedBillerId] = useState<string>(BBPS_BILLERS[0].id);

  const activeBiller =
    categoryBillers.find((b) => b.id === selectedBillerId) || categoryBillers[0] || BBPS_BILLERS[0];

  const [consumerNumber, setConsumerNumber] = useState(activeBiller.sampleId);
  const [billFetched, setBillFetched] = useState(true);
  const [paidUtr, setPaidUtr] = useState<string | null>(null);

  // Smart Soundbox state
  const [selectedLangCode, setSelectedLangCode] = useState<string>('hi');
  const [soundboxAmount, setSoundboxAmount] = useState<string>('450');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const activeLang = SOUNDBOX_LANGUAGES.find((l) => l.code === selectedLangCode) || SOUNDBOX_LANGUAGES[0];

  const handleSelectCategory = (cat: BbpsBiller['category']) => {
    setSelectedCategory(cat);
    const first = BBPS_BILLERS.find((b) => b.category === cat);
    if (first) {
      setSelectedBillerId(first.id);
      setConsumerNumber(first.sampleId);
    }
    setBillFetched(true);
    setPaidUtr(null);
  };

  const handlePayBill = () => {
    const utr = `BBPS${Math.floor(10000000 + Math.random() * 89999999)}`;
    onAddTransaction({
      id: `TXN-${Math.floor(9100 + Math.random() * 899)}`,
      utr,
      customerOrVendor: `${activeBiller.name} • ${consumerNumber}`,
      rail: 'BBPS',
      amountInr: activeBiller.dueAmount,
      status: 'Settled',
      timestamp: 'Just now',
      bank: 'NPCI BBPS Switch',
    });
    setPaidUtr(utr);
  };

  const handlePlaySoundbox = () => {
    const parsedAmt = Math.max(1, Number(soundboxAmount) || 450);
    setIsSpeaking(true);

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        activeLang.code === 'en'
          ? `Received Rupees ${parsedAmt} on BizIndiapay.`
          : activeLang.scriptText.replace('450', String(parsedAmt))
      );
      utterance.lang = activeLang.speechLang;
      utterance.rate = 0.95;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setTimeout(() => setIsSpeaking(false), 3200);
    } else {
      setTimeout(() => setIsSpeaking(false), 2200);
    }
  };

  return (
    <div className="flex-1">
      {/* Navy Retail & BBPS Header + Live Bill Fetch Simulator */}
      <section className="bg-brand-navy text-brand-on-navy py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy-elevated border border-brand-navy-border text-brand-emerald w-fit">
              <Store className="w-4 h-4 shrink-0" />
              <span className="font-label text-[11px] font-semibold">NPCI Bharat BillPay • AEPS • Smart Soundbox</span>
            </span>

            <h1 className="font-headline text-[32px] leading-[38px] lg:text-[44px] lg:leading-[52px] font-extrabold tracking-[-0.8px] text-brand-on-navy text-balance">
              Retail banking &amp; <span className="text-brand-emerald">22,000+ billers</span> at every kirana
            </h1>

            <p className="font-body text-[17px] leading-[26px] text-brand-on-navy-muted max-w-prose">
              Enable Aadhaar biometric cash withdrawal (AEPS), Domestic Money Transfer, FASTag recharges, and 11-language Smart Soundbox alerts across Bharat.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-brand-navy-border">
              <div>
                <p className="font-headline text-[24px] font-bold text-brand-emerald tabular-nums">22,000+</p>
                <p className="font-body text-[13px] text-brand-on-navy-muted">BBPS billers live</p>
              </div>
              <div>
                <p className="font-headline text-[24px] font-bold text-brand-on-navy tabular-nums">11</p>
                <p className="font-body text-[13px] text-brand-on-navy-muted">Indian voice languages</p>
              </div>
              <div>
                <p className="font-headline text-[24px] font-bold text-brand-saffron tabular-nums">48 hrs</p>
                <p className="font-body text-[13px] text-brand-on-navy-muted">Soundbox battery backup</p>
              </div>
            </div>
          </div>

          {/* Interactive BBPS Fetch & Pay Widget */}
          <div className="lg:col-span-6 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-xl p-6 lg:p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
              <div>
                <p className="font-label text-[11px] font-semibold text-light-primary uppercase tracking-wider">
                  Bharat BillPay Simulator
                </p>
                <h2 className="font-headline text-[20px] font-bold text-light-on-surface mt-0.5">
                  Fetch &amp; Settle Utility Bill
                </h2>
              </div>
              <Receipt className="w-5 h-5 text-light-primary" />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold border cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-brand-navy text-brand-on-navy border-brand-navy'
                      : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:text-light-on-surface'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">Select Biller</span>
                <select
                  value={activeBiller.id}
                  onChange={(e) => {
                    const next = BBPS_BILLERS.find((b) => b.id === e.target.value);
                    if (next) {
                      setSelectedBillerId(next.id);
                      setConsumerNumber(next.sampleId);
                      setPaidUtr(null);
                    }
                  }}
                  className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] text-light-on-surface"
                >
                  {categoryBillers.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  {activeBiller.consumerLabel}
                </span>
                <input
                  type="text"
                  value={consumerNumber}
                  onChange={(e) => {
                    setConsumerNumber(e.target.value);
                    setBillFetched(true);
                    setPaidUtr(null);
                  }}
                  className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] font-mono text-light-on-surface"
                />
              </label>
            </div>

            {billFetched && (
              <div className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-4">
                <div>
                  <p className="font-label text-[13px] font-semibold text-light-on-surface">
                    {activeBiller.customerName}
                  </p>
                  <p className="font-body text-[12px] text-light-on-surface-variant">
                    Due: {activeBiller.dueDate} • Instant B-Assured Receipt
                  </p>
                </div>
                <p className="font-headline text-[22px] font-bold text-light-primary tabular-nums">
                  {formatInr(activeBiller.dueAmount)}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handlePayBill}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.99] transition-all cursor-pointer"
            >
              <span className="font-label text-[14px] font-semibold">
                Pay {formatInr(activeBiller.dueAmount)} via BBPS
              </span>
            </button>

            {paidUtr && (
              <div className="p-3.5 rounded-lg bg-light-surface-variant border border-light-outline-variant flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                <p className="font-body text-[13px] text-light-on-surface">
                  Bill settled &amp; added to ledger. BBPS Ref: <span className="font-mono font-semibold">{paidUtr}</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Smart Soundbox 11-Language Tester */}
      <section className="py-section bg-light-surface">
        <div className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
              BizIndiapay Smart Soundbox 4G
            </span>
            <h2 className="font-headline text-[28px] lg:text-[34px] font-bold text-light-on-surface text-balance">
              Instant audio alerts in your customer&apos;s regional language
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
              Prevent fake screenshot fraud at busy kirana counters. Pre-fitted with a dual-network 4G eSIM and 4-watt studio speaker.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {SOUNDBOX_LANGUAGES.map((lang) => {
                const active = lang.code === selectedLangCode;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setSelectedLangCode(lang.code)}
                    className={`px-3.5 py-2 rounded-md border font-label text-[13px] font-semibold cursor-pointer ${
                      active
                        ? 'bg-brand-navy text-brand-on-navy border-brand-navy'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {lang.name} • {lang.nativeName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 bg-brand-navy text-brand-on-navy border border-brand-navy-border rounded-xl p-6 lg:p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Volume2 className={`w-5 h-5 ${isSpeaking ? 'text-brand-emerald' : 'text-brand-saffron'}`} />
                <span className="font-label text-[13px] font-semibold">
                  Soundbox Speaker Preview • {activeLang.name}
                </span>
              </div>
              <span className="font-mono text-[12px] text-brand-emerald">4G eSIM Connected</span>
            </div>

            <div className="bg-brand-navy-card border border-brand-navy-border rounded-lg p-5 flex flex-col gap-2">
              <p className="font-body text-[18px] font-semibold text-brand-on-navy leading-relaxed">
                “{activeLang.scriptText.replace('450', soundboxAmount || '450')}”
              </p>
              <p className="font-mono text-[12px] text-brand-on-navy-muted">
                {activeLang.transliteration.replace('450', soundboxAmount || '450')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <label className="flex items-center gap-2 bg-brand-navy-elevated border border-brand-navy-border rounded-full px-4 py-2">
                <span className="font-label text-[12px] text-brand-on-navy-muted">Amount ₹</span>
                <input
                  type="number"
                  min={1}
                  value={soundboxAmount}
                  onChange={(e) => setSoundboxAmount(e.target.value)}
                  className="w-20 bg-transparent text-brand-on-navy font-mono text-[14px] focus:outline-none tabular-nums"
                />
              </label>

              <button
                type="button"
                onClick={handlePlaySoundbox}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand-emerald text-brand-navy font-label text-[14px] font-semibold hover:opacity-90 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{isSpeaking ? 'Announcing Payment...' : 'Play Voice Alert'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
