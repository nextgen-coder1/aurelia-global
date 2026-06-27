import { Product, BenefitCategory, FAQItem } from "./types";

export const products: Product[] = [
  {
    id: "premium-card",
    name: "Premium Card",
    subtitle: "Designed for international professionals.",
    description: "A borderless high-limit card optimized for cross-border professional life. Build credit internationally, spend in any currency without friction, and earn curated global rewards.",
    features: [
      "No Foreign Transaction Fees",
      "Complimentary LoungeKey Pass",
      "Curated Hotel Collection Privileges",
      "Dynamic Virtual Card Issuance"
    ],
    imageType: "premium"
  },
  {
    id: "black-card",
    name: "Black Card",
    subtitle: "Strictly Invitation Only.",
    description: "The peak of bespoke global finance. An ultra-dense, pure-metal physical artifact that grants access to Aurelia's most exclusive networks, private aviation, and unconstrained liquidity.",
    features: [
      "Bespoke 24/7/365 Attache",
      "Unlimited First-Class Lounge & Concierge",
      "Guaranteed Five-Star Upgrades & Amenities",
      "Private Jet & Superyacht Charter Desk"
    ],
    imageType: "black"
  },
  {
    id: "business-card",
    name: "Business Card",
    subtitle: "Designed for founders and enterprise companies.",
    description: "Empower your global enterprise with seamless multi-signature digital vaults, custom expense controls, high cash-back rewards, and instant cross-border settlement rails.",
    features: [
      "Multi-Signature Secure Wallets",
      "Unlimited Employee Virtual Cards",
      "Zero Forex Corporate Expense Management",
      "API Integration & Intelligent Bookkeeping"
    ],
    imageType: "business"
  },
  {
    id: "virtual-card",
    name: "Virtual Card",
    subtitle: "Instant global digital payments.",
    description: "Instantaneous, secure card generation directly integrated with Face-ID and secure blockchain liquidity. Generate localized single-use merchant tokens or recurring subscription vaults.",
    features: [
      "Face-ID Tokenization",
      "Single-Use Burner Cryptography",
      "Real-time Balance Multi-currency Mapping",
      "Instant Provisioning to Apple Pay"
    ],
    imageType: "virtual"
  }
];

export const benefitsData: BenefitCategory[] = [
  {
    title: "Airport & Travel Luxury",
    benefits: [
      {
        id: "b1",
        title: "Unlimited Global Airport Lounge Access",
        description: "Unlimited complimentary entry to over 1,400 exclusive airport lounges worldwide, including Centurion, Plaza Premium, and Priority Pass networks.",
        iconName: "Plane"
      },
      {
        id: "b2",
        title: "Airport Meet & Greet Concierge",
        description: "A fast-track personal escort through customs, immigration, and security at major international transit hubs.",
        iconName: "ShieldAlert" // Let's use custom lucide names and map them in components!
      },
      {
        id: "b3",
        title: "Complimentary Luxury Airport Transfers",
        description: "Private chauffeur-driven transfers in premium electric vehicles or luxury sedans to and from your hotel or residence.",
        iconName: "Car"
      },
      {
        id: "b4",
        title: "Private Jet & Yacht Charter Access",
        description: "Direct instant booking privileges and preferred member rates for premier private aviation and superyacht charters.",
        iconName: "Anchor"
      },
      {
        id: "b5",
        title: "Five-Star Hotel Elite Upgrade",
        description: "Complimentary room upgrades, late check-outs, luxury breakfasts, and $100 resort credits at partner world-class hotels.",
        iconName: "Hotel"
      }
    ]
  },
  {
    title: "Financial Infrastructure",
    benefits: [
      {
        id: "b6",
        title: "Zero Forex Markup",
        description: "Spend in any country at the pure interbank mid-market exchange rate without any hidden markup fees or commissions.",
        iconName: "Percent"
      },
      {
        id: "b7",
        title: "High Air Miles Rewards",
        description: "Accelerated miles collection on premium flights, five-star accommodations, and corporate spending, transferable to top global airlines.",
        iconName: "Award"
      },
      {
        id: "b8",
        title: "Blockchain Cross Border Settlement",
        description: "Execute ultra-fast, highly secure international business transactions using digital asset settlement and tokenized capital.",
        iconName: "Cpu"
      },
      {
        id: "b9",
        title: "Smart RBI LRS Tracker",
        description: "Automated real-time compliance tracker for Liberalised Remittance Scheme limits and tax-collected-at-source (TCS) optimization.",
        iconName: "BarChart"
      },
      {
        id: "b10",
        title: "Multi Signature Digital Vault",
        description: "Secured decentralized vault requiring multi-factor or multi-party hardware consensus for institutional-grade asset safety.",
        iconName: "Lock"
      }
    ]
  },
  {
    title: "Lifestyle",
    benefits: [
      {
        id: "b11",
        title: "24×7 Lifestyle Concierge",
        description: "Your absolute personal attaché for sold-out events, Michelin-starred tables, exclusive gallery openings, and emergency worldwide support.",
        iconName: "Compass"
      },
      {
        id: "b12",
        title: "Real-Time Credit Profile",
        description: "Seamless on-demand dashboard highlighting global credit indices, internal liquidity analytics, and elite card limit projections.",
        iconName: "Activity"
      },
      {
        id: "b13",
        title: "Luxury Brand Priority Access",
        description: "Private private-salon invitations, early product drops, and exclusive waiting list skips at iconic global fashion houses.",
        iconName: "Sparkles"
      },
      {
        id: "b14",
        title: "Invitation Only Networking Club",
        description: "Unrestricted access to regional high-profile summits, dynamic founder gatherings, and curated peer-to-peer digital masterminds.",
        iconName: "Users"
      },
      {
        id: "b15",
        title: "Dynamic Face-ID Virtual Card",
        description: "Secure card tokenization that regenerates dynamic CVV codes verified directly via mobile facial biometrics upon transaction.",
        iconName: "Smartphone"
      }
    ]
  }
];

