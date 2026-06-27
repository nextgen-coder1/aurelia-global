import React, { useState } from "react";
import { ChevronRight, Shield, Sparkles, Compass, Landmark, DollarSign, Activity, Lock, Users, ArrowUpRight } from "lucide-react";

interface SolutionsPageProps {
  subRoute: string;
  setRoute: (route: string) => void;
  onJoinWaitlist: () => void;
}

export default function SolutionsPage({ subRoute, setRoute, onJoinWaitlist }: SolutionsPageProps) {
  const [activeTab, setActiveTab] = useState<"cross-border" | "compliance" | "security">("cross-border");

  // Render Page Header
  const renderHeader = (title: string, subtitle: string) => (
    <div className="space-y-4 text-left border-b border-[#EAEAEA] pb-10 mb-10">
      <div className="flex items-center space-x-2 text-xs font-mono tracking-wider text-gray-400 uppercase">
        <button onClick={() => setRoute("/")} className="hover:text-[#0057FF] transition-colors cursor-pointer">Aurelia</button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-500">Solutions</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#0057FF] font-bold uppercase">{subRoute || "Bespoke Services"}</span>
      </div>
      <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#111111]">
        {title}
      </h1>
      <p className="font-sans text-sm sm:text-base text-gray-500 font-light max-w-3xl leading-relaxed">
        {subtitle}
      </p>
    </div>
  );

  return (
    <div className="bg-white min-h-[85vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {subRoute === "benefits" ? (
          // Elite Benefits Specific Page
          <div className="space-y-12">
            {renderHeader("Elite Membership Benefits", "Sovereign global mobility paired with curated lifestyle craftsmanship.")}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              
              <div className="border border-[#EAEAEA] rounded-3xl p-6 bg-white space-y-4 shadow-sm hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0057FF]">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-sans font-bold text-base text-[#111111]">Unlimited Lounge Freedom</h3>
                <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                  Enjoy complimentary VIP lounge entry at 1,400+ international hubs for you and up to two guests. Built-in Priority Pass integration matches your physical card artifact seamlessly.
                </p>
              </div>

              <div className="border border-[#EAEAEA] rounded-3xl p-6 bg-white space-y-4 shadow-sm hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-sans font-bold text-base text-[#111111]">Zurich Metallic Minting</h3>
                <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                  Upon onboarding, we custom engraves your custom metallic card artifact. Styled in weighted high-density brushed steel or pure mirror-finish Obsidian black.
                </p>
              </div>

              <div className="border border-[#EAEAEA] rounded-3xl p-6 bg-white space-y-4 shadow-sm hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="font-sans font-bold text-base text-[#111111]">Personal Attaché Team</h3>
                <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                  A dedicated team of concierge specialists ready 24/7. Instantly reserve hard-to-book tables, charter flights, and coordinate custom airport terminal transfers.
                </p>
              </div>

            </div>
          </div>
        ) : (
          // Solutions Overview / How it Works / Core Tech Page
          <div className="space-y-12">
            {subRoute === "how-it-works" ? (
              renderHeader("How Onboarding Operates", "Transparent, automated underwriting designed to respect your time.")
            ) : (
              renderHeader("Fintech Architecture & Solutions", "Direct liquidity clearing pipelines bypassing legacy correspondent delays.")
            )}

            {/* Interactive Solutions Tabs & Flows */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
              
              {/* Tab Selector & Explanatory Texts (7-cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-[#EAEAEA] space-x-1">
                  <button
                    onClick={() => setActiveTab("cross-border")}
                    className={`flex-1 py-3 rounded-xl font-sans text-xs font-bold transition-all cursor-pointer uppercase tracking-wider ${
                      activeTab === "cross-border"
                        ? "bg-white text-[#0057FF] shadow-sm border border-gray-150"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    1. Cross-Border
                  </button>
                  <button
                    onClick={() => setActiveTab("compliance")}
                    className={`flex-1 py-3 rounded-xl font-sans text-xs font-bold transition-all cursor-pointer uppercase tracking-wider ${
                      activeTab === "compliance"
                        ? "bg-white text-[#0057FF] shadow-sm border border-gray-150"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    2. LRS Compliance
                  </button>
                  <button
                    onClick={() => setActiveTab("security")}
                    className={`flex-1 py-3 rounded-xl font-sans text-xs font-bold transition-all cursor-pointer uppercase tracking-wider ${
                      activeTab === "security"
                        ? "bg-white text-[#0057FF] shadow-sm border border-gray-150"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    3. Multi-Sig Vaults
                  </button>
                </div>

                <div className="space-y-4">
                  {activeTab === "cross-border" && (
                    <div className="space-y-4 bg-white border border-[#EAEAEA] rounded-3xl p-6 sm:p-8 shadow-sm">
                      <h3 className="font-sans font-bold text-lg text-[#111111]">Pure Exchange Pricing without Markups</h3>
                      <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                        Legacy banks route cross-border transfers through a complex web of intermediary nodes, embedding high spreads. Aurelia maps capital directly across liquidity pools to execute SWIFT/SEPA transfers in minutes at pure interbank rates.
                      </p>
                      <div className="grid grid-cols-2 gap-4 border-t border-gray-150 pt-4 text-xs font-mono">
                        <div>
                          <span className="text-gray-400 block font-sans">AURELIA FOREX SPREAD</span>
                          <span className="text-[#0057FF] font-bold">0.00% (Interbank Match)</span>
                        </div>
                        <div>
                          <span className="text-gray-400 block font-sans">SETTLEMENT TIMELINE</span>
                          <span className="text-emerald-600 font-bold">Under 2 Minutes</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "compliance" && (
                    <div className="space-y-4 bg-white border border-[#EAEAEA] rounded-3xl p-6 sm:p-8 shadow-sm">
                      <h3 className="font-sans font-bold text-lg text-[#111111]">LRS TCS Automated Structuring</h3>
                      <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                        Our platform automatically structures outbound transfers to comply with Liberalised Remittance Scheme guidelines. By managing transaction thresholds in real-time, we optimize tax liabilities and save you up to 5% instantly on TCS taxes.
                      </p>
                      <div className="grid grid-cols-2 gap-4 border-t border-gray-150 pt-4 text-xs font-mono">
                        <div>
                          <span className="text-gray-400 block font-sans">COMPLIANCE LEDGER</span>
                          <span className="text-[#0057FF] font-bold">Real-time Automated Logging</span>
                        </div>
                        <div>
                          <span className="text-gray-400 block font-sans">TAX LIABILITIES</span>
                          <span className="text-emerald-600 font-bold">Optimized Automatically</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "security" && (
                    <div className="space-y-4 bg-white border border-[#EAEAEA] rounded-3xl p-6 sm:p-8 shadow-sm">
                      <h3 className="font-sans font-bold text-lg text-[#111111]">Decentralized Multi-Sig Vaults</h3>
                      <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                        For treasury outlays exceeding $250k, Aurelia requires cryptographic consensus across multiple keys. By separating signing nodes onto secure servers, we eliminate singular vectors of attack and protect your assets from compromise.
                      </p>
                      <div className="grid grid-cols-2 gap-4 border-t border-gray-150 pt-4 text-xs font-mono">
                        <div>
                          <span className="text-gray-400 block font-sans">CONSENSUS ARCHITECTURE</span>
                          <span className="text-[#0057FF] font-bold">Multi-Sig HSM Ledger</span>
                        </div>
                        <div>
                          <span className="text-gray-400 block font-sans">LEAK PROTECTION</span>
                          <span className="text-emerald-600 font-bold">Zero-Knowledge Secure</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Graphic Flow Representation (5-cols) */}
              <div className="lg:col-span-5 bg-gray-50 border border-[#EAEAEA] rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0057FF]/5 to-transparent rounded-full" />
                <h4 className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-widest">Underwriting Flow Node</h4>
                
                <div className="space-y-4 relative z-10 text-xs">
                  <div className="flex items-center space-x-3 p-3 bg-white border border-[#EAEAEA] rounded-xl shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center font-mono font-bold text-[#0057FF]">01</div>
                    <div>
                      <p className="font-sans font-bold text-[#111111]">Instant Soft Credit Inquiry</p>
                      <p className="font-sans text-[10px] text-gray-400 font-light">Soft-pull bureaus matched in &lt;10s</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-white border border-[#EAEAEA] rounded-xl shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center font-mono font-bold text-[#0057FF]">02</div>
                    <div>
                      <p className="font-sans font-bold text-[#111111]">Direct Interbank Clearing</p>
                      <p className="font-sans text-[10px] text-gray-400 font-light">Raw conversion rates matched directly</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-white border border-[#EAEAEA] rounded-xl shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center font-mono font-bold text-[#0057FF]">03</div>
                    <div>
                      <p className="font-sans font-bold text-[#111111]">Zurich Card Artifact Mint</p>
                      <p className="font-sans text-[10px] text-gray-400 font-light">Engraved weighted metal dispatched</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
