import { BillingCycle } from '../data/pricingData';

interface HeroSectionProps {
  billingCycle: BillingCycle;
  onBillingChange: (cycle: BillingCycle) => void;
}

export function HeroSection({ billingCycle, onBillingChange }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-14 pb-12 sm:pt-20 sm:pb-16"
    >
      {/* Subtle Architectural Decorative Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-[#C18A55]/20 sm:h-[620px] sm:w-[620px]" />
        <div className="absolute -top-12 left-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#EFE1D1]/65 sm:h-[460px] sm:w-[460px]" />
        <div className="absolute top-12 right-[-120px] hidden h-72 w-72 rounded-full border border-[#503426]/10 lg:block" />
        <div className="absolute bottom-0 left-[-90px] hidden h-56 w-56 rounded-full border border-[#C18A55]/20 lg:block" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Small Elegant Label */}
        <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-[#503426] uppercase sm:text-[13px]">
          SIMPLE &amp; TRANSPARENT PRICING
        </p>

        {/* Main Heading */}
        <h1 className="font-display mx-auto max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#382A24] text-balance sm:text-5xl lg:text-[3.5rem]">
          Choose the Perfect Plan for You
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#6B5347] sm:text-lg">
          Flexible plans designed to help you grow smarter and achieve more.
        </p>

        {/* Monthly / Yearly Billing Toggle */}
        <div className="mt-9 flex flex-col items-center gap-3.5">
          <div
            role="group"
            aria-label="Billing frequency"
            className="inline-flex items-center rounded-xl border border-[#503426]/15 bg-[#EFE1D1] p-1.5 shadow-inner"
          >
            <button
              type="button"
              aria-pressed={billingCycle === 'monthly'}
              onClick={() => onBillingChange('monthly')}
              className={`btn-transition rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#503426] text-white shadow-sm'
                  : 'text-[#382A24] hover:text-[#503426]'
              }`}
            >
              Monthly
            </button>

            <button
              type="button"
              aria-pressed={billingCycle === 'yearly'}
              onClick={() => onBillingChange('yearly')}
              className={`btn-transition inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'yearly'
                  ? 'bg-[#503426] text-white shadow-sm'
                  : 'text-[#382A24] hover:text-[#503426]'
              }`}
            >
              <span>Yearly</span>
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-bold tracking-wide transition-colors ${
                  billingCycle === 'yearly'
                    ? 'bg-[#C18A55] text-[#2A1D17]'
                    : 'bg-[#FFFFFF]/80 text-[#503426]'
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>

          {/* Highlighted Yearly Savings Message */}
          <p
            aria-live="polite"
            className="text-sm font-medium text-[#503426]"
          >
            {billingCycle === 'yearly' ? (
              <span>
                Yearly billing active — enjoy up to <strong className="font-semibold text-[#382A24]">20% savings</strong> across annual plans.
              </span>
            ) : (
              <span>
                Switch to yearly billing to save up to <strong className="font-semibold text-[#382A24]">₹2,398 every year</strong>.
              </span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
