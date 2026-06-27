import React from "react";
import { motion } from "motion/react";
import { benefitsData } from "../data";
import * as LucideIcons from "lucide-react";

export default function Benefits() {
  const [activeCategoryIdx, setActiveCategoryIdx] = React.useState(0);

  // Helper to dynamically render Lucide Icons by name string
  const renderIcon = (name: string) => {
    // Fallback dictionary for icons
    const iconMap: { [key: string]: React.ComponentType<any> } = {
      Plane: LucideIcons.Plane,
      ShieldAlert: LucideIcons.ShieldAlert,
      Car: LucideIcons.Car,
      Anchor: LucideIcons.Anchor,
      Hotel: LucideIcons.Hotel,
      Percent: LucideIcons.Percent,
      Award: LucideIcons.Award,
      Cpu: LucideIcons.Cpu,
      BarChart: LucideIcons.BarChart2,
      Lock: LucideIcons.Lock,
      Compass: LucideIcons.Compass,
      Activity: LucideIcons.Activity,
      Sparkles: LucideIcons.Sparkles,
      Users: LucideIcons.Users,
      Smartphone: LucideIcons.Smartphone,
    };

    const IconComp = iconMap[name] || LucideIcons.Sparkles;
    return <IconComp className="w-5 h-5 text-[#0057FF]" />;
  };

  return (
    <section id="benefits" className="py-24 bg-[#FAFAFA] border-t border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0057FF]/10 text-[#0057FF] text-[10px] font-bold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0057FF]"></span>
            Elite Membership Benefits
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#111111]">
            Curated Privileges &amp; Global Access
          </h2>
          <p className="font-sans text-base text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            Unrestricted worldwide access, advanced cross-border settlement machinery, and 24/7 hyper-personalized human concierge.
          </p>
        </div>

        {/* Category Select Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-[#EAEAEA] pb-4">
          {benefitsData.map((category, idx) => (
            <button
              key={idx}
              id={`benefit-tab-${idx}`}
              onClick={() => setActiveCategoryIdx(idx)}
              className={`px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest transition-all border-b-2 cursor-pointer ${
                activeCategoryIdx === idx
                  ? "border-[#0057FF] text-[#0057FF]"
                  : "border-transparent text-gray-400 hover:text-[#111111]"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Selected Category Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefitsData[activeCategoryIdx].benefits.map((benefit, i) => (
            <motion.div
              key={benefit.id}
              id={`benefit-card-${benefit.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -6, borderColor: "#0057FF/40" }}
              className="bg-white border border-[#EAEAEA] rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-[#0057FF]/5 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Icon Circle */}
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-[#0057FF]/5 transition-colors border border-gray-100 group-hover:border-[#0057FF]/20">
                  {renderIcon(benefit.iconName)}
                </div>
                
                <h3 className="font-sans font-bold text-sm text-[#111111] group-hover:text-[#0057FF] transition-colors leading-snug">
                  {benefit.title}
                </h3>
                
                <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
                  {benefit.description}
                </p>
              </div>

              {/* Decorative mini subtle bullet */}
              <div className="pt-4 flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="font-mono text-[10px] text-[#0057FF] font-semibold">Active Tier Privilege</span>
                <LucideIcons.ArrowRight className="w-3 h-3 text-[#0057FF]" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Travel Partner Logos/Visual Overlay for authenticity */}
        <div className="mt-16 bg-white border border-[#EAEAEA] rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-70">
          <div className="flex flex-col items-center">
            <span className="font-mono text-[9px] font-bold tracking-[0.3em] text-gray-400 uppercase">Priority Pass</span>
            <span className="font-sans text-[10px] text-gray-300 font-light mt-1">Lounge Network</span>
          </div>
          <div className="flex flex-col items-center border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 w-full">
            <span className="font-mono text-[9px] font-bold tracking-[0.3em] text-gray-400 uppercase">LRS Compliance</span>
            <span className="font-sans text-[10px] text-gray-300 font-light mt-1">Automated Reporting</span>
          </div>
          <div className="flex flex-col items-center border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 w-full">
            <span className="font-mono text-[9px] font-bold tracking-[0.3em] text-gray-400 uppercase">Bespoke Concierge</span>
            <span className="font-sans text-[10px] text-gray-300 font-light mt-1">24/7 Attaché Access</span>
          </div>
          <div className="flex flex-col items-center border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 w-full">
            <span className="font-mono text-[9px] font-bold tracking-[0.3em] text-gray-400 uppercase">PCI-DSS lvl 1</span>
            <span className="font-sans text-[10px] text-gray-300 font-light mt-1">Sovereign Vault Security</span>
          </div>
        </div>

      </div>
    </section>
  );
}