export const faqData: FAQItem[] = [
  {
    id: "f1",
    question: "What is Aurelia and how does the invitation process work?",
    answer: "Aurelia is a premier, invitation-only global financial platform designed for high-performing professionals, founders, and enterprises. To receive an invitation, you can join our Waitlist. Our membership committee evaluates Waitlist submissions bi-weekly based on financial profiles, credit standing, and references. You can expedite the process using a private priority referral code.",
    category: "Eligibility"
  },
  {
    id: "f2",
    question: "Are there any credit bureau checks performed during the application?",
    answer: "Yes. To maintain the integrity and high liquidity limits of our membership, we conduct a secure and compliant soft credit bureau inquiry when you submit your verification. Soft inquiries do not impact your credit score. This check is crucial for our risk model to establish your custom credit capacity.",
    category: "Credit Check"
  },
  {
    id: "f3",
    question: "How long does the verification flow take after waitlist submission?",
    answer: "Our automated risk engine completes the basic identity, credit bureau, fraud prevention, and initial risk compliance scans within 10 to 15 seconds. If the initial scans meet our premium thresholds, you will see an immediate Approval. Otherwise, your application will be waitlisted and queued for manual bi-weekly committee review.",
    category: "Verification"
  },
  {
    id: "f4",
    question: "Can I use Aurelia cards for high-value international payments?",
    answer: "Absolutely. Aurelia is engineered specifically for global mobility. With zero Forex markup and direct blockchain settlement capabilities, our cards offer unlimited, friction-free liquidity in over 150 currencies. Large wire transfers or blockchain cross-border transactions are executed instantly at interbank mid-market rates.",
    category: "International Payments"
  },
  {
    id: "f5",
    question: "What travel privileges are unlocked with the Black Card?",
    answer: "The Aurelia Black Card offers unparalleled luxury travel benefits. Members enjoy unlimited, complimentary global airport lounge entries, an elite meet-and-greet concierge at 500+ international airports, complimentary premium hotel upgrades, luxury ground transfers, and direct priority access to private jet and yacht charter desks.",
    category: "Membership"
  },
  {
    id: "f6",
    question: "How does the Multi-Signature Digital Vault secure business accounts?",
    answer: "For business members, our digital vault implements multi-signature cryptography. This ensures that high-value treasury operations require verified approvals from multiple authorized corporate officers (e.g., Founders, CFOs) before execution, mitigating single-point-of-failure risks.",
    category: "Security"
  },
  {
    id: "f7",
    question: "Is my personal and financial information protected?",
    answer: "Aurelia adheres to top-tier institutional security standards. All personal information, bank data, and credit queries are encrypted at rest and in transit using bank-grade AES-256 and TLS 1.3 cryptography. We never sell your data to third parties, and we operate strictly within international privacy laws.",
    category: "Privacy"
  },
  {
    id: "f8",
    question: "Can I apply for multiple cards under the same membership?",
    answer: "Yes. Once your primary membership is approved (Premium Card or Black Card), you can instantly provision Virtual Cards from your dashboard, and if you are a company founder, you can request Aurelia Business Cards for your corporate officers with custom liquid limits.",
    category: "Waitlist"
  }
];
