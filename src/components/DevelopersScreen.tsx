import { useState } from 'react';
import { Check, Copy, Play, ShieldCheck, Terminal } from 'lucide-react';
import { SDK_SNIPPETS } from '../data/mockData';

interface EndpointSpec {
  id: string;
  method: 'POST' | 'GET';
  path: string;
  title: string;
  description: string;
  defaultBody: string;
  mockResponse: string;
}

const ENDPOINTS: EndpointSpec[] = [
  {
    id: 'orders',
    method: 'POST',
    path: '/v1/orders',
    title: 'Create UPI / Gateway Order',
    description: 'Generates an idempotent payment order and returns an NPCI UPI intent link & QR payload.',
    defaultBody: JSON.stringify(
      {
        amount: 49900,
        currency: 'INR',
        method: 'upi_intent',
        receipt: 'ord_bengaluru_9042',
      },
      null,
      2
    ),
    mockResponse: JSON.stringify(
      {
        id: 'order_BIP9042xK',
        status: 'created',
        amount: 49900,
        currency: 'INR',
        upi_intent: 'upi://pay?pa=bizindiapay@okaxis&pn=BizIndiapay&am=499.00&tr=order_BIP9042xK',
        mdr_fee_paise: 0,
      },
      null,
      2
    ),
  },
  {
    id: 'payouts',
    method: 'POST',
    path: '/v1/payouts',
    title: 'Dispatch 24x7 IMPS / NEFT Payout',
    description: 'Credits any Indian bank account or UPI ID within seconds with automatic UTR tracking.',
    defaultBody: JSON.stringify(
      {
        beneficiary_name: 'Kaveri Textiles Pvt Ltd',
        ifsc: 'HDFC0000240',
        account_number: '502000481920',
        amount: 12400000,
        mode: 'IMPS',
      },
      null,
      2
    ),
    mockResponse: JSON.stringify(
      {
        id: 'pout_8104mN',
        status: 'settled',
        utr: '43261984721',
        mode: 'IMPS',
        settled_in_ms: 1420,
      },
      null,
      2
    ),
  },
  {
    id: 'settlements',
    method: 'GET',
    path: '/v1/settlements/latest',
    title: 'Fetch T+0 Bank Settlement Batch',
    description: 'Retrieves GST-reconciled settlement batch totals and bank UTR credit proof.',
    defaultBody: '// GET request — no payload body required',
    mockResponse: JSON.stringify(
      {
        batch_id: 'BIP-9042',
        bank: 'HDFC Bank',
        gross_amount_paise: 28450000,
        gst_tds_paise: 0,
        utr: 'HDFC0091847210',
        status: 'credited',
      },
      null,
      2
    ),
  },
];

