import { useState } from 'react';
import { BIZINDIAPAY_LOGO_URL } from '../data/mockData';
import { ScreenId } from '../types';

interface FooterProps {
  onNavigate: (screen: ScreenId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-brand-navy text-brand-on-navy border-t border-brand-navy-border py-12">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4 flex flex-col gap-4">
          {!logoError ? (
            <img
              src={BIZINDIAPAY_LOGO_URL}
              alt="BizIndiapay"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-8 w-auto object-contain self-start"
            />
          ) : (
            <span className="font-headline text-[20px] font-extrabold tracking-tight text-brand-on-navy self-start">
              Biz<span className="text-brand-emerald">India</span>
              <span className="text-brand-saffron">pay</span>
            </span>
          )}
          <p className="font-body text-[13px] leading-[18px] text-brand-on-navy-muted max-w-xs">
            RBI-compliant B2B payment gateway, 24x7 payouts, and retail fintech infrastructure built for Indian businesses.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <span className="font-label text-[11px] leading-[14px] font-semibold px-2.5 py-1 rounded-sm bg-brand-navy-elevated border border-brand-navy-border text-brand-emerald">
              PCI-DSS L1
            </span>
            <span className="font-label text-[11px] leading-[14px] font-semibold px-2.5 py-1 rounded-sm bg-brand-navy-elevated border border-brand-navy-border text-brand-on-navy-muted">
              ISO 27001
            </span>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <h3 className="font-label text-[14px] leading-5 font-semibold text-brand-on-navy">Products</h3>
          <button
            type="button"
            onClick={() => onNavigate('gateway')}
            className="text-left font-body text-[13px] text-brand-on-navy-muted hover:text-brand-emerald cursor-pointer"
          >
            Payment Gateway
          </button>
          <button
            type="button"
            onClick={() => onNavigate('payouts')}
            className="text-left font-body text-[13px] text-brand-on-navy-muted hover:text-brand-emerald cursor-pointer"
          >
            BizPayouts
          </button>
          <button
            type="button"
            onClick={() => onNavigate('retail')}
            className="text-left font-body text-[13px] text-brand-on-navy-muted hover:text-brand-emerald cursor-pointer"
          >
            BBPS &amp; AEPS
          </button>
          <button
            type="button"
            onClick={() => onNavigate('retail')}
            className="text-left font-body text-[13px] text-brand-on-navy-muted hover:text-brand-emerald cursor-pointer"
          >
            Smart Soundbox
          </button>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <h3 className="font-label text-[14px] leading-5 font-semibold text-brand-on-navy">Developers</h3>
          <button
            type="button"
            onClick={() => onNavigate('developers')}
            className="text-left font-body text-[13px] text-brand-on-navy-muted hover:text-brand-emerald cursor-pointer"
          >
            API Reference
          </button>
          <button
            type="button"
            onClick={() => onNavigate('developers')}
            className="text-left font-body text-[13px] text-brand-on-navy-muted hover:text-brand-emerald cursor-pointer"
          >
            Webhooks Guide
          </button>
          <button
            type="button"
            onClick={() => onNavigate('developers')}
            className="text-left font-body text-[13px] text-brand-on-navy-muted hover:text-brand-emerald cursor-pointer"
          >
            SDKs &amp; Plugins
          </button>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <h3 className="font-label text-[14px] leading-5 font-semibold text-brand-on-navy">India Support</h3>
          <p className="font-body text-[13px] text-brand-on-navy-muted">Bengaluru • Mumbai • New Delhi</p>
          <p className="font-mono text-[12px] font-medium text-brand-emerald">support@bizindiapay.com</p>
        </div>
      </div>
    </footer>
  );
}
