/**
 * Leads2Cap — Centralized Pricing & Allowance Configuration
 * Static HTML fallback prices must remain synchronized with these values.
 */
window.LEADS2CAP_PRICING = {
  currency: "USD",
  setupFee: 1500,
  annualDiscountLabel: "Save 20%",
  defaultBilling: "monthly",
  websiteChat: {
    optional: true,
    includedInPlan: true,
    note: "Already have a website chatbot? Keep it. You can continue using your existing chat system or enable Leads2Cap's AI website chat at no additional subscription cost, within your plan's included allowance."
  },
  plans: {
    basic: {
      name: "Basic",
      description: "For solo operators and small teams",
      monthly: 499,
      annualMonthly: 399,
      annualTotal: 4788,
      monthlyAnnualTotal: 5988,
      annualSavings: 1200,
      setup: 1500,
      voiceMinutes: 300,
      voiceOverage: "$0.20/min",
      smsSegments: 300,
      websiteChats: 300,
      aiReceptionists: "1",
      concurrentCalls: 5,
      cta: "Get Basic"
    },
    pro: {
      name: "Pro",
      description: "For growing teams",
      monthly: 799,
      annualMonthly: 639,
      annualTotal: 7668,
      monthlyAnnualTotal: 9588,
      annualSavings: 1920,
      setup: 1500,
      voiceMinutes: 800,
      voiceOverage: "$0.18/min",
      smsSegments: 800,
      websiteChats: 800,
      aiReceptionists: "Up to 3",
      concurrentCalls: 15,
      cta: "Get Pro"
    },
    scale: {
      name: "Scale",
      description: "For multi-location teams",
      monthly: 1299,
      annualMonthly: 1039,
      annualTotal: 12468,
      monthlyAnnualTotal: 15588,
      annualSavings: 3120,
      setup: 1500,
      voiceMinutes: 1500,
      voiceOverage: "$0.15/min",
      smsSegments: 1500,
      websiteChats: 1500,
      aiReceptionists: "Up to 5",
      concurrentCalls: "Unlimited",
      cta: "Get Scale"
    },
    enterprise: {
      name: "Enterprise",
      description: "Your own private SaaS",
      monthly: null,
      annualMonthly: null,
      setup: "Custom",
      cta: "Contact Us"
    }
  }
};
