import React from "react";
import { motion } from "motion/react";
import { Phone, Mail, MessageSquare, ShieldAlert, Users, Sparkles, Clock } from "lucide-react";

export default function Contact() {
  const channels = [
    {
      id: "cc1",
      title: "Customer Care Attaché",
      detail: "+1 (800) AURELIA-GLOBAL",
      sub: "Dedicated human client services 24/7/365",
      action: "Call Toll-Free",
      icon: <Phone className="w-5 h-5 text-[#0057FF]" />
    },
    {
      id: "cc2",
      title: "Email Client Relations",
      detail: "privateoffice@aurelia.com",
      sub: "Response within 15 minutes guaranteed",
      action: "Draft Secure Message",
      icon: <Mail className="w-5 h-5 text-[#0A1F44]" />
    },
    {
      id: "cc3",
      title: "WhatsApp Attaché Desk",
      detail: "+44 7700 900077",
      sub: "Secure WhatsApp Business verified channel",
      action: "Initiate Private Chat",
      icon: <MessageSquare className="w-5 h-5 text-emerald-600" />
    },
    {
      id: "cc4",
      title: "Emergency Card Loss Hotline",
      detail: "+1 (212) 555-VIRTUAL",
      sub: "Immediate hardware freezing & zero-liability assurance",
      action: "Emergency Hot-Pull Line",
      icon: <ShieldAlert className="w-5 h-5 text-red-600" />
    },
    {
      id: "cc5",
      title: "Business & Institutional Enquiries",
      detail: "treasury@aurelia.com",
      sub: "Sovereign liquidity, scale-ups, and corporate vaults",
      action: "Request Corporate Package",
      icon: <Users className="w-5 h-5 text-indigo-600" />
    },
    {
      id: "cc6",
      title: "Active Live Chat Portal",
      detail: "Inside Aurelia Member App",
      sub: "Real-time AI Concierge Attaché + human backup",
      action: "Available post-activation",
      icon: <Sparkles className="w-5 h-5 text-[#4DA3FF]" />
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#FAFAFA] border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0057FF]/10 text-[#0057FF] text-[10px] font-bold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0057FF]"></span>
            Contact private office
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#111111]">
            Global Assistance &amp; Card Security
          </h2>
          <p className="font-sans text-base text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            Our private office operates continuous worldwide monitoring to service wealth and secure asset integrity instantaneously.
          </p>
        </div>

        {/* Contact Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {channels.map((ch) => (
            <motion.div
              key={ch.id}
              id={`contact-card-${ch.id}`}
              whileHover={{ y: -5 }}
              className="bg-white border border-[#EAEAEA] rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-[#0057FF]/5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header Icon */}
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center">
                  {ch.icon}
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-sans font-bold text-sm text-[#111111]">{ch.title}</h3>
                  <p className="font-mono text-xs font-bold text-[#0057FF]">{ch.detail}</p>
                  <p className="font-sans text-xs text-gray-500 font-light leading-relaxed">{ch.sub}</p>
                </div>
              </div>

              {/* Mini Action Prompt */}
              <div className="pt-6 mt-auto border-t border-gray-50 flex items-center justify-between text-[11px]">
                <span className="font-mono text-gray-400 uppercase flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> 15m Response
                </span>
                <span className="font-sans font-bold text-[#0057FF] group-hover:underline cursor-pointer">
                  {ch.action}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Security Banner */}
        <div className="mt-12 bg-white border border-[#EAEAEA] rounded-2xl p-6 max-w-xl mx-auto text-center space-y-2">
          <p className="font-sans text-xs text-[#111111] font-semibold">
            Need urgent assistance?
          </p>
          <p className="font-sans text-xs text-gray-500 font-light">
            In case of emergency hardware card theft or loss, please call the emergency hotline or click the Freeze Card button directly inside your Aurelia Member App immediately.
          </p>
        </div>

      </div>
    </section>
  );
}
