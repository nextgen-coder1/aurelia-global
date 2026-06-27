import React from "react";
import { Shield } from "lucide-react";

interface FooterProps {
  route: string;
  setRoute: (route: string) => void;
  scrollToSection: (sectionId: string) => void;
}

export default function Footer({ route, setRoute, scrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (path: string) => {
    setRoute(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleProductClick = (id: string) => {
    setRoute("/");
    setTimeout(() => {
      scrollToSection(id);
    }, 100);
  };

  return (
    <footer id="main-footer" className="bg-white border-t border-[#EAEAEA] py-16 text-left relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-gray-100 pb-12 mb-12">
          
          {/* Logo & Manifesto Column */}
          <div className="col-span-2 space-y-4">
            <div
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => handleLinkClick("/")}
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#0057FF] to-[#0A1F44] flex items-center justify-center">
                <Shield className="w-4.5 h-4.5 text-white" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-sans font-bold text-base tracking-wider text-[#111111] uppercase leading-none">
                  Aurelia
                </span>
                <span className="font-mono text-[8px] tracking-[0.25em] text-[#0057FF] font-medium leading-none uppercase mt-0.5">
                  Global Private Office
                </span>
              </div>
            </div>
            <p className="font-sans text-xs text-gray-500 max-w-sm leading-relaxed font-light">
              Underpinned by institutional-grade liquidity, direct clearing integrations, and state-of-the-art multi-signature consensus vaults. Reimagining global finance for sovereign professionals and builders.
            </p>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#111111] mb-4 font-mono">
              Resources
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleLinkClick("/resources/blog")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Blog stream
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/resources/guides")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Financial Guides
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/resources/news")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Platform News
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/resources/faq")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Inquiries FAQ
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/resources/eligibility")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer font-bold">
                  Eligibility Guide
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/resources/credit")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Credit Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#111111] mb-4 font-mono">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li>
                <button onClick={() => handleLinkClick("/company/about")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  About Office
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/company/mission")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Mission &amp; Vision
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/company/leadership")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Leadership Committee
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/company/partners")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Strategic Partners
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/company/careers")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Careers Office
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/company/contact")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer font-bold">
                  Contact Office
                </button>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#111111] mb-4 font-mono">
              Support Desks
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li>
                <button onClick={() => handleLinkClick("/support")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Help Center
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/support/emergency")} className="text-[#0057FF] hover:underline transition-all cursor-pointer font-bold">
                  Emergency Support
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/support/chat")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Live Chat Portal
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/support/whatsapp")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  WhatsApp Support
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/support/email")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Email Support
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick("/company/business")} className="text-gray-500 hover:text-[#0057FF] transition-all cursor-pointer">
                  Business Support
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal Column Row bar */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-gray-100 pb-12 mb-12">
          <div className="col-span-2">
            <span className="font-mono text-[9px] font-bold text-[#111111] uppercase tracking-widest block mb-1">Our Metallic Artifacts</span>
            <p className="font-sans text-[11px] text-gray-500 font-light max-w-sm">
              Approved members can choose between <button onClick={() => handleProductClick("products")} className="text-[#0057FF] hover:underline cursor-pointer">Premium Card</button>, <button onClick={() => handleProductClick("products")} className="text-[#0057FF] hover:underline cursor-pointer">Black Card</button>, or <button onClick={() => handleProductClick("products")} className="text-[#0057FF] hover:underline cursor-pointer">Business Card</button> with secure virtual token options.
            </p>
          </div>

          <div className="col-span-3">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#111111] mb-4 font-mono">
              Legal Disclosures
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <button onClick={() => handleLinkClick("/legal/privacy")} className="text-gray-500 hover:text-[#0057FF] transition-all text-left">Privacy Policy</button>
              <button onClick={() => handleLinkClick("/legal/terms")} className="text-gray-500 hover:text-[#0057FF] transition-all text-left">Terms of Service</button>
              <button onClick={() => handleLinkClick("/legal/aml")} className="text-gray-500 hover:text-[#0057FF] transition-all text-left">AML Policy</button>
              <button onClick={() => handleLinkClick("/legal/kyc")} className="text-gray-500 hover:text-[#0057FF] transition-all text-left">KYC Guidelines</button>
              <button onClick={() => handleLinkClick("/legal/cookies")} className="text-gray-500 hover:text-[#0057FF] transition-all text-left">Cookie Policy</button>
              <button onClick={() => handleLinkClick("/legal/refund")} className="text-gray-500 hover:text-[#0057FF] transition-all text-left">Refund Policy</button>
              <button onClick={() => handleLinkClick("/legal/risk")} className="text-gray-500 hover:text-[#0057FF] transition-all text-left">Risk Disclosure</button>
              <button onClick={() => handleLinkClick("/legal/compliance")} className="text-gray-500 hover:text-[#0057FF] transition-all text-left font-bold">Compliance Node</button>
              <button onClick={() => handleLinkClick("/legal/accessibility")} className="text-gray-500 hover:text-[#0057FF] transition-all text-left">Accessibility</button>
            </div>
          </div>
        </div>

        {/* Regulatory Disclosure Bottom Block */}
        <div className="space-y-6 text-[10px] text-gray-400 font-sans leading-relaxed font-light">
          <p>
            Regulatory Disclosure: Aurelia Global is an invitation-only financial technology platform, not an insured bank. Brokerage and credit products are distributed through duly licensed institutional partners and credit bureaus in respective international jurisdictions. Physical metallic card artifacts are custom minted for approved platform members.
          </p>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-gray-100 pt-6 text-[11px] text-gray-500">
            <span>
              &copy; {currentYear} Aurelia Global Inc. All rights reserved. PCI-DSS Level 1 Cryptographic Node.
            </span>
            <div className="flex space-x-6">
              <button onClick={() => handleLinkClick("/legal/privacy")} className="hover:text-[#0057FF]">Privacy</button>
              <button onClick={() => handleLinkClick("/legal/terms")} className="hover:text-[#0057FF]">Terms of Use</button>
              <button onClick={() => handleLinkClick("/legal/compliance")} className="hover:text-[#0057FF]">Sovereign Compliance</button>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
