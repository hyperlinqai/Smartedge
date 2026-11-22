import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BIZINDIAPAY_LOGO_URL } from '../data/mockData';
import { PortalTab, ScreenId } from '../types';

interface NavbarProps {
  activeScreen: ScreenId;
  isLoggedIn: boolean;
  onNavigate: (screen: ScreenId, portalTab?: PortalTab) => void;
}

const NAV_ITEMS: { id: ScreenId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'gateway', label: 'Payment Gateway' },
  { id: 'payouts', label: 'BizPayouts' },
  { id: 'retail', label: 'Retail & BBPS' },
  { id: 'developers', label: 'Developers' },
];

export default function Navbar({ activeScreen, isLoggedIn, onNavigate }: NavbarProps) {
  const [logoError, setLogoError] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (screen: ScreenId, portalTab?: PortalTab) => {
    setMobileOpen(false);
    onNavigate(screen, portalTab);
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-navy border-b border-brand-navy-border">
      <div className="max-w-7xl mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-lg">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-emerald rounded-sm cursor-pointer"
          aria-label="BizIndiapay Home"
        >
          {!logoError ? (
            <img
              src={BIZINDIAPAY_LOGO_URL}
              alt="BizIndiapay"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-[3.5rem] w-auto object-contain"
            />
          ) : (
            <span className="font-headline text-[22px] font-extrabold tracking-tight text-brand-on-navy whitespace-nowrap">
              Biz<span className="text-brand-emerald">India</span>
              <span className="text-brand-saffron">pay</span>
            </span>
          )}
        </button>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`font-label text-[14px] leading-5 font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-1 ${
                  isActive
                    ? 'text-brand-emerald border-b-2 border-brand-emerald'
                    : 'text-brand-on-navy-muted hover:text-brand-on-navy border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('portal', isLoggedIn ? 'dashboard' : 'login')}
            className={`hidden sm:inline-block font-label text-[14px] leading-5 font-semibold transition-colors duration-150 px-3 py-2 whitespace-nowrap cursor-pointer ${
              activeScreen === 'portal'
                ? 'text-brand-emerald'
                : 'text-brand-on-navy hover:text-brand-emerald'
            }`}
          >
            {isLoggedIn ? 'Merchant Portal' : 'Merchant Login'}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('portal', isLoggedIn ? 'dashboard' : 'kyc')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-emerald text-brand-navy hover:opacity-90 active:scale-95 transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-emerald cursor-pointer shrink-0"
          >
            <span className="font-label text-[14px] leading-5 font-semibold whitespace-nowrap">
              {isLoggedIn ? 'Open Dashboard' : 'Get Started'}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-brand-navy-border text-brand-on-navy hover:border-brand-emerald cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-brand-navy-elevated border-t border-brand-navy-border px-gutter-lg py-4 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3 py-2.5 rounded-md font-label text-[14px] font-semibold cursor-pointer ${
                  isActive
                    ? 'bg-brand-navy-card text-brand-emerald'
                    : 'text-brand-on-navy-muted hover:text-brand-on-navy'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavClick('portal', isLoggedIn ? 'dashboard' : 'login')}
            className="text-left px-3 py-2.5 rounded-md font-label text-[14px] font-semibold text-brand-on-navy hover:text-brand-emerald cursor-pointer"
          >
            {isLoggedIn ? 'Merchant Portal' : 'Merchant Login'}
          </button>
        </div>
      )}
    </header>
  );
}
