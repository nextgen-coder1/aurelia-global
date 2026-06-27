import React from "react";
import { motion } from "motion/react";
import { CheckCircle, Clock, ShieldCheck, Mail, ArrowLeft, MessageSquare, Users } from "lucide-react";

interface WaitlistSuccessPageProps {
  applicationId: string;
  applicantEmail: string;
  preferredCard: string;
  setRoute: (route: string) => void;
}

export default function WaitlistSuccessPage({
  applicationId = "AUR-APP-8F32B9",
  applicantEmail = "john@vanguard.com",
  preferredCard = "Black Card",
  setRoute,
}: WaitlistSuccessPageProps) {
  return (
    <section className="py-24 bg-white min-h-[90vh] flex items-center justify-center border-b border-[#EAEAEA]">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-6">
        
        {/* Success Card Wrapper */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white border border-[#EAEAEA] rounded-3xl p-8 sm:p-12 shadow-xl shadow-[#0057FF]/5 relative overflow-hidden text-center space-y-8"
        >
          {/* Top subtle structural badge */}
          <div className="absolute top-0 inset-x-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-transparent h-1.5" />
          
          {/* Clean Success Icon */}
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100 shadow-md animate-bounce">
            <CheckCircle className="w-9 h-9" />
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-widest font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Application Received
            </div>
            <h2 className="font-sans font-bold text-3xl tracking-tight text-[#111111] sm:text-4xl">
              Application Successfully Submitted
            </h2>
            <p className="font-sans text-sm text-gray-500 leading-relaxed font-light max-w-xl mx-auto">
              Thank you for applying to Aurelia Global. Your application has been securely received and is now under internal review. Your membership request will be evaluated by our underwriting and compliance team. If your application is approved, you will receive an email and SMS with further instructions.
            </p>
          </div>

          {/* Application Metadata Display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-b border-gray-100 py-6 text-left">
            
            {/* Status Information */}
            <div className="space-y-4">
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Application ID</span>
                <span className="font-mono text-sm font-bold text-[#111111] bg-gray-50 px-2.5 py-1 rounded border border-gray-100 inline-block mt-1">
                  {applicationId}
                </span>
              </div>
              
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Application Status</span>
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#0057FF] mt-1">
                  <ShieldCheck className="w-4 h-4" />
                  Pending Review
                </span>
              </div>
            </div>

            {/* Assessment Details */}
            <div className="space-y-4 border-t sm:border-t-0 sm:border-l border-gray-100 pt-4 sm:pt-0 sm:pl-6">
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Preferred Tier</span>
                <span className="font-sans text-xs font-bold text-[#111111] inline-block mt-1.5">
                  Aurelia {preferredCard}
                </span>
              </div>
              
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-gray-400">Estimated Review Time</span>
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-gray-700 mt-1.5">
                  <Clock className="w-4 h-4 text-gray-400" />
                  2–5 Business Days
                </span>
              </div>
            </div>

          </div>

          {/* Verification Status Banner */}
          <div className="bg-[#FAFAFA] border border-[#EAEAEA] rounded-2xl p-4 text-left flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#0057FF] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-sans font-semibold text-xs text-[#111111]">Verification Details Sent</h4>
              <p className="font-sans text-[11px] text-gray-500 leading-normal font-light">
                A secure receipt and copy of your submission consent has been dispatched to <span className="font-semibold text-gray-700">{applicantEmail}</span>. Please keep your Application ID safe for reference.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={() => setRoute("/")}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#0057FF] hover:bg-[#0A1F44] text-white font-sans font-semibold text-xs tracking-wider uppercase px-6 py-4 rounded-full shadow transition-all duration-300 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Home</span>
            </button>
            
            <button
              onClick={() => setRoute("/support")}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 font-sans font-semibold text-xs tracking-wider uppercase px-6 py-4 rounded-full shadow-sm transition-all duration-300 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contact Support</span>
            </button>

            <button
              onClick={() => window.open("https://discord.gg/aurelia", "_blank")}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-sans font-semibold text-xs tracking-wider uppercase px-6 py-4 rounded-full transition-all duration-300 cursor-pointer"
            >
              <Users className="w-4 h-4" />
              <span>Join Community</span>
            </button>
          </div>

          {/* Subtext warning */}
          <p className="font-mono text-[9px] text-gray-400 max-w-sm mx-auto">
            Aurelia Private Office Underwriting Desk. Secure Node 09-TLS.
          </p>

        </motion.div>
      </div>
    </section>
  );
}
