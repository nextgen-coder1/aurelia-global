export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  features: string[];
  imageType: "premium" | "black" | "business" | "virtual";
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface BenefitCategory {
  title: string;
  benefits: Benefit[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Eligibility" | "Verification" | "Credit Check" | "International Payments" | "Membership" | "Security" | "Privacy" | "Waitlist";
}

export interface WaitlistFormData {
  // Step 1: Basic
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  country: string;
  state: string;
  city: string;

  // Step 2: Financial
  occupation: string;
  companyName: string;
  annualIncome: string;
  monthlyIncome: string;
  netWorth: string;
  existingCreditCards: string;
  preferredCard: string;
  referralCode: string;
  linkedinProfile: string;
  panNumber: string;
  dateOfBirth: string;

  // Step 3: Identity
  passportCountry: string;
  nationality: string;
  whyApply: string;
  consent: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface VerificationStatus {
  step: "idle" | "otp" | "bureau" | "fraud" | "risk" | "done";
  otpSent: boolean;
  otpVerified: boolean;
  otpValue: string;
  verificationResult: {
    status: "Approved" | "Waitlisted" | null;
    explanation: string;
    timestamp: string;
  } | null;
}
