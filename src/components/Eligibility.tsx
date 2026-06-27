import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, ArrowRight, UserCheck, ShieldAlert, Cpu, HeartHandshake, Eye, Award } from "lucide-react";

export default function Eligibility() {
  const steps = [
    {
      num: "01",
      title: "Complete Waitlist",
      description: "Provide basic, financial and corporate credentials through our premium registration portal.",
      icon: <Eye className="w-5 h-5 text-[#0057FF]" />
    },
    {
      num: "02",
      title: "Verify Identity",
      description: "Secure cross-border passport, PAN, and address parsing via automated zero-knowledge scans.",
      icon: <UserCheck className="w-5 h-5 text-[#0A1F44]" />
    },
    {
      num: "03",
      title: "Credit Bureau Verification",
      description: "Automated soft-pull checking of multi-national credit profiles without scoring damage.",
      icon: <Award className="w-5 h-5 text-[#4DA3FF]" />
    },
    {
      num: "04",
      title: "Internal Review",
      description: "Aurelia risk engine evaluates liquidity criteria and asset balances against limits.",
      icon: <Cpu className="w-5 h-5 text-[#16A34A]" />
    },
    {
      num: "05",
      title: "Invitation Decision",
      description: "Our membership committee finalizes status. Selected users receive private encrypted access keys.",
      icon: <ShieldAlert className="w-5 h-5 text-indigo-600" />
    },
    {
      num: "06",
      title: "Dashboard Activation",
      description: "Unlock the custom portal, generate physical metallic cards, and provision instant dynamic virtual assets.",
      icon: <HeartHandshake className="w-5 h-5 text-emerald-600" />
    }
  ];

  return (
    <section id="eligibility" className="py-24 bg-white border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0057FF]/10 text-[#0057FF] text-[10px] font-bold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0057FF]"></span>
            Onboarding Protocol
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#111111]">
            Our Seamless Six-Stage Verification Process
          </h2>
          <p className="font-sans text-base text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            Unlike legacy banking, our real-time digital risk underwriting model evaluates eligibility factors securely and dynamically.
          </p>
        </div>

        {/* Process Map - Visual Flow Card layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          
          {/* Subtle connecting lines for layout design */}
          <div className="hidden lg:block absolute inset-x-8 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#EAEAEA] to-transparent pointer-events-none -z-10" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              id={`eligibility-step-${step.num}`}
              whileHover={{ y: -5 }}
              className="bg-white border border-[#EAEAEA] rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#0057FF]/5 group"
            >
              {/* Corner Number */}
              <div className="absolute right-6 top-6 font-mono text-[32px] font-bold text-[#EAEAEA] group-hover:text-[#0057FF]/10 transition-colors leading-none">
                {step.num}
              </div>

              <div className="space-y-4 pr-10 text-left">
                {/* Icon Container */}
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100 group-hover:bg-[#0057FF]/5 group-hover:border-[#0057FF]/20 transition-all">
                  {step.icon}
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-sans font-bold text-sm text-[#111111] group-hover:text-[#0057FF] transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connecting arrows indicator */}
              {idx < 5 && (
                <div className="hidden lg:group-hover:flex absolute right-2 top-1/2 -translate-y-1/2 items-center text-[#0057FF]/40">
                  <ArrowRight className="w-4 h-4 animate-pulse" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Informative Security Footer Banner */}
        <div className="mt-16 bg-[#FAFAFA] border border-[#EAEAEA] rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-start space-x-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
            <div>
              <h4 className="font-sans font-bold text-xs text-[#111111]">
                Regulatory Compliance Guarantee
              </h4>
              <p className="font-sans text-[11px] text-gray-500 font-light mt-0.5 max-w-xl">
                Information gathered is processed strictly in accordance with GDPR, CCPA, and RBI LRS guidelines. Soft credit pulls will never affect your external score.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[10px] text-[#111111] font-bold uppercase tracking-wider">
              Underwriting Nodes Active
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
