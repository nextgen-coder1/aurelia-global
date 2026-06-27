import React from "react";
import { motion } from "motion/react";
import { Product } from "../types";
import { products } from "../data";
import { Shield, CreditCard, Landmark, Compass, CheckCircle2 } from "lucide-react";

interface ProductsProps {
  onJoinWaitlist: () => void;
}

export default function Products({ onJoinWaitlist }: ProductsProps) {
  // Map card image types to premium visual container elements
  const getCardIcon = (type: string) => {
    switch (type) {
      case "premium":
        return <CreditCard className="w-6 h-6 text-[#0057FF]" />;
      case "black":
        return <Shield className="w-6 h-6 text-[#0A1F44]" />;
      case "business":
        return <Landmark className="w-6 h-6 text-[#4DA3FF]" />;
      case "virtual":
        return <Compass className="w-6 h-6 text-[#16A34A]" />;
      default:
        return <CreditCard className="w-6 h-6 text-[#0057FF]" />;
    }
  };

  // Map card graphics for a stunning high-fidelity preview matching "Geometric Balance"
  const getCardPreview = (type: string) => {
    switch (type) {
      case "premium":
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#0A1F44] p-5 text-white flex flex-col justify-between overflow-hidden shadow-md">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
            <div className="flex justify-between items-start">
              <span className="font-mono text-[9px] tracking-widest text-white/70">AURELIA GLOBAL</span>
              <span className="font-sans font-bold text-xs">PREMIUM</span>
            </div>
            <div className="text-sm font-mono tracking-widest my-2">•••• •••• •••• 5022</div>
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-sans text-white/80">PROFESSIONAL</span>
              <div className="w-6 h-6 rounded-full bg-white/20 border border-white/10" />
            </div>
          </div>
        );
      case "black":
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-[#0A1F44] via-[#112244] to-[#050B14] p-5 text-white flex flex-col justify-between overflow-hidden shadow-lg border border-white/5">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-40" />
            <div className="flex justify-between items-start">
              <span className="font-mono text-[9px] tracking-widest text-white/50">AURELIA PRIVATE</span>
              <span className="font-sans font-bold text-xs text-[#4DA3FF]">BLACK</span>
            </div>
            <div className="text-sm font-mono tracking-widest my-2">•••• •••• •••• 8888</div>
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-sans text-white/60">INVITATION ONLY</span>
              <div className="flex -space-x-1.5">
                <div className="w-5 h-5 rounded-full bg-white/10 border border-white/20" />
                <div className="w-5 h-5 rounded-full bg-white/20 border border-white/10" />
              </div>
            </div>
          </div>
        );
      case "business":
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-[#FFFFFF] to-[#F1F5F9] p-5 text-[#111111] flex flex-col justify-between overflow-hidden shadow-sm border border-[#EAEAEA]">
            <div className="absolute inset-0 bg-gradient-to-bl from-[#4DA3FF]/10 to-transparent" />
            <div className="flex justify-between items-start">
              <span className="font-mono text-[9px] tracking-widest text-gray-500">AURELIA CORP</span>
              <span className="font-sans font-bold text-xs text-[#0A1F44]">BUSINESS</span>
            </div>
            <div className="text-sm font-mono tracking-widest my-2 text-gray-700 font-medium">•••• •••• •••• 9911</div>
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-sans text-gray-500">ENTERPRISE</span>
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#0057FF]/40 to-[#0A1F44]/40" />
            </div>
          </div>
        );
      case "virtual":
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-[#10B981] to-[#065F46] p-5 text-white flex flex-col justify-between overflow-hidden shadow-md">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/15 to-transparent" />
            <div className="flex justify-between items-start">
              <span className="font-mono text-[9px] tracking-widest text-white/80">AURELIA DIGITAL</span>
              <span className="font-sans font-bold text-xs text-[#A7F3D0]">VIRTUAL</span>
            </div>
            <div className="text-sm font-mono tracking-widest my-2 text-white/95">•••• •••• •••• TOKEN</div>
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-sans text-white/80">INSTANT USE</span>
              <div className="w-6 h-6 rounded-full bg-white/25 border border-white/10 flex items-center justify-center">
                <span className="text-[8px] font-mono font-bold">NFC</span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="products" className="py-24 bg-white border-t border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0057FF]/10 text-[#0057FF] text-[10px] font-bold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0057FF]"></span>
            Product Offerings
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#111111]">
            Our Premium Financial Vehicles
          </h2>
          <p className="font-sans text-base text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            Four tailored tiers engineered for unparalleled liquidity, global access, and state-of-the-art secure capital architecture.
          </p>
        </div>

        {/* 4 Premium Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              id={`product-card-${product.id}`}
              whileHover={{ y: -8 }}
              className="bg-white border border-[#EAEAEA] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-[#0057FF]/5 group h-full"
            >
              <div className="space-y-5">
                {/* Product Card Icon & Heading */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 bg-gray-50 rounded-xl group-hover:bg-[#0057FF]/5 transition-colors">
                    {getCardIcon(product.imageType)}
                  </div>
                  {product.imageType === "black" && (
                    <span className="font-mono text-[9px] font-bold tracking-wider text-[#0057FF] bg-[#0057FF]/10 px-2.5 py-1 rounded-full uppercase">
                      Strict Entry
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-sans font-bold text-lg text-[#111111] group-hover:text-[#0057FF] transition-colors">
                    {product.name}
                  </h3>
                  <p className="font-sans text-[11px] font-medium text-gray-400 mt-0.5 uppercase tracking-wider">
                    {product.subtitle}
                  </p>
                </div>

                {/* Stunning Card Preview */}
                <div className="pt-2">
                  {getCardPreview(product.imageType)}
                </div>

                <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
                  {product.description}
                </p>

                {/* Key Bullet List */}
                <ul className="space-y-2 pt-2 border-t border-[#EAEAEA]">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0057FF] mt-0.5 shrink-0" />
                      <span className="font-sans text-[11px] text-gray-600 font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-auto">
                <button
                  id={`product-action-${product.id}`}
                  onClick={onJoinWaitlist}
                  className="w-full font-sans font-semibold text-xs tracking-wide text-center py-3 rounded-xl border border-[#EAEAEA] text-[#111111] hover:bg-[#0057FF] hover:text-white hover:border-[#0057FF] transition-all duration-300 cursor-pointer"
                >
                  Request Access
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Grid Footer */}
        <div className="mt-16 text-center border-t border-[#EAEAEA] pt-8">
          <p className="font-mono text-[10px] tracking-widest text-gray-400 uppercase">
            Aurelia Portfolio • Underpinned by SECURE LEDGER PROTOCOLS
          </p>
        </div>

      </div>
    </section>
  );
}
