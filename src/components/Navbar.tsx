import React, { useState } from "react";
import { Shield, Menu, X, Sparkles, ChevronDown, Compass, BookOpen, Landmark, Phone, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  route: string;
  setRoute: (route: string) => void;
}

export default function Navbar({
  route,
  setRoute,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Track open dropdowns on desktop
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setRoute(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Resources dropdown list
  const resourceLinks = [
    { label: "Blog Stream", path: "/resources/blog" },
    { label: "Financial Guides", path: "/resources/guides" },
    { label: "Platform News", path: "/resources/news" },
    { label: "FAQ Desk", path: "/resources/faq" },
    { label: "Eligibility Criteria", path: "/resources/eligibility" },
    { label: "Credit Education", path: "/resources/credit" },
  ];

  // Company dropdown list
  const companyLinks = [
    { label: "About Us", path: "/company/about" },
    { label: "Mission & Vision", path: "/company/mission" },
    { label: "Leadership Core", path: "/company/leadership" },
    { label: "Strategic Partners", path: "/company/partners" },
    { label: "Careers Office", path: "/company/careers" },
    { label: "Press Office", path: "/company/press" },
    { label: "Media Assets", path: "/company/media" },
    { label: "Contact Office", path: "/company/contact" },
  ];

  // Support dropdown list
  const supportLinks = [
    { label: "Help Center", path: "/support" },
    { label: "Emergency Freeze", path: "/support/emergency" },
    { label: "Live Chat Attaché", path: "/support/chat" },
    { label: "WhatsApp Desk", path: "/support/whatsapp" },
    { label: "Email Support", path: "/support/email" },
    { label: "Business Enquiries", path: "/company/business" },
  ];

  return (
    <header id="main-header" className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#EAEAEA] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div
            id="navbar-logo"
            className="flex items-center space-x-2 cursor-pointer select-none"
            onClick={() => handleLinkClick("/")}
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-[#0A1F44] to-[#0057FF]">
              <Shield className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-full border border-white/20 animate-pulse" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-sans font-bold text-lg tracking-wider text-[#111111] uppercase leading-none">
                Aurelia
              </span>
              <span className="font-mono text-[9px] tracking-[0.25em] text-[#0057FF] font-medium leading-none uppercase mt-1">
                Global Private Office
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-6">
            
            {/* Direct Links */}
            <button
              onClick={() => handleLinkClick("/solutions")}
              className={`font-sans font-medium text-[13px] tracking-wide cursor-pointer transition-colors ${
                route === "/solutions" ? "text-[#0057FF]" : "text-gray-600 hover:text-[#0057FF]"
              }`}
            >
              Solutions
            </button>

            <button
              onClick={() => handleLinkClick("/benefits")}
              className={`font-sans font-medium text-[13px] tracking-wide cursor-pointer transition-colors ${
                route === "/benefits" ? "text-[#0057FF]" : "text-gray-600 hover:text-[#0057FF]"
              }`}
            >
              Benefits
            </button>

            <button
              onClick={() => handleLinkClick("/how-it-works")}
              className={`font-sans font-medium text-[13px] tracking-wide cursor-pointer transition-colors ${
                route === "/how-it-works" ? "text-[#0057FF]" : "text-gray-600 hover:text-[#0057FF]"
              }`}
            >
              How It Works
            </button>

            <button
              onClick={() => handleLinkClick("/security")}
              className={`font-sans font-medium text-[13px] tracking-wide cursor-pointer transition-colors ${
                route === "/security" ? "text-[#0057FF]" : "text-gray-600 hover:text-[#0057FF]"
              }`}
            >
              Security
            </button>

            <button
              onClick={() => handleLinkClick("/waitlist")}
              className={`font-sans font-medium text-[13px] tracking-wide cursor-pointer transition-colors ${
                route === "/waitlist" ? "text-[#0057FF]" : "text-gray-600 hover:text-[#0057FF]"
              }`}
            >
              Waitlist
            </button>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("resources")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center space-x-1 font-sans font-medium text-[13px] tracking-wide text-gray-600 hover:text-[#0057FF] py-2 cursor-pointer">
                <span>Resources</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === "resources" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openDropdown === "resources" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-52 bg-white border border-[#EAEAEA] rounded-2xl shadow-xl p-3 z-50 text-left"
                  >
                    {resourceLinks.map((sub, i) => (
                      <button
                        key={i}
                        onClick={() => handleLinkClick(sub.path)}
                        className="w-full text-left px-3 py-2.5 rounded-xl font-sans text-xs font-semibold text-gray-600 hover:text-[#0057FF] hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("company")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center space-x-1 font-sans font-medium text-[13px] tracking-wide text-gray-600 hover:text-[#0057FF] py-2 cursor-pointer">
                <span>Company</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === "company" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openDropdown === "company" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-52 bg-white border border-[#EAEAEA] rounded-2xl shadow-xl p-3 z-50 text-left"
                  >
                    {companyLinks.map((sub, i) => (
                      <button
                        key={i}
                        onClick={() => handleLinkClick(sub.path)}
                        className="w-full text-left px-3 py-2.5 rounded-xl font-sans text-xs font-semibold text-gray-600 hover:text-[#0057FF] hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Support Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("support")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center space-x-1 font-sans font-medium text-[13px] tracking-wide text-gray-600 hover:text-[#0057FF] py-2 cursor-pointer">
                <span>Support</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === "support" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openDropdown === "support" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-52 bg-white border border-[#EAEAEA] rounded-2xl shadow-xl p-3 z-50 text-left"
                  >
                    {supportLinks.map((sub, i) => (
                      <button
                        key={i}
                        onClick={() => handleLinkClick(sub.path)}
                        className="w-full text-left px-3 py-2.5 rounded-xl font-sans text-xs font-semibold text-gray-600 hover:text-[#0057FF] hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>


          </nav>

          {/* Right Action buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              id="nav-cta-eligibility"
              onClick={() => handleLinkClick("/resources/eligibility")}
              className="font-sans font-semibold text-[13px] tracking-wide text-gray-750 hover:text-[#0057FF] transition-all cursor-pointer px-3 py-2"
            >
              Check Eligibility
            </button>
            <button
              id="nav-cta-waitlist"
              onClick={() => handleLinkClick("/waitlist")}
              className="font-sans font-semibold text-[13px] tracking-wide text-white bg-[#0057FF] hover:bg-[#0A1F44] shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 px-5 py-2.5 rounded-full cursor-pointer"
            >
              Join Waitlist
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-[#0057FF] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-[#EAEAEA] bg-white overflow-y-auto max-h-[85vh] text-left"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button onClick={() => handleLinkClick("/solutions")} className="p-3 bg-gray-50 rounded-xl font-bold hover:text-[#0057FF]">Solutions</button>
                <button onClick={() => handleLinkClick("/benefits")} className="p-3 bg-gray-50 rounded-xl font-bold hover:text-[#0057FF]">Benefits</button>
                <button onClick={() => handleLinkClick("/how-it-works")} className="p-3 bg-gray-50 rounded-xl font-bold hover:text-[#0057FF]">How It Works</button>
                <button onClick={() => handleLinkClick("/security")} className="p-3 bg-gray-50 rounded-xl font-bold hover:text-[#0057FF]">Security</button>
              </div>

              {/* Resources list mobile */}
              <div>
                <span className="font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest block px-3 mb-1">Resources</span>
                <div className="pl-3 space-y-2 text-xs">
                  {resourceLinks.map((sub, i) => (
                    <button key={i} onClick={() => handleLinkClick(sub.path)} className="block py-2 text-gray-600 hover:text-[#0057FF] font-medium">{sub.label}</button>
                  ))}
                </div>
              </div>

              {/* Company list mobile */}
              <div>
                <span className="font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest block px-3 mb-1">Company</span>
                <div className="pl-3 space-y-2 text-xs">
                  {companyLinks.map((sub, i) => (
                    <button key={i} onClick={() => handleLinkClick(sub.path)} className="block py-2 text-gray-600 hover:text-[#0057FF] font-medium">{sub.label}</button>
                  ))}
                </div>
              </div>

              {/* Support list mobile */}
              <div>
                <span className="font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest block px-3 mb-1">Support &amp; Controls</span>
                <div className="pl-3 space-y-2 text-xs">
                  {supportLinks.map((sub, i) => (
                    <button key={i} onClick={() => handleLinkClick(sub.path)} className="block py-2 text-gray-600 hover:text-[#0057FF] font-medium">{sub.label}</button>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-4 border-t border-gray-100 flex flex-col space-y-2">
                <button
                  onClick={() => handleLinkClick("/resources/eligibility")}
                  className="w-full text-center py-2.5 rounded-xl text-sm font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 transition-all border border-gray-200 cursor-pointer"
                >
                  Check Eligibility
                </button>
                <button
                  onClick={() => handleLinkClick("/waitlist")}
                  className="w-full text-center py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0057FF] hover:bg-[#0A1F44] transition-all cursor-pointer shadow"
                >
                  Join Waitlist
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
