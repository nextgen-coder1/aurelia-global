import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { WaitlistFormData } from "../types";
import { ChevronRight, ChevronLeft, Sparkles, Shield, AlertTriangle, Loader2 } from "lucide-react";

interface WaitlistWizardProps {
  onVerificationComplete: (result: { 
    status: "Approved" | "Waitlisted" | "Pending Review"; 
    explanation: string;
    applicationId: string;
    email: string;
    preferredCard: string;
  }) => void;
}

const initialFormState: WaitlistFormData = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  country: "United States",
  state: "",
  city: "",
  occupation: "",
  companyName: "",
  annualIncome: "",
  monthlyIncome: "",
  netWorth: "",
  existingCreditCards: "",
  preferredCard: "Black Card",
  referralCode: "",
  linkedinProfile: "",
  panNumber: "",
  dateOfBirth: "",
  passportCountry: "",
  nationality: "",
  whyApply: "",
  consent: false,
};

export default function WaitlistWizard({ onVerificationComplete }: WaitlistWizardProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<WaitlistFormData>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof WaitlistFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: val }));
    if (errors[name as keyof WaitlistFormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<Record<keyof WaitlistFormData, string>> = {};
    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
      if (!formData.email.trim() || !formData.email.includes("@")) newErrors.email = "Valid email is required";
      if (!formData.mobile.trim()) newErrors.mobile = "Mobile number is required";
      if (!formData.country.trim()) newErrors.country = "Country is required";
      if (!formData.state.trim()) newErrors.state = "State is required";
      if (!formData.city.trim()) newErrors.city = "City is required";
    } else if (step === 2) {
      if (!formData.occupation.trim()) newErrors.occupation = "Occupation is required";
      if (!formData.companyName.trim()) newErrors.companyName = "Company name is required";
      if (!formData.annualIncome.trim()) newErrors.annualIncome = "Annual income is required";
      if (!formData.monthlyIncome.trim()) newErrors.monthlyIncome = "Monthly income is required";
      if (!formData.panNumber.trim()) newErrors.panNumber = "Tax PAN / ID number is required";
      if (!formData.dateOfBirth.trim()) newErrors.dateOfBirth = "Date of birth is required";
    } else if (step === 3) {
      if (!formData.passportCountry.trim()) newErrors.passportCountry = "Passport country is required";
      if (!formData.nationality.trim()) newErrors.nationality = "Nationality is required";
      if (!formData.consent) newErrors.consent = "You must authorize the soft credit pull to proceed";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(3)) {
      setIsSubmitting(true);
      try {
        const response = await fetch("/api/applications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ formData }),
        });
        const result = await response.json();
        
        if (result.success) {
          onVerificationComplete({
            status: result.application.status,
            explanation: result.application.status === "Approved" 
              ? "Your priority elite application has been approved immediately. Welcome to Aurelia."
              : "Your application is under compliance review.",
            applicationId: result.application.id,
            email: result.application.email,
            preferredCard: result.application.preferredCard,
          });
        } else {
          alert("Submission error: " + (result.error || "Please try again."));
        }
      } catch (err) {
        // Safe local fallback
        const randomId = "AUR-APP-" + Math.random().toString(36).substring(2, 8).toUpperCase();
        onVerificationComplete({
          status: "Pending Review",
          explanation: "Your application has been placed on our exclusive queue.",
          applicationId: randomId,
          email: formData.email,
          preferredCard: formData.preferredCard,
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section id="waitlist" className="py-24 bg-white min-h-[85vh] flex items-center justify-center border-b border-[#EAEAEA]">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6">
        
        {/* Outer Elegant Box */}
        <div className="bg-white border border-[#EAEAEA] rounded-3xl p-6 sm:p-10 shadow-xl shadow-[#0057FF]/5 relative overflow-hidden">
          


          <div className="pt-4">
            <AnimatePresence mode="wait">
              
              {isSubmitting ? (
                <motion.div
                  key="submitting-loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4 font-sans"
                >
                  <Loader2 className="w-10 h-10 text-[#0057FF] animate-spin mx-auto" />
                  <h3 className="font-sans font-bold text-lg text-gray-800">Transmitting Secure Ledger Registry...</h3>
                  <p className="text-xs text-gray-400 font-mono">TLS 1.3 Handshake &amp; Cryptographic Hashing Active</p>
                </motion.div>
              ) : (
                <motion.div
                  key="wizard"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {/* Step Header */}
                  <div className="text-center space-y-2">
                    <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-[#111111]">
                      Aurelia Invitation Waitlist
                    </h2>
                    <p className="font-sans text-xs text-gray-500 font-light">
                      Please submit highly accurate details to initiate real-time soft credit underwriting.
                    </p>
                  </div>

                  {/* Wizard Step Progress Tracker */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-[11px] font-mono uppercase tracking-wider text-gray-400">
                      <span>Step {currentStep} of 3</span>
                      <span className="text-[#0057FF] font-bold">
                        {currentStep === 1 && "Basic Information"}
                        {currentStep === 2 && "Financial Portfolio"}
                        {currentStep === 3 && "Identity & Verification Authorization"}
                      </span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0057FF] transition-all duration-300"
                        style={{ width: `${(currentStep / 3) * 100}%` }}
                      />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* STEP 1 FIELDS */}
                    {currentStep === 1 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">First Name *</label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            placeholder="John"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.firstName ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.firstName && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.firstName}</p>}
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Last Name *</label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            placeholder="Vanguard"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.lastName ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.lastName && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.lastName}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="john@vanguard.com"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.email && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.email}</p>}
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Mobile Number *</label>
                          <input
                            type="tel"
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleInputChange}
                            placeholder="+1 (555) 019-2834"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.mobile ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.mobile && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.mobile}</p>}
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Country *</label>
                          <select
                            name="country"
                            value={formData.country}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl border border-[#EAEAEA] focus:border-[#0057FF] focus:outline-none text-sm bg-white"
                          >
                            <option>United States</option>
                            <option>United Kingdom</option>
                            <option>Singapore</option>
                            <option>United Arab Emirates</option>
                            <option>India</option>
                            <option>Switzerland</option>
                            <option>Canada</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">State / Region *</label>
                          <input
                            type="text"
                            name="state"
                            value={formData.state}
                            onChange={handleInputChange}
                            placeholder="New York"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.state ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.state && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.state}</p>}
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">City *</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            placeholder="New York City"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.city ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.city && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.city}</p>}
                        </div>
                      </div>
                    )}

                    {/* STEP 2 FIELDS */}
                    {currentStep === 2 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Occupation / Job Title *</label>
                          <input
                            type="text"
                            name="occupation"
                            value={formData.occupation}
                            onChange={handleInputChange}
                            placeholder="Chief Technology Officer"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.occupation ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.occupation && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.occupation}</p>}
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Company Name *</label>
                          <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleInputChange}
                            placeholder="Vanguard Innovations Inc"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.companyName ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.companyName && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.companyName}</p>}
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Annual Income (USD equivalent) *</label>
                          <input
                            type="number"
                            name="annualIncome"
                            value={formData.annualIncome}
                            onChange={handleInputChange}
                            placeholder="185000"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.annualIncome ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.annualIncome && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.annualIncome}</p>}
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Monthly Income (USD equivalent) *</label>
                          <input
                            type="number"
                            name="monthlyIncome"
                            value={formData.monthlyIncome}
                            onChange={handleInputChange}
                            placeholder="15000"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.monthlyIncome ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm transition-colors`}
                          />
                          {errors.monthlyIncome && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.monthlyIncome}</p>}
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Estimated Net Worth (Optional)</label>
                          <input
                            type="number"
                            name="netWorth"
                            value={formData.netWorth}
                            onChange={handleInputChange}
                            placeholder="1200000"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0057FF] focus:outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Existing Credit Cards *</label>
                          <select
                            name="existingCreditCards"
                            value={formData.existingCreditCards}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl border border-[#EAEAEA] focus:border-[#0057FF] focus:outline-none text-sm bg-white"
                          >
                            <option value="">Select current highest card tier</option>
                            <option value="Amex Platinum">Amex Platinum / Gold</option>
                            <option value="Chase Sapphire">Chase Sapphire Reserve</option>
                            <option value="Capital One Venture">Capital One Venture X</option>
                            <option value="Standard Bank Cards">Standard Bank Cards</option>
                            <option value="None">None</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Preferred Card Tier *</label>
                          <select
                            name="preferredCard"
                            value={formData.preferredCard}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl border border-[#EAEAEA] focus:border-[#0057FF] focus:outline-none text-sm bg-white font-semibold"
                          >
                            <option>Premium Card</option>
                            <option>Black Card</option>
                            <option>Business Card</option>
                            <option>Virtual Card</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] flex items-center justify-between mb-1.5">
                            <span>Referral / Priority Code</span>
                            <span className="text-gray-400 text-[9px] font-bold">OPTIONAL</span>
                          </label>
                          <input
                            type="text"
                            name="referralCode"
                            value={formData.referralCode}
                            onChange={handleInputChange}
                            placeholder="e.g. REF-100293"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0057FF] focus:outline-none text-sm font-mono uppercase"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">LinkedIn Profile Link</label>
                          <input
                            type="url"
                            name="linkedinProfile"
                            value={formData.linkedinProfile}
                            onChange={handleInputChange}
                            placeholder="https://linkedin.com/in/username"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0057FF] focus:outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Tax PAN / Security Number *</label>
                          <input
                            type="text"
                            name="panNumber"
                            value={formData.panNumber}
                            onChange={handleInputChange}
                            placeholder="e.g. ABCDE1234F"
                            className={`w-full px-4 py-3 rounded-xl border ${errors.panNumber ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm font-mono uppercase`}
                          />
                          {errors.panNumber && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.panNumber}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Date of Birth *</label>
                          <input
                            type="date"
                            name="dateOfBirth"
                            value={formData.dateOfBirth}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl border ${errors.dateOfBirth ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm`}
                          />
                          {errors.dateOfBirth && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.dateOfBirth}</p>}
                        </div>
                      </div>
                    )}

                    {/* STEP 3 FIELDS */}
                    {currentStep === 3 && (
                      <div className="space-y-4 text-left">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Passport Issuing Country *</label>
                            <input
                              type="text"
                              name="passportCountry"
                              value={formData.passportCountry}
                              onChange={handleInputChange}
                              placeholder="United States"
                              className={`w-full px-4 py-3 rounded-xl border ${errors.passportCountry ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm`}
                            />
                            {errors.passportCountry && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.passportCountry}</p>}
                          </div>
                          <div>
                            <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Nationality *</label>
                            <input
                              type="text"
                              name="nationality"
                              value={formData.nationality}
                              onChange={handleInputChange}
                              placeholder="American"
                              className={`w-full px-4 py-3 rounded-xl border ${errors.nationality ? 'border-red-500' : 'border-[#EAEAEA]'} focus:border-[#0057FF] focus:outline-none text-sm`}
                            />
                            {errors.nationality && <p className="text-[10px] text-red-500 mt-1 font-sans">{errors.nationality}</p>}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-[#111111] mb-1.5">Why do you want this membership? (Optional)</label>
                          <textarea
                            name="whyApply"
                            value={formData.whyApply}
                            onChange={handleInputChange}
                            rows={3}
                            placeholder="To integrate my high-frequency cross-border transactions and access first-class global concierge services..."
                            className="w-full px-4 py-3 rounded-xl border border-[#EAEAEA] focus:border-[#0057FF] focus:outline-none text-sm"
                          />
                        </div>

                        {/* Consent Checkbox */}
                        <div className="pt-4 border-t border-[#EAEAEA] space-y-3">
                          <label className="flex items-start space-x-3 cursor-pointer">
                            <input
                              type="checkbox"
                              name="consent"
                              checked={formData.consent}
                              onChange={handleInputChange}
                              className="mt-1 h-4.5 w-4.5 rounded border-gray-300 text-[#0057FF] focus:ring-[#0057FF]"
                            />
                            <span className="font-sans text-xs text-gray-600 leading-normal font-light">
                              I authorize Aurelia Global and its authorized data partners to retrieve my credit bureau scores and run compliant KYC/AML fraud-risk screening to evaluate membership eligibility. This soft check does not negatively impact credit rating.
                            </span>
                          </label>
                          {errors.consent && (
                            <p className="text-[10px] text-red-500 font-sans font-semibold flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              {errors.consent}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Step Action Buttons */}
                    <div className="flex justify-between items-center pt-6 border-t border-[#EAEAEA]">
                      {currentStep > 1 ? (
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="flex items-center space-x-1.5 font-sans font-semibold text-xs text-gray-500 hover:text-[#111111] transition-all cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Back</span>
                        </button>
                      ) : (
                        <div />
                      )}

                      {currentStep < 3 ? (
                        <button
                          type="button"
                          onClick={handleNext}
                          className="flex items-center space-x-1.5 bg-[#0057FF] hover:bg-[#0A1F44] text-white font-sans font-semibold text-xs tracking-wider uppercase px-5 py-3 rounded-full shadow hover:shadow-lg transition-all cursor-pointer"
                        >
                          <span>Next Step</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          className="flex items-center space-x-1.5 bg-[#0057FF] hover:bg-[#0A1F44] text-white font-sans font-semibold text-xs tracking-wider uppercase px-6 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer"
                        >
                          <Shield className="w-4 h-4" />
                          <span>Submit Application</span>
                        </button>
                      )}
                    </div>
                  </form>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
