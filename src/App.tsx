import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Benefits from "./components/Benefits";
import Eligibility from "./components/Eligibility";
import WaitlistWizard from "./components/WaitlistWizard";
import WaitlistSuccessPage from "./components/WaitlistSuccessPage";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Modular Page Imports
import CompanyPage from "./pages/CompanyPage";
import ResourcesPage from "./pages/ResourcesPage";
import SupportPage from "./pages/SupportPage";
import SolutionsPage from "./pages/SolutionsPage";
import LegalPage from "./pages/LegalPage";

import { Sparkles, ArrowRight, ShieldCheck, ChevronRight, Home } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // Enterprise State-Based Router
  const [route, setRoute] = useState<string>("/");

  const [lastSubmittedApp, setLastSubmittedApp] = useState<{
    id: string;
    email: string;
    preferredCard: string;
  } | null>(null);

  // Auto scroll to top on routing changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [route]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleVerificationComplete = (result: {
    status: "Approved" | "Waitlisted" | "Pending Review";
    explanation: string;
    applicationId: string;
    email: string;
    preferredCard: string;
  }) => {
    setLastSubmittedApp({
      id: result.applicationId,
      email: result.email,
      preferredCard: result.preferredCard,
    });
    
    // Direct navigate to waitlist-success page. 
    // Absolute ZERO auto-redirects to dashboard or auto-approvals!
    setRoute("/waitlist-success");
  };

  // Helper function to extract subRoute slug
  const getSubRoute = (prefix: string) => {
    if (route.startsWith(prefix)) {
      return route.replace(prefix, "").replace(/^\//, "");
    }
    return "";
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans antialiased selection:bg-[#0057FF]/10 selection:text-[#0057FF]">
      
      {/* Sticky Navigation Header with blur */}
      <Navbar
        route={route}
        setRoute={setRoute}
      />

      {/* Main Container Views with dynamic fade-in animation */}
      <div className="pt-20">
        <AnimatePresence mode="wait">
          
          {/* 1. HOME LANDING PAGE */}
          {(route === "/" || route === "/home") && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              {/* Hero Section */}
              <Hero
                onJoinWaitlist={() => setRoute("/waitlist")}
                onCheckEligibility={() => setRoute("/resources/eligibility")}
              />

              {/* Products Section */}
              <Products
                onJoinWaitlist={() => setRoute("/waitlist")}
              />

              {/* Elite Membership Benefits */}
              <Benefits />

              {/* Onboarding Process & Eligibility */}
              <Eligibility />

              {/* Call to Action Grid Section */}
              <section className="py-20 bg-white border-b border-[#EAEAEA] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0057FF]/5 via-transparent to-transparent opacity-40 pointer-events-none" />
                <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0057FF]/10 text-[#0057FF] text-[10px] font-bold uppercase tracking-widest mx-auto">
                    <Sparkles className="w-3 h-3 animate-pulse" />
                    Invitation System Online
                  </div>
                  <h2 className="font-sans font-bold text-3xl sm:text-4xl tracking-tight text-[#111111]">
                    Are You Prepared to Transcend Legacy Wealth?
                  </h2>
                  <p className="font-sans text-sm text-gray-500 max-w-lg mx-auto font-light leading-relaxed">
                    Join our exclusive queue. Secure your space in our 2026 onboarding cohort and experience intelligent digital asset execution.
                  </p>
                  <div className="pt-2">
                    <button
                      id="cta-join-waitlist-bottom"
                      onClick={() => setRoute("/waitlist")}
                      className="inline-flex items-center space-x-2 bg-[#0057FF] hover:bg-[#0A1F44] text-white font-sans font-semibold text-sm tracking-wide px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                    >
                      <span>Apply for Invitation Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>

              {/* Curated Intelligence FAQ */}
              <FAQ />

              {/* Contact private office */}
              <Contact />
            </motion.div>
          )}

          {/* 2. SOLUTIONS & BENEFITS GROUP */}
          {(route === "/solutions" || route === "/benefits" || route === "/how-it-works" || route === "/security") && (
            <motion.div
              key="solutions-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <SolutionsPage
                subRoute={route.replace(/^\//, "")}
                setRoute={setRoute}
                onJoinWaitlist={() => setRoute("/waitlist")}
              />
            </motion.div>
          )}

          {/* 3. RESOURCES / BLOG / KNOWLEDGE HUB */}
          {(route.startsWith("/resources") || route === "/faq" || route === "/eligibility" || route === "/credit") && (
            <motion.div
              key="resources-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <ResourcesPage
                subRoute={getSubRoute("/resources")}
                setRoute={setRoute}
              />
            </motion.div>
          )}

          {/* 4. COMPANY GROUP */}
          {route.startsWith("/company") && (
            <motion.div
              key="company-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <CompanyPage
                subRoute={getSubRoute("/company")}
                setRoute={setRoute}
                onJoinWaitlist={() => setRoute("/waitlist")}
              />
            </motion.div>
          )}

          {/* 5. SUPPORT HUB */}
          {route.startsWith("/support") && (
            <motion.div
              key="support-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <SupportPage
                subRoute={getSubRoute("/support")}
                setRoute={setRoute}
                onJoinWaitlist={() => setRoute("/waitlist")}
              />
            </motion.div>
          )}

          {/* 6. LEGAL CENTER */}
          {route.startsWith("/legal") && (
            <motion.div
              key="legal-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <LegalPage
                subRoute={getSubRoute("/legal")}
                setRoute={setRoute}
              />
            </motion.div>
          )}

          {/* 7. THREE-STEP WAITLIST REGISTRATION PORTAL */}
          {route === "/waitlist" && (
            <motion.div
              key="waitlist-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-50/30 py-8"
            >
              <WaitlistFormDataCheckBanner />
              <WaitlistWizard onVerificationComplete={handleVerificationComplete} />
            </motion.div>
          )}

          {/* 8. WAITLIST SUCCESS SCREEN */}
          {route === "/waitlist-success" && (
            <motion.div
              key="waitlist-success-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5 }}
            >
              <WaitlistSuccessPage
                applicationId={lastSubmittedApp?.id || "AUR-APP-8F32B9"}
                applicantEmail={lastSubmittedApp?.email || "john@vanguard.com"}
                preferredCard={lastSubmittedApp?.preferredCard || "Black Card"}
                setRoute={setRoute}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Global Regulatory Footer */}
      <Footer
        route={route}
        setRoute={setRoute}
        scrollToSection={scrollToSection}
      />
    </div>
  );
}

// Subtle helper banner for Waitlist Flow
function WaitlistFormDataCheckBanner() {
  return (
    <div className="bg-[#FAFAFA] border-b border-[#EAEAEA] py-3 text-center text-xs text-gray-500 font-sans relative z-10">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center space-x-2">
        <ShieldCheck className="w-4 h-4 text-[#0057FF]" />
        <span>End-to-end TLS 1.3 encryption is active. Your soft verification query will not be logged publicly.</span>
      </div>
    </div>
  );
}
