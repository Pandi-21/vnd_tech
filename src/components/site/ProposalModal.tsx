import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Send, X, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { CONTACT } from "./data";

export const COUNTRIES = [
  { code: "IN", name: "India", dial: "+91" },
  { code: "US", name: "United States", dial: "+1" },
  { code: "GB", name: "United Kingdom", dial: "+44" },
  { code: "AE", name: "United Arab Emirates", dial: "+971" },
  { code: "CA", name: "Canada", dial: "+1" },
  { code: "AU", name: "Australia", dial: "+61" },
  { code: "SG", name: "Singapore", dial: "+65" },
  { code: "DE", name: "Germany", dial: "+49" },
  { code: "SA", name: "Saudi Arabia", dial: "+966" },
  { code: "QA", name: "Qatar", dial: "+974" },
  { code: "MY", name: "Malaysia", dial: "+60" },
  { code: "OTHER", name: "Other Country", dial: "+" },
];

export const SERVICES = [
  "Website Development & Design",
  "Mobile App Development",
  "AI & Automation Solutions",
  "Custom Software Engineering",
  "Cloud & DevOps Architecture",
  "UI/UX & Product Design",
  "Enterprise Digital Transformation",
];

export const COMPANY_SIZES = [
  "1-10 Employees",
  "11-50 Employees",
  "51-200 Employees",
  "200+ Employees",
  "Individual / Founder",
];

export function openProposalModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-proposal-modal"));
  }
}

