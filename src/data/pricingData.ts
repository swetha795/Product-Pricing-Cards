export type BillingCycle = 'monthly' | 'yearly';

export type PlanId = 'starter' | 'professional' | 'business';

export interface PricingPlan {
  id: PlanId;
  name: string;
  description: string;
  monthlyPrice: string;
  yearlyPrice: string;
  monthlyRaw: number;
  yearlyRaw: number;
  yearlySavings: string;
  badge?: string;
  badgeVariant?: 'popular' | 'value';
  isPopular?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Essential tools for solo creators and early-stage projects finding their rhythm.',
    monthlyPrice: '₹199',
    yearlyPrice: '₹1,990',
    monthlyRaw: 199,
    yearlyRaw: 1990,
    yearlySavings: 'Save ₹398/year',
    ctaLabel: 'Get Started',
    features: [
      'Up to 3 active project workspaces',
      '5 GB encrypted cloud storage',
      'Core analytics & weekly summary reports',
      'Standard email support (24-hr response)',
      'CSV and PDF data exports',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Advanced workflows and automation built for growing teams scaling faster.',
    monthlyPrice: '₹499',
    yearlyPrice: '₹4,790',
    monthlyRaw: 499,
    yearlyRaw: 4790,
    yearlySavings: 'Save ₹1,198/year',
    badge: 'POPULAR',
    badgeVariant: 'popular',
    isPopular: true,
    ctaLabel: 'Choose Pro',
    features: [
      'Unlimited active project workspaces',
      '50 GB encrypted cloud storage',
      'Real-time analytics & custom dashboards',
      'Priority chat & email support',
      'REST API access & automated workflows',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    description: 'Enterprise-grade governance, security, and dedicated guidance at scale.',
    monthlyPrice: '₹999',
    yearlyPrice: '₹9,590',
    monthlyRaw: 999,
    yearlyRaw: 9590,
    yearlySavings: 'Save ₹2,398/year',
    badge: 'BEST VALUE',
    badgeVariant: 'value',
    ctaLabel: 'Get Started',
    features: [
      'Unlimited team seats & granular roles',
      '500 GB cloud storage & full audit logs',
      'Dedicated customer success strategist',
      'Custom SLA & single sign-on (SSO)',
      'White-label client portals & branding',
    ],
  },
];

export interface ComparisonRow {
  capability: string;
  starter: string;
  professional: string;
  business: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: 'Active Workspaces',
    starter: 'Up to 3',
    professional: 'Unlimited',
    business: 'Unlimited',
  },
  {
    capability: 'Team Members',
    starter: '1 member',
    professional: 'Up to 10',
    business: 'Unlimited',
  },
  {
    capability: 'Cloud Storage',
    starter: '5 GB',
    professional: '50 GB',
    business: '500 GB',
  },
  {
    capability: 'Automated Workflows',
    starter: '—',
    professional: 'Up to 25 rules',
    business: 'Unlimited',
  },
  {
    capability: 'Custom Roles & SSO',
    starter: '—',
    professional: 'Basic roles',
    business: 'Full RBAC + SAML SSO',
  },
  {
    capability: 'Support SLA',
    starter: '24-hour email',
    professional: 'Priority 4-hour',
    business: 'Dedicated strategist',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-switch',
    question: 'Can I switch between monthly and yearly billing anytime?',
    answer:
      'Yes. You can move from monthly to yearly billing whenever you choose and immediately receive the annual rate. If you downgrade or cancel, your current billing period remains active until its end date.',
  },
  {
    id: 'faq-trial',
    question: 'Is there a free trial before I get charged?',
    answer:
      'Every plan includes a full 14-day trial with no commitment required. You can test workspaces, exports, and team workflows before selecting your preferred billing schedule.',
  },
  {
    id: 'faq-currency',
    question: 'What payment methods are accepted for INR plans?',
    answer:
      'We support UPI, major Indian debit and credit cards, net banking, and corporate invoicing on annual Business plans. All invoices include clear GST breakdowns.',
  },
  {
    id: 'faq-upgrade',
    question: 'What happens to my data if I upgrade from Starter to Professional?',
    answer:
      'Your existing workspaces, reports, and cloud files transfer seamlessly the moment you upgrade, with zero downtime or reconfiguration.',
  },
];
