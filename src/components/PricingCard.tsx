import { Check } from 'lucide-react';
import { BillingCycle, PricingPlan } from '../data/pricingData';

interface PricingCardProps {
  plan: PricingPlan;
  billingCycle: BillingCycle;
  onSelectPlan: (plan: PricingPlan) => void;
}

export function PricingCard({ plan, billingCycle, onSelectPlan }: PricingCardProps) {
  const isYearly = billingCycle === 'yearly';
  const displayedPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  const billingPeriodLabel = isYearly ? '/year' : '/month';
  const billingDetail = isYearly
    ? `Billed annually · ${plan.yearlySavings}`
    : 'Billed monthly · Cancel anytime';

  return (
    <article
      aria-labelledby={`plan-title-${plan.id}`}
      className={`pricing-card ${plan.isPopular ? 'pricing-card--popular' : ''}`}
    >
      {/* Subtle Top Caramel Accent Line on Popular Card */}
      {plan.isPopular && (
        <div
          aria-hidden="true"
          className="absolute top-0 right-6 left-6 h-1 rounded-b-full bg-[#C18A55]"
        />
      )}

      {/* Plan Header & Optional Badge */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2
            id={`plan-title-${plan.id}`}
            className="font-display text-2xl font-bold tracking-tight text-[#382A24] sm:text-[1.75rem]"
          >
            {plan.name}
          </h2>
        </div>

        {plan.badge && (
          <span
            className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] whitespace-nowrap shrink-0 ${
              plan.badgeVariant === 'popular'
                ? 'bg-[#C18A55] text-[#2A1D17]'
                : 'border border-[#C18A55]/55 bg-[#EFE1D1] text-[#503426]'
            }`}
          >
            {plan.badge}
          </span>
        )}
      </div>

      {/* Short Description */}
      <p className="mt-2.5 min-h-[3rem] text-sm leading-relaxed text-[#6B5347]">
        {plan.description}
      </p>

      {/* Price & Dynamic Billing Period */}
      <div className="mt-6">
        <div
          key={`${plan.id}-${billingCycle}`}
          className="price-animate flex items-baseline gap-1.5"
        >
          <span className="font-display tabular-nums text-[2.75rem] font-bold leading-none tracking-tight text-[#503426] sm:text-5xl">
            {displayedPrice}
          </span>
          <span className="text-sm font-medium text-[#6B5347]">
            {billingPeriodLabel}
          </span>
        </div>

        <p
          className={`mt-2 text-xs font-medium ${
            isYearly ? 'text-[#503426]' : 'text-[#6B5347]'
          }`}
        >
          {billingDetail}
        </p>
      </div>

      {/* Subtle Divider */}
      <hr className="my-6 border-t border-[#503426]/12" />

      {/* Five Feature Items */}
      <ul
        aria-label={`${plan.name} plan features`}
        className="mb-8 flex flex-1 flex-col gap-3.5"
      >
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 text-sm leading-snug text-[#382A24]"
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                plan.isPopular
                  ? 'bg-[#C18A55]/25 text-[#503426]'
                  : 'bg-[#EFE1D1] text-[#503426]'
              }`}
            >
              <Check className="h-3.5 w-3.5 stroke-[2.4]" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Call-to-Action Button */}
      <button
        type="button"
        onClick={() => onSelectPlan(plan)}
        className={`btn-transition mt-auto w-full rounded-xl px-5 py-3.5 text-sm font-semibold whitespace-nowrap cursor-pointer ${
          plan.isPopular
            ? 'bg-[#503426] text-white shadow-sm hover:bg-[#3c261b]'
            : 'border border-[#503426]/25 bg-[#F5EDE4]/65 text-[#503426] hover:border-[#503426] hover:bg-[#503426] hover:text-white'
        }`}
      >
        {plan.ctaLabel}
      </button>
    </article>
  );
}