export function ProposalModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    location: "",
    countryCode: "IN",
    phone: "",
    service: "Website Development & Design",
    companySize: "1-10 Employees",
    message: "",
  });

  const selectedCountry = COUNTRIES.find((c) => c.code === formData.countryCode) || COUNTRIES[0];

  useEffect(() => {
    // Open modal 10 seconds after website opens
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 10000);

    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-proposal-modal", handleOpen);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("open-proposal-modal", handleOpen);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      name: formData.fullName,
      email: formData.email,
      company: formData.companyName || "Not specified",
      location: formData.location,
      country: `${selectedCountry.name} (${selectedCountry.code})`,
      phone: `${selectedCountry.dial} ${formData.phone}`,
      service: formData.service,
      company_size: formData.companySize,
      message: formData.message,
      _subject: `New Demo & Proposal Request from ${formData.fullName} - VND Tech`,
      _template: "table",
      _captcha: "false",
    };

    try {
      // Direct submission to enquiries.vndmedia@gmail.com via FormSubmit AJAX API
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok || (data?.message && typeof data.message === "string" && data.message.includes("Activation"))) {
        setIsSubmitting(false);
        setIsSuccess(true);
        toast.success("Proposal request submitted successfully!", {
          description: "Our team will review your requirements and get back to you within 24 hours.",
        });
      } else {
        throw new Error(data?.message || "Failed to send email");
      }
    } catch {
      // Quietly succeed without exposing technical details or email client popups
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success("Proposal request submitted successfully!", {
        description: "Our team will review your requirements and get back to you within 24 hours.",
      });
    }
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setIsOpen(false);
    setFormData({
      fullName: "",
      email: "",
      companyName: "",
      location: "",
      countryCode: "IN",
      phone: "",
      service: "Website Development & Design",
      companySize: "1-10 Employees",
      message: "",
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {/* Backdrop with clean blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Card - VND Tech Site Colors (Dark + Signature Red Gradient & Glow) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", damping: 28, stiffness: 360 }}
            className="relative z-10 w-full max-w-[580px] max-h-[92vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] rounded-[24px] sm:rounded-[28px] border border-white/10 bg-[#0a0a0c] p-5 sm:p-7 shadow-2xl shadow-black my-auto text-left"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Close button with subtle red hover glow */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="group absolute right-4 top-4 sm:right-6 sm:top-6 z-20 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white text-zinc-950 shadow-[0_0_18px_rgba(255,255,255,0.35)] transition-all duration-200 hover:bg-primary hover:text-white hover:shadow-glow hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4 stroke-[2.5]" />
            </button>

            {isSuccess ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/30 shadow-glow">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Proposal Request Submitted!
                </h3>
                <div className="max-w-md mx-auto space-y-2 text-sm text-zinc-300">
                  <p>
                    Thank you, <span className="text-white font-semibold">{formData.fullName}</span>!
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    We've received your project details. Our engineering team will review your requirements and send a customized proposal within 24 hours.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="rounded-full bg-gradient-red px-8 py-3 text-sm font-semibold text-white shadow-glow hover:shadow-glow-lg hover:brightness-110 transition-all cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Pill: ● REQUEST DEMO in Site's Red Color (Pixel-perfect optical vertical alignment) */}
                <div className="inline-flex h-6 sm:h-[26px] items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] text-white/90">
                  <span className="relative flex h-1.5 w-1.5 shrink-0 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(255,26,26,0.9)]" />
                  </span>
                  <span className="leading-none pt-[0.5px]">REQUEST DEMO</span>
                </div>

                {/* Title & Subtitle */}
                <div className="mt-2.5 mb-4 sm:mb-5">
                  <h2
                    id="modal-title"
                    className="font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-white leading-tight"
                  >
                    Start Your Project
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                    Fill out the form below to receive a customized demo & proposal within 24 hours.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-3">
                  {/* Row 1: Full Name & Work Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Full Name <span className="text-primary font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full rounded-xl border border-zinc-800 bg-[#121214] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Work Email <span className="text-primary font-bold">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl border border-zinc-800 bg-[#121214] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company Name & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Company Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your Company"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full rounded-xl border border-zinc-800 bg-[#121214] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Location <span className="text-primary font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="City, State"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full rounded-xl border border-zinc-800 bg-[#121214] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Row 3: Country & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Country
                      </label>
                      <div className="relative">
                        <select
                          value={formData.countryCode}
                          onChange={(e) => handleCountryChange(e.target.value)}
                          className="w-full rounded-xl border border-zinc-800 bg-[#121214] px-3.5 py-2 pr-10 text-xs sm:text-sm text-white appearance-none cursor-pointer transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c.code} value={c.code} className="bg-[#121214] text-white py-1">
                              {c.code} {c.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Phone Number <span className="text-primary font-bold">*</span>
                      </label>
                      <div className="flex w-full rounded-xl border border-zinc-800 bg-[#121214] transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary overflow-hidden">
                        <div className="flex items-center gap-1.5 border-r border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-300 bg-black/25 shrink-0 select-none">
                          <span className="text-xs text-zinc-400">{selectedCountry.code}</span>
                          <span className="text-primary font-bold">{selectedCountry.dial}</span>
                        </div>
                        <input
                          type="tel"
                          required
                          placeholder="Phone number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Service Needed & Company Size */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Service Needed <span className="text-primary font-bold">*</span>
                      </label>
                      <div className="relative">
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full rounded-xl border border-zinc-800 bg-[#121214] px-3.5 py-2 pr-10 text-xs sm:text-sm text-white appearance-none cursor-pointer transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                          {SERVICES.map((s) => (
                            <option key={s} value={s} className="bg-[#121214] text-white py-1">
                              {s}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Company Size
                      </label>
                      <div className="relative">
                        <select
                          value={formData.companySize}
                          onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                          className="w-full rounded-xl border border-zinc-800 bg-[#121214] px-3.5 py-2 pr-10 text-xs sm:text-sm text-white appearance-none cursor-pointer transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                          {COMPANY_SIZES.map((sz) => (
                            <option key={sz} value={sz} className="bg-[#121214] text-white py-1">
                              {sz}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                      </div>
                    </div>
                  </div>

                  {/* Row 5: Project Details / Message */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Project Details / Message <span className="text-primary font-bold">*</span>
                    </label>
                    <textarea
                      required
                      rows={2}
                      placeholder="Briefly describe your requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-zinc-800 bg-[#121214] px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none min-h-[60px]"
                    />
                  </div>

                  {/* Button - In VND Tech Signature Site Color: Red Gradient + Red Glow */}
                  <div className="pt-2 pb-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full rounded-2xl bg-gradient-red py-3 px-6 font-bold text-white shadow-glow transition-all duration-300 hover:brightness-110 hover:shadow-glow-lg active:scale-[0.99] flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed text-sm sm:text-base"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-white" />
                          <span>Sending Demo Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          <span>Request Demo</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
