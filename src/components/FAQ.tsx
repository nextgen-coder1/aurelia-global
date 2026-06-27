import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { faqData } from "../data";
import { FAQItem } from "../types";
import { Plus, Minus, Search, Sparkles } from "lucide-react";

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedFAQId, setExpandedFAQId] = useState<string | null>(null);

  const categories = [
    "All",
    "Eligibility",
    "Verification",
    "Credit Check",
    "International Payments",
    "Membership",
    "Security",
    "Privacy",
    "Waitlist",
  ];

  // Filter FAQs
  const filteredFAQs = faqData.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleExpand = (id: string) => {
    setExpandedFAQId(expandedFAQId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-white border-b border-[#EAEAEA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0057FF]/10 text-[#0057FF] text-[10px] font-bold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0057FF]"></span>
            Frequently Asked Questions
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl tracking-tight text-[#111111]">
            Curated Intelligence &amp; Inquiries
          </h2>
          <p className="font-sans text-base text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about Aurelia&apos;s soft credit check protocols, cross-border remittance architecture, and bespoke benefits.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search our financial database (e.g. Credit score, Forex limit, LRS)..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-[#EAEAEA] focus:border-[#0057FF] focus:outline-none text-sm transition-colors shadow-sm bg-[#FAFAFA]"
          />
        </div>

        {/* Categories Chips Row */}
        <div className="flex flex-wrap gap-1.5 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`faq-cat-btn-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => {
                setSelectedCategory(cat);
                setExpandedFAQId(null);
              }}
              className={`px-4 py-2 rounded-full font-sans text-xs font-semibold transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? "bg-[#0057FF] border-[#0057FF] text-white shadow-md shadow-[#0057FF]/10"
                  : "bg-white border-[#EAEAEA] text-gray-600 hover:text-[#0057FF] hover:border-[#0057FF]/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQs List */}
        <div className="space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq) => (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="bg-white border border-[#EAEAEA] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-md"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] font-bold text-[#0057FF] uppercase tracking-wider">
                      {faq.category}
                    </span>
                    <h3 className="font-sans font-bold text-sm sm:text-base text-[#111111] pr-4">
                      {faq.question}
                    </h3>
                  </div>

                  <div className="shrink-0 p-1 bg-gray-50 rounded-lg text-gray-400">
                    {expandedFAQId === faq.id ? (
                      <Minus className="w-4 h-4 text-[#0057FF]" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {/* Animated Answer Drawer */}
                <AnimatePresence initial={false}>
                  {expandedFAQId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-gray-100/60 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          ) : (
            <div className="text-center py-12 border border-dashed border-[#EAEAEA] rounded-2xl">
              <p className="font-sans text-sm text-gray-400">No matching questions found in this category.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="font-sans text-xs text-[#0057FF] font-bold mt-2 hover:underline cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
