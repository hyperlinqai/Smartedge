import { FormEvent, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DemoModal({ open, onClose }: DemoModalProps) {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [volume, setVolume] = useState('₹10L – ₹1 Cr / month');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.includes('@') || phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid business name, work email, and 10-digit Indian mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-brand-navy/80 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 lg:p-8 text-light-on-surface relative">
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <p className="font-label text-[12px] font-semibold text-light-primary uppercase tracking-wider">
                Live Solution Walkthrough
              </p>
              <h2 id="demo-modal-title" className="font-headline text-[24px] font-bold text-light-on-surface mt-1">
                Book a BizIndiapay Demo
              </h2>
              <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
                Our Bengaluru &amp; Mumbai solutions engineers will walk through UPI switch routing, T+0 payouts, and custom MDR pricing.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-md bg-light-error-container text-light-error text-[13px] font-medium">
                {error}
              </div>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-light-on-surface">Business / Legal Name</span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Kaveri Retail Technologies Pvt Ltd"
                className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] text-light-on-surface focus:outline-2 focus:outline-light-primary"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">Work Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="founder@company.in"
                  className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] text-light-on-surface focus:outline-2 focus:outline-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">Mobile Number (+91)</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98450 12345"
                  className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] text-light-on-surface focus:outline-2 focus:outline-light-primary tabular-nums"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-light-on-surface">Monthly Payment Volume</span>
              <select
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="px-3.5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-[14px] text-light-on-surface focus:outline-2 focus:outline-light-primary"
              >
                <option>Under ₹10L / month</option>
                <option>₹10L – ₹1 Cr / month</option>
                <option>₹1 Cr – ₹25 Cr / month</option>
                <option>₹25 Cr+ / month (Enterprise)</option>
              </select>
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2.5 rounded-full border border-light-outline-variant font-label text-[14px] font-semibold text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container cursor-pointer"
              >
                Schedule Walkthrough
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="w-12 h-12 rounded-full bg-light-surface-variant text-success flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="font-headline text-[22px] font-bold text-light-on-surface">
              Demo Confirmed for {company}
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant max-w-sm">
              Calendar invite and sandbox credentials have been sent to <span className="font-semibold text-light-on-surface">{email}</span>. Expect a call on +91 {phone} within 15 minutes.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 px-6 py-2.5 rounded-full bg-brand-navy text-brand-on-navy font-label text-[14px] font-semibold hover:opacity-90 cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
