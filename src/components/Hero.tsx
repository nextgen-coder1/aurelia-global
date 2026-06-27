import React from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ArrowUpRight, Sparkles, Shield, Compass, Landmark } from "lucide-react";

interface HeroProps {
  onJoinWaitlist: () => void;
  onCheckEligibility: () => void;
}

export default function Hero({ onJoinWaitlist, onCheckEligibility }: HeroProps) {
  // Use framer motion values for 3D card tilt effect on mouse move
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse coordinate to rotation degrees
  const rotateX = useTransform(y, [-300, 300], [20, -20]);
  const rotateY = useTransform(x, [-300, 300], [-20, 20]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] pt-32 pb-20 flex items-center bg-white overflow-hidden"
    >
      {/* Background Decorative Lines and Orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft elegant blue radial gradient in top right */}
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-radial from-blue-50 to-transparent opacity-75 blur-3xl" />
        {/* Soft accent glow behind the card */}
        <div className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-gradient-radial from-[#4DA3FF]/10 to-transparent opacity-50 blur-3xl animate-pulse" />
        
        {/* Ultra-fine grid system lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#EAEAEA_1px,transparent_1px),linear-gradient(to_bottom,#EAEAEA_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-35" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-[#4DA3FF]/20 px-3.5 py-1.5 rounded-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#0057FF]" />
              <span className="font-mono text-[11px] font-bold tracking-wider uppercase bg-gradient-to-r from-[#0057FF] to-[#0A1F44] bg-clip-text text-transparent">
                Aurelia Membership Status: 2026 Cohort Open
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#111111] leading-[1.08]"
            >
              Experience the Future of <br />
              <span className="bg-gradient-to-r from-[#0057FF] via-[#0A1F44] to-[#0057FF] bg-clip-text text-transparent bg-[size:200%_auto] animate-text-shimmer">
                Elite Global Finance.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed font-light"
            >
              Invitation-only premium membership for international payments, luxury travel, exclusive experiences, and intelligent financial infrastructure.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 max-w-md sm:max-w-none"
            >
              <button
                id="hero-cta-join-waitlist"
                onClick={onJoinWaitlist}
                className="group flex items-center justify-center space-x-2 font-sans font-semibold text-sm tracking-wide text-white bg-[#0057FF] hover:bg-[#0A1F44] shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 px-8 py-4 rounded-full cursor-pointer"
              >
                <span>Join Waitlist</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
              </button>
              <button
                id="hero-cta-check-eligibility"
                onClick={onCheckEligibility}
                className="flex items-center justify-center space-x-2 font-sans font-semibold text-sm tracking-wide text-[#111111] bg-white hover:bg-gray-50 border border-[#EAEAEA] hover:border-[#0057FF]/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 px-8 py-4 rounded-full cursor-pointer"
              >
                <span>Check Eligibility</span>
              </button>
            </motion.div>

            {/* Bottom mini core benefits badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="pt-6 border-t border-[#EAEAEA] grid grid-cols-3 gap-4 text-left max-w-lg"
            >
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#0057FF] font-bold block">0% FOREX</span>
                <span className="font-sans text-[11px] text-gray-500 font-light block leading-tight">Interbank Exchange Rails</span>
              </div>
              <div className="space-y-1 border-l border-gray-150 pl-4">
                <span className="font-mono text-xs text-[#0057FF] font-bold block">24/7 ELITE</span>
                <span className="font-sans text-[11px] text-gray-500 font-light block leading-tight">Dedicated Attache</span>
              </div>
              <div className="space-y-1 border-l border-gray-150 pl-4">
                <span className="font-mono text-xs text-[#0057FF] font-bold block">SECURE VAULT</span>
                <span className="font-sans text-[11px] text-gray-500 font-light block leading-tight">Multi-Signature Consensus</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visual: 3D Floating Metallic Card */}
          <div className="lg:col-span-5 flex justify-center items-center relative min-h-[360px] sm:min-h-[420px]">
            {/* Glowing Blue Lighting Background behind the card */}
            <div className="absolute w-[280px] h-[280px] sm:w-[320px] sm:image-size-[320px] bg-gradient-to-tr from-[#0057FF] to-[#4DA3FF] rounded-full blur-[80px] opacity-35 animate-pulse z-0" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: -10 }}
              transition={{
                duration: 1.2,
                ease: "easeOut",
                // Combine with infinite up-and-down floating animation after load
                y: {
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                }
              }}
              style={{
                perspective: 1000,
              }}
              className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] h-[220px] sm:h-[240px] cursor-pointer"
            >
              <motion.div
                id="hero-floating-metallic-card"
                style={{
                  rotateX: rotateX,
                  rotateY: rotateY,
                  transformStyle: "preserve-3d",
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative w-full h-full rounded-2xl p-6 sm:p-8 bg-gradient-to-tr from-[#050B14] via-[#0A1F44] to-[#122A59] border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] overflow-hidden"
              >
                {/* Metallic shine reflection effect lines */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none -skew-x-12 transform translate-x-[-100%] animate-[shimmer_6s_infinite] bg-[length:200%_100%]" />
                
                {/* Outer dynamic light accent borders */}
                <div className="absolute inset-px rounded-[15px] border border-white/5 bg-transparent pointer-events-none" />

                {/* Card Content - Front */}
                <div className="relative h-full flex flex-col justify-between select-none" style={{ transform: "translateZ(50px)" }}>
                  
                  {/* Top: Chip & Brand */}
                  <div className="flex justify-between items-start">
                    {/* Metallic Microchip */}
                    <div className="w-10 sm:w-12 h-8 rounded-md bg-gradient-to-br from-yellow-100 via-amber-200 to-yellow-400 p-1 flex flex-col justify-between opacity-85 border border-white/10 shadow-inner">
                      <div className="h-[1px] bg-[#111111]/10 w-full" />
                      <div className="h-[1px] bg-[#111111]/10 w-full" />
                      <div className="h-[1px] bg-[#111111]/10 w-full" />
                    </div>
                    {/* Brand Identifier */}
                    <div className="text-right">
                      <div className="font-sans font-bold text-sm tracking-wider text-white uppercase leading-none">
                        Aurelia
                      </div>
                      <div className="font-mono text-[8px] tracking-widest text-[#4DA3FF] leading-none uppercase mt-0.5">
                        Black Card
                      </div>
                    </div>
                  </div>

                  {/* Middle: Signature Emblem / NFC */}
                  <div className="flex justify-between items-center opacity-80">
                    <svg
                      className="w-8 h-8 text-white/45"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M5 12h14M12 5v14" strokeLinecap="round" />
                    </svg>
                    <div className="flex space-x-1">
                      <div className="w-4 h-4 rounded-full bg-white/10" />
                      <div className="w-4 h-4 rounded-full bg-white/20 -ml-2" />
                    </div>
                  </div>

                  {/* Bottom: Holder & Number */}
                  <div className="space-y-1.5 text-left">
                    <div className="font-mono text-xs sm:text-sm tracking-[0.25em] text-white font-medium">
                      ✦✦✦✦  ✦✦✦✦  ✦✦✦✦  2026
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="font-sans text-[7px] tracking-widest text-gray-400 uppercase leading-none">
                          Cardholder
                        </div>
                        <div className="font-sans text-[10px] sm:text-xs text-white uppercase tracking-wider font-light mt-0.5">
                          Elected Member
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-sans text-[7px] tracking-widest text-gray-400 uppercase leading-none">
                          Exp
                        </div>
                        <div className="font-mono text-[10px] sm:text-xs text-white font-light mt-0.5">
                          12/31
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
