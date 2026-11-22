export type ScreenId =
  | 'home'
  | 'gateway'
  | 'payouts'
  | 'retail'
  | 'developers'
  | 'portal';

export type PortalTab = 'login' | 'kyc' | 'dashboard';

export type PaymentRail = 'upi' | 'cards' | 'payout';

export interface TransactionItem {
  id: string;
  utr: string;
  customerOrVendor: string;
  rail: 'UPI Intent' | 'RuPay Credit' | 'Card Token' | 'IMPS Payout' | 'BBPS';
  amountInr: number;
  status: 'Settled' | 'Processing' | 'Failed';
  timestamp: string;
  bank: string;
}

export interface PayoutRecord {
  id: string;
  utr: string;
  beneficiary: string;
  ifscOrVpa: string;
  mode: 'IMPS' | 'NEFT' | 'RTGS' | 'UPI';
  amountInr: number;
  status: 'Settled' | 'Processing';
  createdAt: string;
}

export interface BbpsBiller {
  id: string;
  category: 'Electricity' | 'FASTag' | 'Broadband' | 'Piped Gas' | 'DTH';
  name: string;
  consumerLabel: string;
  sampleId: string;
  dueAmount: number;
  customerName: string;
  dueDate: string;
}

export interface SoundboxLanguage {
  code: string;
  speechLang: string;
  name: string;
  nativeName: string;
  scriptText: string;
  transliteration: string;
}
