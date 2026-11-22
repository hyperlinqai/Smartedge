import { BbpsBiller, PayoutRecord, SoundboxLanguage, TransactionItem } from '../types';

export const BIZINDIAPAY_LOGO_URL = '/assets/logo.png';

export const MERCHANT_STOREFRONT_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCtJsZGOtHeMgfvOHcGFGChVN0bk4M1niF5_WTTOO46IheKk5IWz_bocp1ChcmzD3aBcL5JFJ1CvoIGHwq0lQrEgQInqa-wveP9f9VicOcwBoGyIO3xQqQlFU6WW5GcNpDWW-nD1CWsuyHhA2D9RHCx1oTeP4bGfa2GGO7OnluRg1cPPznmJXlu5SCjCczBU1Lv3y424qqjA68IhRJga3iS7g9Jx0xPtxnlLJm1kdxYY4ynWPAAvLxClRj3DGZJ';

export const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'TXN-9042',
    utr: '432619847210',
    customerOrVendor: 'Ananya Rao • ananya@okhdfcbank',
    rail: 'UPI Intent',
    amountInr: 18450,
    status: 'Settled',
    timestamp: '2 mins ago',
    bank: 'HDFC Bank',
  },
  {
    id: 'TXN-9041',
    utr: '432619846889',
    customerOrVendor: 'Kaveri Textiles Pvt Ltd',
    rail: 'IMPS Payout',
    amountInr: 124000,
    status: 'Settled',
    timestamp: '9 mins ago',
    bank: 'ICICI Bank',
  },
  {
    id: 'TXN-9040',
    utr: '432619845102',
    customerOrVendor: 'Vikram Mehta • RuPay 8841',
    rail: 'RuPay Credit',
    amountInr: 24990,
    status: 'Settled',
    timestamp: '18 mins ago',
    bank: 'Axis Bank',
  },
  {
    id: 'TXN-9039',
    utr: '432619843914',
    customerOrVendor: 'BESCOM Electricity • CA 4910283',
    rail: 'BBPS',
    amountInr: 3420,
    status: 'Settled',
    timestamp: '31 mins ago',
    bank: 'SBI Switch',
  },
  {
    id: 'TXN-9038',
    utr: '432619841207',
    customerOrVendor: 'Rohan Deshmukh • Visa 4532',
    rail: 'Card Token',
    amountInr: 6850,
    status: 'Processing',
    timestamp: '44 mins ago',
    bank: 'Kotak Bank',
  },
  {
    id: 'TXN-9037',
    utr: '432619839551',
    customerOrVendor: 'Deccan Logistics LLP',
    rail: 'IMPS Payout',
    amountInr: 48200,
    status: 'Settled',
    timestamp: '1 hr ago',
    bank: 'Yes Bank',
  },
];

export const INITIAL_PAYOUTS: PayoutRecord[] = [
  {
    id: 'PAY-8104',
    utr: 'UTR43261984721',
    beneficiary: 'Kaveri Textiles Pvt Ltd',
    ifscOrVpa: 'HDFC0000240 • ••••8819',
    mode: 'IMPS',
    amountInr: 124000,
    status: 'Settled',
    createdAt: 'Today, 11:42 AM',
  },
  {
    id: 'PAY-8103',
    utr: 'UTR43261983110',
    beneficiary: 'Surya Packaging Solutions',
    ifscOrVpa: 'ICIC0000104 • ••••4412',
    mode: 'NEFT',
    amountInr: 67500,
    status: 'Settled',
    createdAt: 'Today, 10:15 AM',
  },
  {
    id: 'PAY-8102',
    utr: 'UTR43261982005',
    beneficiary: 'Meera Krishnan (Freelancer)',
    ifscOrVpa: 'meera.k@oksbi',
    mode: 'UPI',
    amountInr: 28000,
    status: 'Settled',
    createdAt: 'Today, 09:30 AM',
  },
  {
    id: 'PAY-8101',
    utr: 'UTR43261981192',
    beneficiary: 'Narmada Agro Exports',
    ifscOrVpa: 'SBIN0004811 • ••••9021',
    mode: 'RTGS',
    amountInr: 345000,
    status: 'Processing',
    createdAt: 'Today, 09:05 AM',
  },
];