export default function DevelopersScreen() {
  const [selectedEndpointId, setSelectedEndpointId] = useState<string>('orders');
  const [sdkLang, setSdkLang] = useState<'node' | 'python' | 'curl'>('node');
  const [copiedSdk, setCopiedSdk] = useState(false);
  const [responseOutput, setResponseOutput] = useState<string>(ENDPOINTS[0].mockResponse);
  const [latencyMs, setLatencyMs] = useState<number>(142);
  const [webhookStatus, setWebhookStatus] = useState<'idle' | 'verified'>('idle');

  const activeEndpoint = ENDPOINTS.find((e) => e.id === selectedEndpointId) || ENDPOINTS[0];

  const handleSelectEndpoint = (ep: EndpointSpec) => {
    setSelectedEndpointId(ep.id);
    setResponseOutput(ep.mockResponse);
    setLatencyMs(Math.floor(110 + Math.random() * 90));
  };

  const handleRunSandbox = () => {
    setLatencyMs(Math.floor(95 + Math.random() * 85));
    setResponseOutput(activeEndpoint.mockResponse);
  };

  const handleCopySdk = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SDK_SNIPPETS[sdkLang]).catch(() => {});
    }
    setCopiedSdk(true);
    setTimeout(() => setCopiedSdk(false), 1800);
  };

  return (
    <div className="flex-1">
      <section className="bg-brand-navy text-brand-on-navy py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-4 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy-elevated border border-brand-navy-border text-brand-emerald w-fit">
                <Terminal className="w-4 h-4 shrink-0" />
                <span className="font-label text-[11px] font-semibold">REST APIs • Webhooks • Official SDKs</span>
              </span>
              <h1 className="font-headline text-[32px] leading-[38px] lg:text-[44px] lg:leading-[52px] font-extrabold tracking-[-0.8px] text-brand-on-navy">
                Interactive API &amp; Webhook Sandbox
              </h1>
              <p className="font-body text-[17px] leading-[26px] text-brand-on-navy-muted">
                Test payment orders, IMPS payouts, and HMAC-SHA256 webhook verification directly from your browser.
              </p>
            </div>

            <div className="bg-brand-navy-card border border-brand-navy-border rounded-lg px-4 py-3 flex items-center gap-4">
              <div>
                <p className="font-label text-[11px] text-brand-on-navy-muted">Sandbox Key</p>
                <p className="font-mono text-[13px] text-brand-emerald">bip_test_ind_9042a81f</p>
              </div>
              <ShieldCheck className="w-5 h-5 text-brand-emerald shrink-0" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Endpoint List */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {ENDPOINTS.map((ep) => {
                const active = ep.id === selectedEndpointId;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => handleSelectEndpoint(ep)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-navy-card border-brand-emerald'
                        : 'bg-brand-navy-elevated border-brand-navy-border hover:border-brand-on-navy-muted'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded-sm ${
                          ep.method === 'POST'
                            ? 'bg-brand-emerald text-brand-navy'
                            : 'bg-brand-saffron text-brand-navy'
                        }`}
                      >
                        {ep.method}
                      </span>
                      <span className="font-mono text-[13px] text-brand-on-navy">{ep.path}</span>
                    </div>
                    <p className="font-headline text-[16px] font-bold text-brand-on-navy mt-2">{ep.title}</p>
                    <p className="font-body text-[13px] text-brand-on-navy-muted mt-1">{ep.description}</p>
                  </button>
                );
              })}
            </div>

            {/* Request & Live Response Console */}
            <div className="lg:col-span-8 bg-brand-navy-card border border-brand-navy-border rounded-xl p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-navy-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[12px] font-semibold px-2.5 py-1 rounded-sm bg-brand-emerald text-brand-navy">
                    {activeEndpoint.method}
                  </span>
                  <span className="font-mono text-[14px] text-brand-on-navy">
                    https://api.bizindiapay.com{activeEndpoint.path}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleRunSandbox}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-emerald text-brand-navy font-label text-[13px] font-semibold hover:opacity-90 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Send Sandbox Request</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="font-label text-[12px] font-semibold text-brand-on-navy-muted">
                    Request Payload
                  </span>
                  <pre className="p-4 rounded-lg bg-brand-navy border border-brand-navy-border font-mono text-[12px] leading-relaxed text-brand-on-navy overflow-x-auto min-h-[200px]">
                    <code>{activeEndpoint.defaultBody}</code>
                  </pre>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-[12px] font-semibold text-brand-on-navy-muted">
                      200 OK Response
                    </span>
                    <span className="font-mono text-[11px] text-brand-emerald tabular-nums">{latencyMs} ms</span>
                  </div>
                  <pre className="p-4 rounded-lg bg-brand-navy border border-brand-navy-border font-mono text-[12px] leading-relaxed text-brand-emerald overflow-x-auto min-h-[200px]">
                    <code>{responseOutput}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SDK Quickstart & Webhook Signature Verification */}
      <section className="py-section bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-3">
              <div className="inline-flex items-center gap-2">
                {(['node', 'python', 'curl'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSdkLang(lang)}
                    className={`px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold cursor-pointer ${
                      sdkLang === lang
                        ? 'bg-brand-navy text-brand-on-navy'
                        : 'bg-light-surface-container-low text-light-on-surface-variant'
                    }`}
                  >
                    {lang === 'node' ? 'Node.js' : lang === 'python' ? 'Python' : 'cURL'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopySdk}
                className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-light-primary cursor-pointer"
              >
                {copiedSdk ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSdk ? 'Copied!' : 'Copy snippet'}</span>
              </button>
            </div>
            <pre className="font-mono text-[13px] leading-relaxed text-light-on-surface overflow-x-auto">
              <code>{SDK_SNIPPETS[sdkLang]}</code>
            </pre>
          </div>

          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-[20px] font-bold text-light-on-surface">
                HMAC-SHA256 Webhook Verifier
              </h2>
              <p className="font-body text-[14px] text-light-on-surface-variant">
                Every webhook includes an <span className="font-mono">X-BizIndiapay-Signature</span> header to prevent spoofing.
              </p>
              <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant font-mono text-[12px] text-light-on-surface break-all mt-1">
                sig_8f29c4a1d0b73e558a02e9f14c21...b92e
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setWebhookStatus('verified')}
                className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:bg-light-primary-container cursor-pointer"
              >
                Verify Signature
              </button>
              {webhookStatus === 'verified' && (
                <span className="font-label text-[13px] font-semibold text-success">
                  Signature Valid (200 OK)
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
