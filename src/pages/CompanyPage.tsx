import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Sparkles, Users, Award, ChevronRight, Briefcase, FileText, ArrowLeft, ArrowUpRight, CheckCircle2, Globe, Flame } from "lucide-react";

interface CompanyPageProps {
  subRoute: string;
  setRoute: (route: string) => void;
  onJoinWaitlist: () => void;
}

export default function CompanyPage({ subRoute, setRoute, onJoinWaitlist }: CompanyPageProps) {
  const [activeJob, setActiveJob] = useState<string | null>(null);
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [isApplying, setIsApplying] = useState(false);

  // Common Header & Breadcrumbs
  const renderHeader = (title: string, subtitle: string) => (
    <div className="space-y-4 text-left border-b border-[#EAEAEA] pb-10 mb-10">
      <div className="flex items-center space-x-2 text-xs font-mono tracking-wider text-gray-400 uppercase">
        <button onClick={() => setRoute("/")} className="hover:text-[#0057FF] transition-colors cursor-pointer">Aurelia</button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-500">Company</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#0057FF] font-bold">{title}</span>
      </div>
      <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#111111]">
        {title}
      </h1>
      <p className="font-sans text-base text-gray-500 font-light max-w-3xl leading-relaxed">
        {subtitle}
      </p>
    </div>
  );

  // 1. ABOUT PAGE
  const renderAbout = () => (
    <div className="space-y-12">
      {renderHeader("About Aurelia Global", "Established as an independent private financial office to service the requirements of sovereign builders, founders, and international professionals.")}
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">
            Our Foundational Principle
          </h2>
          <p className="font-sans text-sm text-gray-600 leading-relaxed font-light">
            Aurelia Global was founded to resolve a singular friction: legacy banking infrastructure fails to service the real-time cross-border lifestyle of the modern high-net-worth individual. Legacy institutions operate on siloed jurisdictions, slow manual compliance workflows, and punitive Forex margins.
          </p>
          <p className="font-sans text-sm text-gray-600 leading-relaxed font-light">
            We operate as an agile financial technology layer. Through direct integration with international liquidity networks, zero-knowledge KYC matching systems, and institutional-grade custody vaults, we deliver unconstrained capital movement.
          </p>
          <div className="bg-gray-50 rounded-2xl p-6 border border-[#EAEAEA] space-y-2">
            <span className="font-mono text-[10px] font-bold text-[#0057FF] uppercase">Platform Integrity</span>
            <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
              We do not engage in proprietary high-risk speculative trading or asset rehypothecation. Member balances are held in highly liquid cash equivalents inside Tier-1 partner custody nodes, fully audited and accessible on-demand.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#FAFAFA] border border-[#EAEAEA] rounded-3xl p-8 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0057FF]/5 to-transparent rounded-full" />
          <h3 className="font-mono text-xs font-bold text-[#111111] uppercase tracking-wider">Aurelia Ledger Metrics</h3>
          <div className="space-y-4">
            <div>
              <span className="font-sans text-xs text-gray-400 block">Active Global Jurisdictions</span>
              <span className="font-mono font-bold text-2xl text-[#0057FF]">150+ Countries</span>
            </div>
            <div>
              <span className="font-sans text-xs text-gray-400 block">Compliance Ledger Standard</span>
              <span className="font-mono font-bold text-2xl text-[#0A1F44]">PCI-DSS Level 1</span>
            </div>
            <div>
              <span className="font-sans text-xs text-gray-400 block">Annual Underwriting Capacity</span>
              <span className="font-mono font-bold text-2xl text-[#16A34A]">$2.5B+ USD</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // 2. MISSION & VISION PAGE
  const renderMissionVision = () => (
    <div className="space-y-12">
      {renderHeader("Mission, Vision &amp; Values", "Forging the digital monetary rails that sustain global innovation and sovereignty.")}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        {/* Mission */}
        <div className="bg-white border border-[#EAEAEA] p-8 rounded-3xl space-y-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100">
            <Shield className="w-5 h-5 text-[#0057FF]" />
          </div>
          <h2 className="font-sans font-bold text-lg text-[#111111]">Our Sovereign Mission</h2>
          <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
            To decouple financial liquidity from geographic constraints. We empower the creators of the future with secure, high-throughput digital assets, zero friction exchange rails, and bespoke physical tools that make transacting a form of curated craft.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-white border border-[#EAEAEA] p-8 rounded-3xl space-y-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center border border-indigo-100">
            <Sparkles className="w-5 h-5 text-indigo-600" />
          </div>
          <h2 className="font-sans font-bold text-lg text-[#111111]">Our Long-term Vision</h2>
          <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
            To establish Aurelia as the preeminent global private financial system. Within the decade, we aim to bridge the gap between secure decentralized blockchain liquidity pools and legacy multi-national central banking networks, offering seamless instant multi-sig treasury settlement.
          </p>
        </div>
      </div>

      {/* Core Values Bento */}
      <div className="space-y-6 text-left">
        <h3 className="font-mono text-xs font-bold text-[#111111] uppercase tracking-wider">Our Foundational Values</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 border border-[#EAEAEA] rounded-2xl bg-[#FAFAFA]">
            <h4 className="font-sans font-bold text-sm text-[#111111]">Absolute Transparency</h4>
            <p className="font-sans text-xs text-gray-500 font-light mt-2 leading-relaxed">
              We hold 1:1 liquid reserves. We do not engage in speculative re-lending. Member security is our singular operational priority.
            </p>
          </div>
          <div className="p-6 border border-[#EAEAEA] rounded-2xl bg-[#FAFAFA]">
            <h4 className="font-sans font-bold text-sm text-[#111111]">High-Fidelity Engineering</h4>
            <p className="font-sans text-xs text-gray-500 font-light mt-2 leading-relaxed">
              Every card transaction, virtual token issuance, or smart LRS calculation is executed through clean, audited cryptographic pipelines.
            </p>
          </div>
          <div className="p-6 border border-[#EAEAEA] rounded-2xl bg-[#FAFAFA]">
            <h4 className="font-sans font-bold text-sm text-[#111111]">Unconditional Service</h4>
            <p className="font-sans text-xs text-gray-500 font-light mt-2 leading-relaxed">
              Our 24/7 Elite Attaché model guarantees that elite human assistance is always available instantly, with no robotic routing scripts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // 3. LEADERSHIP PAGE
  const renderLeadership = () => {
    const leaders = [
      { name: "Sir Marcus Aurelius Vance", role: "Co-Founder &amp; Executive Chairman", bio: "Former Sovereign Wealth Advisor &amp; Private Equity Chief with 25+ years in cross-border trade settlement." },
      { name: "Dr. Elena Rostova", role: "Chief Risk &amp; Compliance Officer", bio: "Ex-IMF Specialist in digital asset policy and international capital controls. Underwrites Aurelia's compliance framework." },
      { name: "Julian Sterling", role: "Chief Technology Architect", bio: "Former Stripe Core Payments Lead and secure ledger cryptography pioneer. Architect of our multi-sig vault systems." },
      { name: "Lady Cassandra Vance", role: "Director of Bespoke Concierge Services", bio: "Bespoke travel and elite attaché executive with deep-seated relations in global luxury transport, private aviation and luxury hospitality." }
    ];

    return (
      <div className="space-y-12">
        {renderHeader("Our Leadership Committee", "Aurelia Private Office is directed by an international board of financial technologists, compliance officers, and luxury attachés.")}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {leaders.map((leader, i) => (
            <div key={i} className="border border-[#EAEAEA] rounded-2xl p-6 bg-white shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0057FF] to-[#0A1F44] flex items-center justify-center text-white font-mono font-bold text-base shadow-inner">
                {leader.name.split(" ").filter(n => !n.includes("Sir") && !n.includes("Dr.") && !n.includes("Lady")).map(n => n[0]).slice(0,2).join("")}
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-sm text-[#111111]">{leader.name}</h3>
                <p className="font-mono text-[9px] font-bold text-[#0057FF] uppercase tracking-wider">{leader.role}</p>
              </div>
              <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
                {leader.bio}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#FAFAFA] border border-[#EAEAEA] p-8 rounded-3xl text-left max-w-2xl">
          <h3 className="font-sans font-bold text-sm text-[#111111] flex items-center gap-1.5 mb-2">
            <Award className="w-4 h-4 text-[#0057FF]" />
            Private Advisory Board
          </h3>
          <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
            In addition to our executive officers, we maintain a secure, private advisory board composed of former central bankers, active founders of multi-billion-dollar scale-ups, and international luxury hospitality partners to coordinate strategic policy.
          </p>
        </div>
      </div>
    );
  };

  // 4. PARTNERS PAGE
  const renderPartners = () => {
    const partnersList = [
      { cat: "Custody & Banking Partners", name: "Apex Custody Ltd & Vanguard Trust Bank", desc: "Providing Tier-1 cash-equivalent secure capital clearing and fully audited reserve vaults." },
      { cat: "Luxury Lounge Networks", name: "Priority Pass & Centurion Lounge Services", desc: "Granting complimentary unlimited access to over 1,400 lounges globally." },
      { cat: "Global Private Aviation", name: "NetJets & Flexjet Charter Networks", desc: "Direct coordinate booking with preferential member pricing and instant aircraft availability." },
      { cat: "Credit Bureaus", name: "Equifax, Experian & TransUnion Compliance", desc: "Secure soft credit inquiries integrated directly within our automated onboarding pipeline." }
    ];

    return (
      <div className="space-y-12">
        {renderHeader("Global Partners &amp; Alliances", "Integrating Tier-1 financial institutions, leading credit bureaus, and premium travel hospitality networks.")}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {partnersList.map((partner, i) => (
            <div key={i} className="border border-[#EAEAEA] rounded-2xl p-6 bg-white hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <span className="font-mono text-[9px] font-bold text-[#0057FF] bg-[#0057FF]/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {partner.cat}
                </span>
                <h3 className="font-sans font-bold text-sm text-[#111111] pt-1">{partner.name}</h3>
                <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                  {partner.desc}
                </p>
              </div>
              <div className="pt-4 flex items-center gap-1 text-[10px] font-mono text-[#0057FF] font-bold">
                <span>Integrated API Node Active</span>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 5. CAREERS PAGE
  const renderCareers = () => {
    const jobs = [
      { id: "j1", title: "Lead Cryptographic Engineer", location: "London / Hybrid", dept: "Engineering", desc: "Develop and scale our multi-signature vault infrastructure and zero-knowledge identity matching pipelines.", requirements: ["5+ years experience in Rust/Go cryptography", "Solid understanding of HSMs and threshold signatures"] },
      { id: "j2", title: "Private Attaché Team Lead", location: "Dubai, UAE / Onsite", dept: "Concierge Operations", desc: "Direct our ultra-luxury, high-touch support services for VIP Black Card holders. Coordinate luxury airport logistics and private yacht charters.", requirements: ["Experience catering to UHNW clients", "Fluent in English and Arabic or French"] },
      { id: "j3", title: "Compliance Underwriting Analyst", location: "New York / Hybrid", dept: "Compliance &amp; Risk", desc: "Underwrite global credit risk and coordinate with national bureaus. Optimize our real-time compliance ledger rulesets.", requirements: ["Strong credit underwriting background", "Deep understanding of AML/KYC regulations"] }
    ];

    return (
      <div className="space-y-12">
        {renderHeader("Careers at Aurelia", "Join our international committee in London, New York, Singapore, and Dubai. Build the future of sovereign global liquidity.")}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start text-left">
          {/* Job Postings */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-lg text-[#111111] mb-2">Open Strategic Roles</h3>
            {jobs.map((job) => (
              <div
                key={job.id}
                onClick={() => {
                  setActiveJob(job.id);
                  setResumeUploaded(false);
                }}
                className={`border rounded-2xl p-5 cursor-pointer transition-all ${
                  activeJob === job.id ? "border-[#0057FF] bg-[#0057FF]/5" : "border-[#EAEAEA] hover:border-gray-300 bg-white"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-sans font-bold text-sm text-[#111111]">{job.title}</h4>
                    <p className="font-mono text-[9px] text-gray-400 uppercase tracking-widest mt-1">{job.location} • {job.dept}</p>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${activeJob === job.id ? "rotate-90 text-[#0057FF]" : ""}`} />
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic Application Panel */}
          <div className="bg-[#FAFAFA] border border-[#EAEAEA] rounded-3xl p-6 sm:p-8 space-y-6">
            <AnimatePresence mode="wait">
              {activeJob ? (
                <motion.div
                  key={activeJob}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {(() => {
                    const job = jobs.find(j => j.id === activeJob);
                    if (!job) return null;
                    return (
                      <>
                        <div className="space-y-1 border-b border-gray-100 pb-4">
                          <span className="font-mono text-[9px] font-bold text-[#0057FF] uppercase tracking-wider">{job.dept}</span>
                          <h4 className="font-sans font-bold text-base text-[#111111]">{job.title}</h4>
                          <p className="font-sans text-xs text-gray-500 font-light">{job.location}</p>
                        </div>

                        <div className="space-y-4 text-xs text-gray-600 leading-relaxed font-light">
                          <div>
                            <h5 className="font-bold text-[#111111] uppercase tracking-wide text-[10px] mb-1 font-mono">Role Description:</h5>
                            <p>{job.desc}</p>
                          </div>
                          <div>
                            <h5 className="font-bold text-[#111111] uppercase tracking-wide text-[10px] mb-1 font-mono">Key Requirements:</h5>
                            <ul className="list-disc pl-4 space-y-1">
                              {job.requirements.map((req, idx) => <li key={idx}>{req}</li>)}
                            </ul>
                          </div>
                        </div>

                        {/* Resume upload simulator */}
                        <div className="pt-4 border-t border-gray-100 space-y-3">
                          {resumeUploaded ? (
                            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center space-x-3">
                              <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                              <div>
                                <p className="font-sans font-bold text-xs text-[#111111]">Resume Uploaded Successfully</p>
                                <p className="font-mono text-[9px] text-gray-500">AURELIA-RESUME-SECURE-HASH.pdf</p>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setIsApplying(true);
                                setTimeout(() => {
                                  setIsApplying(false);
                                  setResumeUploaded(true);
                                }, 1500);
                              }}
                              disabled={isApplying}
                              className="w-full border border-dashed border-[#0057FF]/40 hover:bg-blue-50/30 text-[#0057FF] font-sans font-semibold text-xs py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                            >
                              {isApplying ? (
                                <>
                                  <div className="w-3.5 h-3.5 rounded-full border border-[#0057FF] border-t-transparent animate-spin" />
                                  <span>Secure Parsing Pipeline...</span>
                                </>
                              ) : (
                                <>
                                  <FileText className="w-4 h-4" />
                                  <span>Upload PDF CV / Resume</span>
                                </>
                              )}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              alert("Your application has been logged on our secure hiring pool node. Our operations director will reach out within 7 days.");
                              setActiveJob(null);
                              setResumeUploaded(false);
                            }}
                            disabled={!resumeUploaded}
                            className={`w-full font-sans font-bold text-xs tracking-wider uppercase py-3.5 rounded-xl transition-all ${
                              resumeUploaded 
                                ? "bg-[#0057FF] text-white hover:bg-[#0A1F44] shadow" 
                                : "bg-gray-100 text-gray-400 cursor-not-allowed"
                            }`}
                          >
                            Submit Strategic Application
                          </button>
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              ) : (
                <div className="text-center py-12 space-y-3">
                  <Briefcase className="w-10 h-10 text-gray-300 mx-auto" />
                  <h4 className="font-sans font-bold text-sm text-[#111111]">Select an Open Role</h4>
                  <p className="font-sans text-xs text-gray-400 font-light max-w-xs mx-auto">
                    Select a strategic position from the listings to read the operational criteria and submit your cryptographic credentials.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  };

  // 6. PRESS & MEDIA
  const renderPress = () => {
    const newsArticles = [
      { date: "June 15, 2026", title: "Aurelia Partners with Equifax to Implement Real-Time Soft-Pull Underwriting", desc: "Aurelia Global announce strategic APIs to execute soft bureau checks in under 10 seconds without harming client credit ratings." },
      { date: "May 22, 2026", title: "Aurelia Black Card Minting Commences in Zurich", desc: "Zurich engineering facility begins minting our signature ultra-dense pure metallic card artifacts for 2026 waitlist cohorts." },
      { date: "April 11, 2026", title: "Aurelia Surpasses $1B in Cross-Border Settlement Volume", desc: "Our direct blockchain digital asset settlement ledger sets a new high for corporate founders, averaging zero markup Forex margins." }
    ];

    return (
      <div className="space-y-12">
        {renderHeader("Press Office & Media Assets", "Find our latest platform releases, digital assets, and corporate announcements.")}
        
        <div className="space-y-6 text-left">
          <h3 className="font-sans font-bold text-lg text-[#111111]">Latest platform announcements</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsArticles.map((art, idx) => (
              <div key={idx} className="border border-[#EAEAEA] rounded-2xl p-6 bg-white hover:shadow-md transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="font-mono text-[9px] font-bold text-gray-400">{art.date}</span>
                  <h4 className="font-sans font-bold text-sm text-[#111111] leading-snug group-hover:text-[#0057FF]">{art.title}</h4>
                  <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">{art.desc}</p>
                </div>
                <div className="pt-4 flex items-center gap-1 text-[10px] font-mono text-[#0057FF] font-bold">
                  <span>Read Press Release</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Kit Download */}
        <div className="bg-[#FAFAFA] border border-[#EAEAEA] p-8 rounded-3xl text-left flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="space-y-2">
            <h4 className="font-sans font-bold text-sm text-[#111111]">Download Aurelia Press Kit</h4>
            <p className="font-sans text-xs text-gray-500 font-light max-w-xl">
              Includes ultra-high-resolution renders of the physical metallic Black Card, corporate logo assets, and official leadership headshots.
            </p>
          </div>
          <button
            onClick={() => alert("Aurelia Media Kit archive (.zip) downloaded successfully.")}
            className="bg-[#111111] hover:bg-[#0057FF] text-white font-sans font-bold text-xs tracking-wider uppercase px-5 py-3.5 rounded-full shadow transition-all cursor-pointer whitespace-nowrap"
          >
            Download Kit (ZIP)
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white min-h-[80vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {subRoute === "about" && renderAbout()}
        {subRoute === "mission" && renderMissionVision()}
        {subRoute === "vision" && renderMissionVision()}
        {subRoute === "leadership" && renderLeadership()}
        {subRoute === "partners" && renderPartners()}
        {subRoute === "careers" && renderCareers()}
        {subRoute === "press" && renderPress()}
        {subRoute === "media" && renderPress()}

        {/* Global CTA */}
        <div className="mt-20 bg-gradient-to-tr from-[#0057FF]/5 to-indigo-50/10 border border-[#EAEAEA] rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient from-[#0057FF]/5 to-transparent opacity-60 pointer-events-none" />
          <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#111111]">
            Unlock Premium Financial Engineering
          </h3>
          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-lg mx-auto font-light leading-relaxed">
            Apply for invitation to secure zero forex cross-border rails, absolute ledger vault safety, and premium global mobility.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <button
              id="company-bottom-waitlist"
              onClick={onJoinWaitlist}
              className="bg-[#0057FF] hover:bg-[#0A1F44] text-white font-sans font-semibold text-xs tracking-wider uppercase px-8 py-4 rounded-full shadow hover:scale-[1.02] transition-all cursor-pointer"
            >
              Request Access Key
            </button>
            <button
              onClick={() => {
                setRoute("/");
                setTimeout(() => {
                  const element = document.getElementById("eligibility");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="bg-white hover:bg-gray-50 text-[#111111] border border-[#EAEAEA] font-sans font-semibold text-xs tracking-wider uppercase px-8 py-4 rounded-full transition-all cursor-pointer"
            >
              Verify Eligibility Protocol
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
