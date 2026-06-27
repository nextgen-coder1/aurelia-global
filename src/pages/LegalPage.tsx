import React from "react";
import { ShieldCheck, ChevronRight, Scale, Landmark, FileText, HeartHandshake } from "lucide-react";

interface LegalPageProps {
  subRoute: string;
  setRoute: (route: string) => void;
}

export default function LegalPage({ subRoute, setRoute }: LegalPageProps) {
  
  // Custom Left Menu Topics
  const topics = [
    { id: "privacy", label: "Privacy Policy", icon: <ShieldCheck className="w-4 h-4 text-[#0057FF]" /> },
    { id: "terms", label: "Terms of Service", icon: <Scale className="w-4 h-4 text-gray-500" /> },
    { id: "aml", label: "AML Policy", icon: <Landmark className="w-4 h-4 text-red-600" /> },
    { id: "kyc", label: "KYC Rules", icon: <FileText className="w-4 h-4 text-emerald-600" /> },
    { id: "cookies", label: "Cookie Policy", icon: <HeartHandshake className="w-4 h-4 text-amber-600" /> },
    { id: "refund", label: "Refund Guidelines", icon: <Scale className="w-4 h-4 text-indigo-600" /> },
    { id: "risk", label: "Risk Disclosures", icon: <ShieldCheck className="w-4 h-4 text-gray-700" /> },
    { id: "compliance", label: "Compliance &amp; TCS", icon: <Landmark className="w-4 h-4 text-[#0057FF]" /> },
    { id: "accessibility", label: "Accessibility Act", icon: <HeartHandshake className="w-4 h-4 text-emerald-500" /> },
  ];

  // Active topic mapping based on URL hash / route
  const getActiveTopicId = () => {
    switch (subRoute) {
      case "privacy": return "privacy";
      case "terms": return "terms";
      case "aml": return "aml";
      case "kyc": return "kyc";
      case "cookies": return "cookies";
      case "refund": return "refund";
      case "risk": return "risk";
      case "compliance": return "compliance";
      case "accessibility": return "accessibility";
      default: return "privacy";
    }
  };

  const activeTopicId = getActiveTopicId();

  // 1. PRIVACY CONTENT
  const renderPrivacy = () => (
    <div className="space-y-6 text-left">
      <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">Privacy Policy &amp; Zero-Leak Ledger</h2>
      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
        Last Updated: June 20, 2026. This Privacy Statement describes how Aurelia Global Inc. processes, secures, and protects the personal credentials of our elite platform members.
      </p>
      <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
        <p>
          <strong>1. Data Minimization Protocol:</strong> Aurelia operates on a data minimization mandate. We do not store, distribute, or rent transaction histories or personal wealth vectors to third-party marketing networks. All operational data is stored under end-to-end TLS 1.3 encryption layers.
        </p>
        <p>
          <strong>2. Cryptographic Security &amp; Biometrics:</strong> When initiating Face-ID scanning for CVV verification, biometric verification is executed entirely client-side via your hardware. Biometric data never exits the sandbox or transits across network pipelines.
        </p>
        <p>
          <strong>3. Shared Compliance Information:</strong> To satisfy national regulatory requirements (e.g. RBI LRS limits and FinCEN checks), encrypted compliance hashes are matched against authorized bureau networks under secure zero-knowledge protocols.
        </p>
      </div>
    </div>
  );

  // 2. TERMS OF SERVICE
  const renderTerms = () => (
    <div className="space-y-6 text-left">
      <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">Terms of Service &amp; Operational Statutes</h2>
      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
        Last Updated: June 20, 2026. By accessing or utilizing the Aurelia Global private platform, you accept these operational statutes.
      </p>
      <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
        <p>
          <strong>1. Invitation-Only Criteria:</strong> Aurelia is a bespoke software platform, not an insured bank. Financial custody, currency conversions, and line of credit underwritings are executed through licensed banking partners and credit bureaus.
        </p>
        <p>
          <strong>2. Authorized Usage &amp; Quorums:</strong> Members are solely responsible for coordinating signatures on their multi-signature vault accounts. Aurelia holds zero liability for transfers executed in compliance with user-defined multi-sig quorum rules.
        </p>
        <p>
          <strong>3. Hardware Artifact Custody:</strong> Upon approval, physical metallic cards are custom minted for the member. Cards are non-transferable and remain the property of the issuing partner network. Loss or compromise must be declared instantly via our emergency freeze portal.
        </p>
      </div>
    </div>
  );

  // 3. AML POLICY
  const renderAml = () => (
    <div className="space-y-6 text-left">
      <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">Anti-Money Laundering (AML) Compliance Standard</h2>
      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
        Aurelia Global enforces strict international Anti-Money Laundering and Counter-Terrorism Financing standards.
      </p>
      <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
        <p>
          <strong>1. Automated Transaction Monitoring:</strong> All cross-border settlements and high-throughput transfers are monitored in real-time by automated pattern-analysis nodes to flag anomalies, unauthorized source origins, or sanctions list matches.
        </p>
        <p>
          <strong>2. Sovereign Underwriting Policies:</strong> In compliance with international capital safety standard, Aurelia maintains strict transaction caps and audits on transfers outbound to non-cooperative jurisdictions.
        </p>
      </div>
    </div>
  );

  // 4. KYC POLICY
  const renderKyc = () => (
    <div className="space-y-6 text-left">
      <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">Know Your Customer (KYC) Identity Matching</h2>
      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
        We require comprehensive identity verification prior to provisioning hardware card artifacts.
      </p>
      <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
        <p>
          <strong>1. Identity Verification Requirements:</strong> Approved candidates are required to submit secure photographic identity documents and verification credentials. These are securely checked against local partner bureaus.
        </p>
        <p>
          <strong>2. Soft-Credit Matching:</strong> Our integration leverages specialized Equifax and TransUnion pipelines to confirm client metrics and history under a soft credit check, protecting the member’s overall score status.
        </p>
      </div>
    </div>
  );

  // 5. COOKIE POLICY
  const renderCookies = () => (
    <div className="space-y-6 text-left">
      <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">Cookie &amp; Client-Side Preferences Statement</h2>
      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
        Aurelia utilizes cookies and secure browser storage strictly to retain client-side app preferences.
      </p>
      <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
        <p>
          <strong>1. No Tracking Cookies:</strong> We do not deploy advertising, analytical tracking, or third-party behavioral cookies across our website. Browser memory (local storage) is used solely for secure UI routing states.
        </p>
      </div>
    </div>
  );

  // 6. REFUND POLICY
  const renderRefund = () => (
    <div className="space-y-6 text-left">
      <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">Membership &amp; Minting Refund Guidelines</h2>
      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
        Our operational policy on custom card minting costs and membership fees.
      </p>
      <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
        <p>
          <strong>1. Custom Minting Fees:</strong> Because physical metallic card artifacts are custom minted upon approval, physical minting fees are non-refundable once the Zurich facility initiates physical engraving.
        </p>
        <p>
          <strong>2. Annual Subscription Fees:</strong> Annual membership fees are eligible for a full refund within 30 days of activation, provided the physical metallic card has not been actively swiped on retail networks.
        </p>
      </div>
    </div>
  );

  // 7. RISK DISCLOSURE
  const renderRisk = () => (
    <div className="space-y-6 text-left">
      <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">Risk Disclosure &amp; Asset Integrity</h2>
      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
        Comprehensive advisory on global finance, digital asset custody, and sovereign capital movement.
      </p>
      <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
        <p>
          <strong>1. Market Volatility:</strong> Conversion rates on cross-border transactions fluctuated based on macro interbank markets. While Aurelia passes pure mid-market interbank exchange pricing, members are subject to normal global exchange rate volatility.
        </p>
        <p>
          <strong>2. No Speculative Exposure:</strong> Aurelia acts solely as a financial software interface. Your liquid capital held inside partner custody accounts is held 100% in liquid reserves, protecting assets from high-risk banking speculative exposure.
        </p>
      </div>
    </div>
  );

  // 8. COMPLIANCE & TCS
  const renderCompliance = () => (
    <div className="space-y-6 text-left">
      <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">Regulatory Compliance &amp; TCS Optimization</h2>
      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
        How Aurelia Global strictly executes state-of-the-art compliance pipelines.
      </p>
      <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
        <p>
          <strong>1. Statutory LRS Reporting:</strong> Under the Liberalised Remittance Scheme (LRS), individual transfers are monitored and declared to partner bureaus to log statutory thresholds. This guarantees total peace of mind for international capital flows.
        </p>
        <p>
          <strong>2. Automatic Tax (TCS) Optimization:</strong> Our algorithms automatically optimize conversion transfers and split allocations under direct interbank routing, saving up to 5% on tax liabilities compared to traditional high-street banking markups.
        </p>
      </div>
    </div>
  );

  // 9. ACCESSIBILITY
  const renderAccessibility = () => (
    <div className="space-y-6 text-left">
      <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">Digital Accessibility Statement</h2>
      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
        Aurelia is committed to providing a high-fidelity, accessible experience for all sovereign creators.
      </p>
      <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
        <p>
          <strong>1. Standards &amp; WCAG Guidelines:</strong> Our developers continuously optimize color contrast, custom-designed alt metrics, keyboard navigation, and structural tags to meet WCAG 2.1 Level AA digital standards.
        </p>
      </div>
    </div>
  );

  return (
    <div className="bg-white min-h-[85vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header and Breadcrumbs */}
        <div className="space-y-4 text-left border-b border-[#EAEAEA] pb-10 mb-10">
          <div className="flex items-center space-x-2 text-xs font-mono tracking-wider text-gray-400 uppercase">
            <button onClick={() => setRoute("/")} className="hover:text-[#0057FF] transition-colors cursor-pointer">Aurelia</button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-500">Legal</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0057FF] font-bold uppercase">{subRoute || "Disclosures"}</span>
          </div>
          <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#111111]">
            Regulatory Disclosures &amp; Terms
          </h1>
          <p className="font-sans text-sm sm:text-base text-gray-500 font-light max-w-3xl leading-relaxed">
            Transparent frameworks underwritten by Tier-1 institutions, secure compliance ledgers, and absolute consumer protection mandates.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Navigation Sidebar */}
          <div className="lg:col-span-4 space-y-2">
            <div className="sticky top-28 bg-[#FAFAFA] border border-[#EAEAEA] rounded-3xl p-5 text-left space-y-1.5">
              <span className="font-mono text-[9px] font-bold text-[#111111] uppercase tracking-widest block mb-3 px-3">Compliance Matrix</span>
              {topics.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setRoute(`/legal/${t.id}`)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-sans text-xs font-semibold transition-all flex items-center justify-between border cursor-pointer ${
                    activeTopicId === t.id
                      ? "bg-white border-[#0057FF] text-[#0057FF] shadow-sm"
                      : "bg-transparent border-transparent text-gray-500 hover:text-[#0057FF]"
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    {t.icon}
                    <span>{t.label}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${activeTopicId === t.id ? "translate-x-1" : ""}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Core Content */}
          <div className="lg:col-span-8 bg-white border border-[#EAEAEA] rounded-3xl p-6 sm:p-10 shadow-sm min-h-[500px]">
            {activeTopicId === "privacy" && renderPrivacy()}
            {activeTopicId === "terms" && renderTerms()}
            {activeTopicId === "aml" && renderAml()}
            {activeTopicId === "kyc" && renderKyc()}
            {activeTopicId === "cookies" && renderCookies()}
            {activeTopicId === "refund" && renderRefund()}
            {activeTopicId === "risk" && renderRisk()}
            {activeTopicId === "compliance" && renderCompliance()}
            {activeTopicId === "accessibility" && renderAccessibility()}
          </div>

        </div>

      </div>
    </div>
  );
}
