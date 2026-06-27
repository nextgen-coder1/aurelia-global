import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, MessageSquare, ShieldAlert, Users, Sparkles, Clock, ChevronRight, CheckCircle2, ShieldCheck, HeartPulse, RefreshCw } from "lucide-react";

interface SupportPageProps {
  subRoute: string;
  setRoute: (route: string) => void;
  onJoinWaitlist: () => void;
}

export default function SupportPage({ subRoute, setRoute, onJoinWaitlist }: SupportPageProps) {
  // Emergency freeze states
  const [cardLastDigits, setCardLastDigits] = useState("");
  const [freezeReason, setFreezeReason] = useState("Lost");
  const [freezeSuccess, setFreezeSuccess] = useState(false);
  const [isFreezing, setIsFreezing] = useState(false);

  // Help center FAQ state
  const [searchQuery, setSearchQuery] = useState("");
  const helpArticles = [
    { q: "How do I trigger the Priority Pass select lounge entry?", a: "Your physical metallic Aurelia card has priority-pass capabilities encoded on its smart chip. Simply present your physical card or tap your active digital membership pass on the Priority Pass reader at the lounge check-in desk." },
    { q: "What is the maximum cross-border settlement threshold?", a: "For individual accounts under LRS compliance, the annual statutory limit is $250,000 USD. For corporate treasury accounts under direct interbank clearing, limits are structured on-demand and can scale up to $50,000,000 USD." },
    { q: "How are exchange rates calculated on transactions?", a: "Aurelia offers pure interbank pricing. We do not embed hidden spreads or Forex markups. The rate you see is the exact real-time mid-market rate provided by our Tier-1 clearing partner networks." },
    { q: "How does the decentralized multi-sig consensus vault operate?", a: "For wire transfers exceeding $250,000 USD, our ledger demands multi-signature clearance. A notification is instantly sent to your pre-authorized security partners and custody nodes. The transfer only exits the vault once the quorum matches." }
  ];

  const filteredHelp = helpArticles.filter(art => 
    art.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCardFreeze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardLastDigits || cardLastDigits.length < 4) {
      alert("Please enter the 4-digit card identifier.");
      return;
    }
    setIsFreezing(true);
    setTimeout(() => {
      setIsFreezing(false);
      setFreezeSuccess(true);
    }, 2000);
  };

  const resetFreeze = () => {
    setCardLastDigits("");
    setFreezeSuccess(false);
  };

  // Render Page Header
  const renderHeader = (title: string, subtitle: string) => (
    <div className="space-y-4 text-left border-b border-[#EAEAEA] pb-10 mb-10">
      <div className="flex items-center space-x-2 text-xs font-mono tracking-wider text-gray-400 uppercase">
        <button onClick={() => setRoute("/")} className="hover:text-[#0057FF] transition-colors cursor-pointer">Aurelia</button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-500">Support</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#0057FF] font-bold uppercase">{subRoute || "Overview"}</span>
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
        
        {subRoute === "emergency" ? (
          // Emergency Support Page
          <div className="space-y-12">
            {renderHeader("Emergency Control & Lost Card Hotline", "Immediate de-authorization and hardware card freezing portals.")}
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-start">
              
              {/* Card freeze form (7-cols) */}
              <div className="lg:col-span-7 bg-white border border-[#EAEAEA] p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
                <div className="flex items-center space-x-3 text-red-600 bg-red-50 p-4 rounded-2xl border border-red-100">
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                  <div className="text-xs">
                    <p className="font-sans font-bold">Absolute Security Directive</p>
                    <p className="font-sans text-gray-500 font-light mt-0.5">Freezing your card de-authorizes all digital tokens and rejects pending transactions instantly.</p>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {!freezeSuccess ? (
                    <motion.form
                      key="freeze-form"
                      onSubmit={handleCardFreeze}
                      className="space-y-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-gray-400 uppercase font-bold">Last 4 Digits of Physical Card</label>
                          <input
                            type="text"
                            maxLength={4}
                            value={cardLastDigits}
                            onChange={(e) => setCardLastDigits(e.target.value.replace(/\D/g, ""))}
                            placeholder="e.g. 4022"
                            className="w-full px-4 py-3 rounded-xl border border-[#EAEAEA] focus:border-red-500 focus:outline-none text-sm font-mono font-bold"
                            required
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono text-gray-400 uppercase font-bold">Incident Reason</label>
                          <select
                            value={freezeReason}
                            onChange={(e) => setFreezeReason(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-[#EAEAEA] focus:border-red-500 focus:outline-none text-sm font-sans"
                          >
                            <option value="Lost">Lost Physical Artifact</option>
                            <option value="Stolen">Stolen Card / Coerced</option>
                            <option value="Compromised">Potential Digital Breach</option>
                          </select>
                        </div>
                      </div>

                      <div className="p-4 bg-[#FAFAFA] border border-[#EAEAEA] rounded-2xl text-xs text-gray-500 font-light space-y-1.5">
                        <p className="font-bold text-[#111111]">Immediate Actions Triggered:</p>
                        <ul className="list-disc pl-4 space-y-1">
                          <li>De-authorization of hardware smart chip chip-and-pin capabilities.</li>
                          <li>Temporary hold on all recurring cross-border settlement payments.</li>
                          <li>Dispatch of urgent priority notification to our physical mint in Zurich.</li>
                        </ul>
                      </div>

                      <button
                        type="submit"
                        disabled={isFreezing}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs tracking-wider uppercase py-4 rounded-xl shadow transition-all flex items-center justify-center space-x-2 cursor-pointer"
                      >
                        {isFreezing ? (
                          <>
                            <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                            <span>Broadcasting De-Authorization Node...</span>
                          </>
                        ) : (
                          <span>De-Authorize & Freeze Card Now</span>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="freeze-success"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-6 space-y-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto text-emerald-600">
                        <ShieldCheck className="w-6 h-6 animate-bounce" />
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="font-sans font-bold text-base text-[#111111]">Card Frozen &amp; De-Authorized</h4>
                        <p className="font-sans text-xs text-gray-500 font-light max-w-sm mx-auto leading-relaxed">
                          The token associated with identifier ending in <span className="font-mono font-bold text-red-600">*{cardLastDigits}</span> has been disabled on all global merchant networks.
                        </p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-2xl text-[11px] text-gray-500 font-mono">
                        Secure Token Release Hash: <br />
                        <span className="text-[#0057FF] font-bold">AUR-DEAUTH-89A-ZURICH-CONFIRMED</span>
                      </div>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={resetFreeze}
                          className="flex-1 bg-white border border-[#EAEAEA] hover:bg-gray-50 text-gray-700 font-sans font-semibold text-xs py-3 rounded-xl transition-colors cursor-pointer"
                        >
                          Freeze Another Card
                        </button>
                        <button
                          type="button"
                          onClick={() => setRoute("/support")}
                          className="flex-1 bg-[#0057FF] text-white hover:bg-[#0A1F44] font-sans font-bold text-xs py-3 rounded-xl transition-colors cursor-pointer"
                        >
                          Return to Support Hub
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Emergency Hotline side notes (5-cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="border border-[#EAEAEA] p-6 rounded-3xl bg-[#FAFAFA] space-y-4">
                  <h4 className="font-sans font-bold text-sm text-[#111111]">Urgent Phone Underwriting Desk</h4>
                  <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                    If you do not have digital access, call our dedicated physical emergency hotline instantly to verify your biometrics verbally.
                  </p>
                  <div className="space-y-2 pt-2 text-xs">
                    <p className="font-mono text-xs font-bold text-red-600">+1 (212) 555-VIRTUAL</p>
                    <p className="font-sans text-gray-400 font-light">Global dispatch (24/7/365)</p>
                  </div>
                </div>

                <div className="border border-[#EAEAEA] p-6 rounded-3xl bg-white space-y-4">
                  <h4 className="font-sans font-bold text-sm text-[#111111]">Zero-Liability Security Commitment</h4>
                  <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                    Aurelia features absolute zero-liability guarantees. Unauthorized charges initiated following physical card loss are underwritten 100% by our partner vaults, protecting your capital completely.
                  </p>
                </div>
              </div>

            </div>
          </div>
        ) : (
          // Main Support & Help Center Page
          <div className="space-y-12">
            {renderHeader("Aurelia Assistance Office", "Connect with dedicated customer care, institutional business support, and our global help center.")}

            {/* Help Search & Status block */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
              
              {/* Help articles search (7-cols) */}
              <div className="lg:col-span-7 space-y-6">
                <h3 className="font-sans font-bold text-lg text-[#111111]">Search our Client Intelligence Database</h3>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles (e.g. Lounge entry, LRS limits, exchange rates)..."
                    className="w-full px-4 py-3.5 rounded-2xl border border-[#EAEAEA] focus:border-[#0057FF] focus:outline-none text-xs sm:text-sm bg-[#FAFAFA]"
                  />
                </div>

                <div className="space-y-4">
                  {filteredHelp.map((art, idx) => (
                    <div key={idx} className="border border-[#EAEAEA] p-5 rounded-2xl bg-white space-y-1.5">
                      <h4 className="font-sans font-bold text-xs sm:text-sm text-[#111111]">{art.q}</h4>
                      <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">{art.a}</p>
                    </div>
                  ))}
                  {filteredHelp.length === 0 && (
                    <p className="text-xs text-gray-400">No matching help articles. Try asking our AI concierge in the Member Portal!</p>
                  )}
                </div>
              </div>

              {/* Node System Status (5-cols) */}
              <div className="lg:col-span-5 bg-gray-50/70 border border-[#EAEAEA] p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <div className="flex items-center space-x-2">
                    <HeartPulse className="w-4 h-4 text-emerald-600 animate-pulse" />
                    <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-[#111111]">Aurelia System Status</h3>
                  </div>
                  <span className="font-mono text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase">Operational</span>
                </div>

                <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                  Real-time synchronization matrix across global clearing pipelines and compliance underwriting nodes.
                </p>

                <div className="space-y-3 text-xs">
                  {[
                    { node: "Card Processing & Auth", status: "Operational", lat: "4ms" },
                    { node: "Cross-Border Settlement Node A", status: "Operational", lat: "15ms" },
                    { node: "Equifax/TransUnion API Pool", status: "Operational", lat: "45ms" },
                    { node: "Swiss Mint Dispatch Queue", status: "Operational", lat: "1.2s" }
                  ].map((sys, i) => (
                    <div key={i} className="flex justify-between items-center py-1.5 border-b border-gray-200/50">
                      <span className="text-gray-600 font-sans font-light">{sys.node}</span>
                      <div className="flex items-center space-x-2 font-mono text-[10px]">
                        <span className="text-gray-400 font-light">{sys.lat}</span>
                        <span className="text-emerald-600 font-bold uppercase">{sys.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Support Matrix Channels Grid */}
            <div className="space-y-6 text-left">
              <h3 className="font-sans font-bold text-lg text-[#111111]">Dedicated Client Service Desks</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Channel 1 */}
                <div className="border border-[#EAEAEA] rounded-2xl p-6 bg-white space-y-4 flex flex-col justify-between shadow-sm">
                  <div className="space-y-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0057FF]">
                      <Phone className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-sans font-bold text-sm text-[#111111]">Private Office Attaché</h4>
                    <p className="font-mono text-xs font-bold text-[#0057FF]">+1 (800) AURELIA-GLOBAL</p>
                    <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                      Connect with human wealth managers instantly. Guaranteed no automated telephone menus.
                    </p>
                  </div>
                  <span className="font-mono text-[9px] text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md uppercase font-bold self-start mt-2">Available 24/7/365</span>
                </div>

                {/* Channel 2 */}
                <div className="border border-[#EAEAEA] rounded-2xl p-6 bg-white space-y-4 flex flex-col justify-between shadow-sm">
                  <div className="space-y-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                      <MessageSquare className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-sans font-bold text-sm text-[#111111]">WhatsApp Verification</h4>
                    <p className="font-mono text-xs font-bold text-emerald-600">+44 7700 900077</p>
                    <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                      Message our secure verified business line. Great for quick flight upgrade queries on-the-go.
                    </p>
                  </div>
                  <span className="font-mono text-[9px] text-gray-500 bg-gray-50 px-2.5 py-1 rounded-md uppercase font-bold self-start mt-2">Avg. Response 3 min</span>
                </div>

                {/* Channel 3 */}
                <div className="border border-[#EAEAEA] rounded-2xl p-6 bg-white space-y-4 flex flex-col justify-between shadow-sm">
                  <div className="space-y-3">
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                      <Users className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-sans font-bold text-sm text-[#111111]">Institutional / Business Support</h4>
                    <p className="font-mono text-xs font-bold text-indigo-600">treasury@aurelia.com</p>
                    <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                      For corporate founders, sovereign entities, and multi-sig payroll integration frameworks.
                    </p>
                  </div>
                  <span className="font-mono text-[9px] text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md uppercase font-bold self-start mt-2">Dedicated Managers</span>
                </div>

              </div>
            </div>

            {/* Quick Emergency Action Card */}
            <div className="bg-red-50/50 border border-red-100 rounded-3xl p-6 sm:p-8 text-left flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div className="space-y-1.5">
                <h4 className="font-sans font-bold text-sm text-red-700 flex items-center gap-1.5">
                  <ShieldAlert className="w-4.5 h-4.5" />
                  Lost Physical Metal Card or Virtual Token Breach?
                </h4>
                <p className="font-sans text-xs text-red-900/75 max-w-xl font-light leading-relaxed">
                  Initiate immediate physical card freeze to safeguard your funds instantly. Re-authorize and mint replacement hardware cards via your private dashboard.
                </p>
              </div>
              <button
                onClick={() => setRoute("/support/emergency")}
                className="bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs tracking-wider uppercase px-5 py-3.5 rounded-full shadow transition-all cursor-pointer whitespace-nowrap"
              >
                Go to Emergency Freeze
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