export const BBPS_BILLERS: BbpsBiller[] = [
  {
    id: 'bescom',
    category: 'Electricity',
    name: 'BESCOM Bengaluru',
    consumerLabel: 'Account ID',
    sampleId: '4910283710',
    dueAmount: 3420,
    customerName: 'Indiranagar Roastery Pvt Ltd',
    dueDate: '28 Nov 2026',
  },
  {
    id: 'msedcl',
    category: 'Electricity',
    name: 'MSEDCL Mahavitaran',
    consumerLabel: 'Consumer Number',
    sampleId: '170048291032',
    dueAmount: 5890,
    customerName: 'Sahyadri Traders Mumbai',
    dueDate: '30 Nov 2026',
  },
  {
    id: 'nhai-fastag',
    category: 'FASTag',
    name: 'NHAI / ICICI FASTag',
    consumerLabel: 'Vehicle Registration',
    sampleId: 'KA03MN4821',
    dueAmount: 1500,
    customerName: 'Deccan Fleet Logistics',
    dueDate: 'Instant Top-up',
  },
  {
    id: 'airtel-fiber',
    category: 'Broadband',
    name: 'Airtel Xstream Fiber',
    consumerLabel: 'Landline / DSL ID',
    sampleId: '08044129810',
    dueAmount: 1179,
    customerName: 'Koramangala Studio',
    dueDate: '25 Nov 2026',
  },
  {
    id: 'mahanagar-gas',
    category: 'Piped Gas',
    name: 'Mahanagar Gas (MGL)',
    consumerLabel: 'CA Number',
    sampleId: '21000498123',
    dueAmount: 945,
    customerName: 'Bandra Cafe Kitchen',
    dueDate: '29 Nov 2026',
  },
  {
    id: 'tataplay',
    category: 'DTH',
    name: 'Tata Play DTH',
    consumerLabel: 'Subscriber ID',
    sampleId: '1049281742',
    dueAmount: 499,
    customerName: 'Vikas Nagar Store',
    dueDate: 'Instant Recharge',
  },
];

export const SOUNDBOX_LANGUAGES: SoundboxLanguage[] = [
  {
    code: 'hi',
    speechLang: 'hi-IN',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    scriptText: 'बिज़इंडियापे पर चार सौ पचास रुपये प्राप्त हुए।',
    transliteration: 'BizIndiapay par 450 rupaye prapt hue.',
  },
  {
    code: 'ta',
    speechLang: 'ta-IN',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    scriptText: 'பிஸ்இந்தியாபே வழியாக ₹450 பெறப்பட்டது.',
    transliteration: 'BizIndiapay vazhiyaga ₹450 perappattadhu.',
  },
  {
    code: 'te',
    speechLang: 'te-IN',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    scriptText: 'బిజ్ఇండియాపే లో ₹450 స్వీకరించబడ్డాయి.',
    transliteration: 'BizIndiapay lo ₹450 sveekarinchabaddayi.',
  },
  {
    code: 'kn',
    speechLang: 'kn-IN',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    scriptText: 'ಬಿಜ್‌ಇಂಡಿಯಾಪೇ ನಲ್ಲಿ ₹450 ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
    transliteration: 'BizIndiapay nalli ₹450 sveekarisalagide.',
  },
  {
    code: 'mr',
    speechLang: 'mr-IN',
    name: 'Marathi',
    nativeName: 'मराठी',
    scriptText: 'बिझइंडियापे वर ₹450 प्राप्त झाले आहेत.',
    transliteration: 'BizIndiapay var ₹450 prapt jhale ahet.',
  },
  {
    code: 'bn',
    speechLang: 'bn-IN',
    name: 'Bengali',
    nativeName: 'বাংলা',
    scriptText: 'বিজইন্ডিয়াপে-তে ₹450 প্রাপ্ত হয়েছে।',
    transliteration: 'BizIndiapay-te ₹450 prapto hoyeche.',
  },
  {
    code: 'en',
    speechLang: 'en-IN',
    name: 'English',
    nativeName: 'English (IN)',
    scriptText: 'Received Rupees Four Hundred Fifty on BizIndiapay.',
    transliteration: 'Received ₹450 on BizIndiapay.',
  },
];

export const SDK_SNIPPETS: Record<'node' | 'python' | 'curl', string> = {
  node: `const order = await bizindiapay.orders.create({
  amount: 49900, // ₹499.00 in paise
  currency: "INR",
  method: "upi_intent",
  receipt: "ord_bengaluru_9042"
});`,
  python: `order = bizindiapay.order.create({
  "amount": 49900,
  "currency": "INR",
  "method": "upi_intent",
  "receipt": "ord_bengaluru_9042"
})`,
  curl: `curl -X POST https://api.bizindiapay.com/v1/orders \\
  -u bip_live_key:bip_secret \\
  -d amount=49900 -d currency=INR -d method=upi_intent`,
};

export const formatInr = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
