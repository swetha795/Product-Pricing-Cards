import { FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { BillingCycle, PRICING_PLANS, PricingPlan } from '../data/pricingData';

interface PlanSelectionModalProps {
  selectedPlan: PricingPlan | null;
  billingCycle: BillingCycle;
  onBillingChange: (cycle: BillingCycle) => void;
  onPlanChange: (plan: PricingPlan) => void;
  onClose: () => void;
}

export function PlanSelectionModal({
  selectedPlan,
  billingCycle,
  onBillingChange,
  onPlanChange,
  onClose,
}: PlanSelectionModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedPlan) return;

    setIsSubmitted(false);
    setErrorMessage('');
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPlan, onClose]);

  if (!selectedPlan) {
    return null;
  }

  const isYearly = billingCycle === 'yearly';
  const activePrice = isYearly ? selectedPlan.yearlyPrice : selectedPlan.monthlyPrice;
  const activePeriod = isYearly ? '/year' : '/month';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    setErrorMessage('');
    setIsSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-plan-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#382A24]/45 p-4 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#503426]/15 bg-white p-6 shadow-2xl sm:p-8">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close plan setup dialog"
          className="btn-transition absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#503426]/15 text-[#503426] hover:bg-[#EFE1D1] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {isSubmitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE1D1] text-[#503426]">
              <CheckCircle2 className="h-6 w-6 text-[#503426]" aria-hidden="true" />
            </div>
            <h2
              id="modal-plan-title"
              className="font-display mt-4 text-3xl font-semibold text-[#382A24]"
            >
              14-Day Trial Reserved
            </h2>
            <p className="mt-2 text-sm text-[#6B5347]">
              Thank you, <strong className="text-[#382A24]">{fullName.trim()}</strong>. Your{' '}
              <strong className="text-[#503426]">{selectedPlan.name}</strong> workspace summary has been sent to{' '}
              <span className="font-medium text-[#382A24]">{email.trim()}</span>.
            </p>

            <div className="mt-6 rounded-xl border border-[#503426]/12 bg-[#F5EDE4] p-4 text-left text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#6B5347]">Selected Plan</span>
                <span className="font-semibold text-[#382A24]">{selectedPlan.name}</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[#6B5347]">Billing Schedule</span>
                <span className="font-semibold text-[#382A24] capitalize">{billingCycle}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-[#503426]/10 pt-2">
                <span className="text-[#6B5347]">Rate After Trial</span>
                <span className="tabular-nums font-bold text-[#503426]">
                  {activePrice}
                  {activePeriod}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="btn-transition mt-6 w-full rounded-xl bg-[#503426] px-5 py-3 text-sm font-semibold text-white hover:bg-[#3c261b] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#503426] uppercase">
              CONFIGURE YOUR PLAN
            </p>
            <h2
              id="modal-plan-title"
              className="font-display mt-1 text-3xl font-semibold text-[#382A24]"
            >
              Start with {selectedPlan.name}
            </h2>

            {/* Plan Switcher & Billing Toggle Inside Modal */}
            <div className="mt-5 rounded-xl border border-[#503426]/12 bg-[#F5EDE4]/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <label
                    htmlFor="modal-plan-select"
                    className="block text-xs font-medium text-[#6B5347]"
                  >
                    Plan Tier
                  </label>
                  <select
                    id="modal-plan-select"
                    value={selectedPlan.id}
                    onChange={(event) => {
                      const nextPlan = PRICING_PLANS.find((p) => p.id === event.target.value);
                      if (nextPlan) onPlanChange(nextPlan);
                    }}
                    className="mt-1 rounded-lg border border-[#503426]/20 bg-white px-3 py-1.5 text-sm font-semibold text-[#382A24]"
                  >
                    {PRICING_PLANS.map((planOption) => (
                      <option key={planOption.id} value={planOption.id}>
                        {planOption.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-right">
                  <div className="tabular-nums font-display text-3xl font-bold text-[#503426]">
                    {activePrice}
                    <span className="font-sans text-xs font-medium text-[#6B5347]">
                      {activePeriod}
                    </span>
                  </div>
                  {isYearly && (
                    <span className="text-xs font-semibold text-[#503426]">
                      {selectedPlan.yearlySavings}
                    </span>
                  )}
                </div>
              </div>

              <div
                role="group"
                aria-label="Modal billing frequency"
                className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-[#EFE1D1] p-1"
              >
                <button
                  type="button"
                  aria-pressed={billingCycle === 'monthly'}
                  onClick={() => onBillingChange('monthly')}
                  className={`rounded-md py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    billingCycle === 'monthly'
                      ? 'bg-[#503426] text-white'
                      : 'text-[#382A24] hover:text-[#503426]'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  aria-pressed={billingCycle === 'yearly'}
                  onClick={() => onBillingChange('yearly')}
                  className={`rounded-md py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    billingCycle === 'yearly'
                      ? 'bg-[#503426] text-white'
                      : 'text-[#382A24] hover:text-[#503426]'
                  }`}
                >
                  Yearly (Save up to 20%)
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="trial-full-name"
                  className="block text-xs font-semibold text-[#382A24]"
                >
                  Full Name
                </label>
                <input
                  id="trial-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Aarav Mehta"
                  className="mt-1.5 w-full rounded-xl border border-[#503426]/20 bg-white px-3.5 py-2.5 text-sm text-[#382A24] placeholder:text-[#6B5347]/60"
                />
              </div>

              <div>
                <label
                  htmlFor="trial-work-email"
                  className="block text-xs font-semibold text-[#382A24]"
                >
                  Work Email
                </label>
                <input
                  id="trial-work-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="aarav@company.com"
                  className="mt-1.5 w-full rounded-xl border border-[#503426]/20 bg-white px-3.5 py-2.5 text-sm text-[#382A24] placeholder:text-[#6B5347]/60"
                />
              </div>

              {errorMessage && (
                <p role="alert" className="text-xs font-semibold text-[#8A2C17]">
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-transition rounded-xl border border-[#503426]/20 px-4 py-2.5 text-sm font-medium text-[#382A24] hover:bg-[#EFE1D1]/70 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-transition rounded-xl bg-[#503426] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3c261b] cursor-pointer"
                >
                  Continue with {selectedPlan.name}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
