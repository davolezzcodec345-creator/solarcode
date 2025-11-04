export interface PricingTier {
  name: string;
  price: {
    monthly: number;
    yearly: number;
  };
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
  powerHours?: number;
  marketplaceCredits?: number;
}

export const pricingData: PricingTier[] = [
  {
    name: "Free",
    price: {
      monthly: 0,
      yearly: 0,
    },
    description: "Perfect for getting started",
    features: [
      "30 AI generations per month",
      "Basic components",
      "Community support",
      "1 project",
    ],
    cta: "Start Free",
  },
  {
    name: "Pro",
    price: {
      monthly: 19,
      yearly: 180,
    },
    description: "For individual developers",
    features: [
      "500 AI generations per month",
      "Advanced components",
      "Priority support",
      "5 projects",
      "Custom domains",
      "Analytics dashboard",
    ],
    cta: "Get Started",
    powerHours: 5,
    marketplaceCredits: 50,
  },
  {
    name: "Team",
    price: {
      monthly: 49,
      yearly: 470,
    },
    description: "For small teams",
    features: [
      "Unlimited AI generations",
      "All components",
      "24/7 support",
      "Unlimited projects",
      "Team collaboration",
      "Advanced analytics",
      "API access",
    ],
    popular: true,
    cta: "Start Team Trial",
    powerHours: 20,
    marketplaceCredits: 200,
  },
  {
    name: "Enterprise",
    price: {
      monthly: 99,
      yearly: 950,
    },
    description: "For large organizations",
    features: [
      "Everything in Team",
      "Dedicated account manager",
      "Custom integrations",
      "SLA guarantee",
      "Advanced security",
      "White-label options",
    ],
    cta: "Contact Sales",
    powerHours: 50,
    marketplaceCredits: 500,
  },
];