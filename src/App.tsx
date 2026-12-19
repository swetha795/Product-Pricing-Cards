import { useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PlanComparison } from './components/PlanComparison';
import { PlanSelectionModal } from './components/PlanSelectionModal';
import { PricingCard } from './components/PricingCard';
import { BillingCycle, PRICING_PLANS, PricingPlan } from './data/pricingData';

export default function App() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

  const popularPlan = PRICING_PLANS.find((plan) => plan.isPopular) ?? PRICING_PLANS[1];
  const businessPlan = PRICING_PLANS[2];

  return (
    <div className="flex min-h-screen flex-col bg-[#F5EDE4] text-[#382A24]">
      <Header onStartTrial={() => setSelectedPlan(popularPlan)} />

      <main className="flex-1">
        <HeroSection
          billingCycle={billingCycle}
          onBillingChange={setBillingCycle}
        />

        {/* Pricing Cards Grid */}
        <section
          id="pricing"
          aria-label="Subscription pricing plans"
          className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8"
        >
          <div className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                billingCycle={billingCycle}
                onSelectPlan={(chosen) => setSelectedPlan(chosen)}
              />
            ))}
          </div>

          <p className="mt-8 text-center text-xs font-medium text-[#6B5347] sm:text-sm">
            14-day free trial included on all plans · Instant upgrades · Cancel with one click
          </p>
        </section>

        <PlanComparison />
        <FaqSection />
      </main>

      <Footer onContactSales={() => setSelectedPlan(businessPlan)} />

      <PlanSelectionModal
        selectedPlan={selectedPlan}
        billingCycle={billingCycle}
        onBillingChange={setBillingCycle}
        onPlanChange={(nextPlan) => setSelectedPlan(nextPlan)}
        onClose={() => setSelectedPlan(null)}
      />
    </div>
  );
}
