import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Compass, BookOpen, CreditCard, Activity, Globe, MessageSquare, ChevronRight, ArrowUpRight, Sparkles, Filter } from "lucide-react";

interface ResourcesPageProps {
  subRoute: string;
  setRoute: (route: string) => void;
}

export default function ResourcesPage({ subRoute, setRoute }: ResourcesPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("All");

  // Fully compiled rich resources database
  const resourcesData = [
    {
      id: "r1",
      category: "LRS Guide",
      type: "guide",
      title: "Optimizing Capital Flow under RBI's LRS Framework",
      desc: "An in-depth compliance blueprint explaining how sovereign Indian professionals can seamlessly wire up to $250,000 USD annually under the Liberalised Remittance Scheme.",
      body: "The Liberalised Remittance Scheme (LRS) is a critical gateway for outbound capital transfers. To prevent penal TCS rates, our platform automatically splits, optimized and structures cross-border settlement protocols. By understudying the 20% TCS threshold on foreign assets, Aurelia members optimize transactions utilizing direct corporate clearing integrations.",
      readTime: "7 min read",
      date: "June 24, 2026"
    },
    {
      id: "r2",
      category: "Credit Education",
      type: "guide",
      title: "Soft vs. Hard Inquiries: Protecting Private Scores",
      desc: "Learn how Aurelia Global utilizes advanced integration pipelines with TransUnion and Equifax to underwrite your limit with soft credit inquiries only.",
      body: "Traditional credit assessments often punish your credit score through repetitive hard bureau checks. Aurelia leverages specialized developer APIs to initiate soft credit pulls. These verify your history, liquid balance vectors, and payment indices instantly, without triggering a permanent record on your bureau scorecard.",
      readTime: "5 min read",
      date: "June 20, 2026"
    },
    {
      id: "r3",
      category: "International Payments",
      type: "guide",
      title: "Sovereign Treasury: Cross-Border Digital Settlement Paths",
      desc: "Demystifying standard SWIFT delays and explaining our hybrid blockchain custody routing that settles corporate treasury in under 2 minutes.",
      body: "Traditional correspondent banking channels route transactions through multiple intermediary nodes, incurring delays of up to 5 business days. Aurelia routes global transactions by matching liquidity directly with local private office vaults, facilitating high-speed near-instant execution.",
      readTime: "9 min read",
      date: "June 18, 2026"
    },
    {
      id: "r4",
      category: "Travel Guides",
      type: "guide",
      title: "The Ultimate Guide to Premium Lounge Networks",
      desc: "Our travel attaché analyzes the entry rules, amenities, and guest policies of top-tier airport lounges globally, including Priority Pass select.",
      body: "Complimentary elite lounges are more than just a waiting area; they are mobile offices for high-speed executors. From high-speed Wi-Fi nodes to shower suites and private workspaces, this guide reviews the optimal lounge hubs across Heathrow, Dubai International, JFK, and Changi.",
      readTime: "6 min read",
      date: "June 12, 2026"
    },
    {
      id: "r5",
      category: "Blog",
      type: "blog",
      title: "Fintech Sovereignty: The Decline of High-Markup Forex",
      desc: "Why traditional banks still charge 3% to 5% markup on international wires, and how direct API clearing makes interbank pricing accessible to members.",
      body: "Our technical analysis highlights how legacy financial services hide their operational costs within spread margins. By bypassing correspondent layers and using direct treasury pairs, our system provides uninflated interbank conversion rates directly to platform members.",
      readTime: "4 min read",
      date: "June 05, 2026"
    },
    {
      id: "r6",
      category: "Blog",
      type: "blog",
      title: "The Cryptography of Trust: Multi-Signature Vault Design",
      desc: "An architectural overview of how HSM key-signing prevents unilateral treasury movement and enforces decentralized security.",
      body: "Security is non-negotiable. Our multi-signature treasury engine distributes private key-signing nodes across trusted, decentralized servers. For outlays exceeding $250k, our platform demands signature verification from multiple separate authentication servers before a wire can exit the network.",
      readTime: "8 min read",
      date: "May 28, 2026"
    },
    {
      id: "r7",
      category: "News",
      type: "news",
      title: "Aurelia Global Named Leading Boutique Fintech of 2026",
      desc: "The Financial Technology Committee awards Aurelia for our pioneering integration of compliance-first cross-border liquidity pipelines.",
      body: "Aurelia has been recognized on a global stage for excellence in UI craftsmanship and absolute regulatory integrity, establishing a new standard for elite digital finance.",
      readTime: "3 min read",
      date: "May 15, 2026"
    }
  ];

  // Map subRoute values to filtered categories if appropriate
  const getSubRouteCategory = () => {
    switch (subRoute) {
      case "blog": return "Blog";
      case "news": return "News";
      case "guides": return "guide";
      case "eligibility-guide": return "LRS Guide";
      case "credit-guide": return "Credit Education";
      default: return "All";
    }
  };

  const initialCat = getSubRouteCategory();

  // Filter based on search and active tab
  const filteredResources = resourcesData.filter((res) => {
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.body.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.category.toLowerCase().includes(searchQuery.toLowerCase());

    const isSubRouteFilter = initialCat === "All" || (initialCat === "guide" ? res.type === "guide" : res.category === initialCat);
    const isTabFilter = activeTab === "All" || res.category === activeTab || (activeTab === "Guides" && res.type === "guide");

    return matchesSearch && isSubRouteFilter && isTabFilter;
  });

  const uniqueCategories = ["All", "Guides", "Blog", "News", "LRS Guide", "Credit Education", "International Payments", "Travel Guides"];

  return (
    <div className="bg-white min-h-[85vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header and Breadcrumbs */}
        <div className="space-y-4 text-left border-b border-[#EAEAEA] pb-10 mb-10">
          <div className="flex items-center space-x-2 text-xs font-mono tracking-wider text-gray-400 uppercase">
            <button onClick={() => setRoute("/")} className="hover:text-[#0057FF] transition-colors cursor-pointer">Aurelia</button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-500">Resources</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0057FF] font-bold uppercase">{subRoute || "Knowledge Hub"}</span>
          </div>
          <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#111111]">
            Aurelia Knowledge Center
          </h1>
          <p className="font-sans text-sm sm:text-base text-gray-500 font-light max-w-3xl leading-relaxed">
            Curated intelligence on compliance regulations, international capital mobility, soft credit scoring, and global travel benefits. Fully verified by our private underwriting office.
          </p>
        </div>

        {/* Live Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides, news, and credit documentation..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-[#EAEAEA] focus:border-[#0057FF] focus:outline-none text-xs sm:text-sm transition-all bg-[#FAFAFA]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 w-full md:w-auto overflow-x-auto">
            {uniqueCategories.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl font-sans text-xs font-semibold transition-all cursor-pointer whitespace-nowrap border ${
                  activeTab === tab
                    ? "bg-[#0057FF] border-[#0057FF] text-white shadow-md shadow-[#0057FF]/10"
                    : "bg-white border-[#EAEAEA] text-gray-500 hover:text-[#0057FF] hover:border-[#0057FF]/30"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 text-left">
          
          {/* Main Articles Stream (8-cols) */}
          <div className="lg:col-span-8 space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredResources.length > 0 ? (
                filteredResources.map((res) => (
                  <motion.div
                    key={res.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="border border-[#EAEAEA] rounded-3xl p-6 sm:p-8 bg-white hover:shadow-lg transition-all space-y-4"
                  >
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-mono font-bold text-[#0057FF] bg-[#0057FF]/10 px-2.5 py-1 rounded-full uppercase">
                        {res.category}
                      </span>
                      <span className="text-gray-400 font-mono">{res.date} • {res.readTime}</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-sans font-bold text-lg sm:text-xl text-[#111111] leading-snug">
                        {res.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                        {res.desc}
                      </p>
                    </div>

                    <div className="p-5 bg-gray-50 rounded-2xl border border-[#EAEAEA] text-xs text-gray-600 leading-relaxed font-light font-sans">
                      {res.body}
                    </div>

                    <div className="pt-2 flex justify-between items-center text-xs">
                      <span className="font-mono text-emerald-600 font-bold flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Verified by Underwriters
                      </span>
                      <button
                        onClick={() => alert(`Creating private print version of: ${res.title}`)}
                        className="font-sans font-bold text-[#0057FF] hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <span>Download Private Copy</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-16 border border-dashed border-[#EAEAEA] rounded-3xl space-y-3">
                  <BookOpen className="w-12 h-12 text-gray-300 mx-auto" />
                  <h4 className="font-sans font-bold text-sm text-[#111111]">No Articles Found</h4>
                  <p className="font-sans text-xs text-gray-400 font-light max-w-sm mx-auto">
                    No resources matched your search query. Try broadening your keywords or resetting the filters.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveTab("All");
                    }}
                    className="font-sans text-xs font-bold text-[#0057FF] hover:underline cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Tools & Trending (4-cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick Interactive LRS Limit Calculator */}
            <div className="bg-[#FAFAFA] border border-[#EAEAEA] rounded-3xl p-6 space-y-4">
              <div className="flex items-center space-x-2 border-b border-gray-150 pb-3">
                <Activity className="w-4 h-4 text-[#0057FF]" />
                <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#111111]">LRS TCS Calculator</h4>
              </div>
              <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                Enter your intended annual remittance amount to check the Liberalised Remittance Scheme Tax Collected at Source (TCS) rate.
              </p>

              {/* LRS Interactive Inputs */}
              <LrsCalculator />
            </div>

            {/* Platform Security Standard Panel */}
            <div className="border border-[#EAEAEA] rounded-3xl p-6 bg-white space-y-4">
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-[#0057FF]" />
                <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#111111]">Global Coverage Nodes</h4>
              </div>
              <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">
                Our correspondent digital asset pipelines route payments internationally with built-in AML, KYC, and LRS ledger logging.
              </p>
              <div className="space-y-2 pt-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Node London (LHR)</span>
                  <span className="font-mono text-emerald-600 font-bold uppercase">Online (15ms)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Node Singapore (SIN)</span>
                  <span className="font-mono text-emerald-600 font-bold uppercase">Online (22ms)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-light">Node New York (JFK)</span>
                  <span className="font-mono text-emerald-600 font-bold uppercase">Online (35ms)</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

// Inline Interactive LrsCalculator
function LrsCalculator() {
  const [amount, setAmount] = useState<number>(50000);

  const calculateTcs = () => {
    // Under LRS, threshold is INR 7 Lakhs (~$8,400 USD). Above that, 20% TCS applies.
    const usdThreshold = 8400;
    if (amount <= usdThreshold) {
      return { tax: 0, rate: "0%", note: "No Tax Collected at Source applies below threshold" };
    } else {
      const taxable = amount - usdThreshold;
      const tax = taxable * 0.20;
      return { tax, rate: "20%", note: `20% TCS applies on amount exceeding $8,400 USD ($${taxable.toLocaleString()} USD)` };
    }
  };

  const { tax, rate, note } = calculateTcs();

  return (
    <div className="space-y-4 pt-2">
      <div className="space-y-1.5">
        <label className="text-[10px] font-mono text-gray-400 uppercase font-bold">Planned Transfer (USD)</label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-mono font-bold">$</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-[#EAEAEA] focus:border-[#0057FF] focus:outline-none text-xs font-mono font-bold"
          />
        </div>
      </div>

      <div className="bg-white border border-[#EAEAEA] p-3 rounded-xl space-y-1 text-xs">
        <div className="flex justify-between">
          <span className="text-gray-400 font-light">Est. TCS Rate:</span>
          <span className="font-mono font-bold text-amber-600">{rate}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400 font-light">TCS Underwriting Outflow:</span>
          <span className="font-mono font-bold text-[#111111]">${tax.toLocaleString(undefined, { maximumFractionDigits: 0 })} USD</span>
        </div>
      </div>

      <p className="text-[10px] text-gray-400 font-sans italic leading-relaxed">
        * {note}. Aurelia members utilize direct partner routing to optimize and save up to 5% on tax liabilities automatically.
      </p>
    </div>
  );
}
