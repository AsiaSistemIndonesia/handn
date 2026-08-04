"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Legal Inquiry",
    message: "",
  });

  const email = "hn@handlawfirm.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setShowInquiryModal(false);
      setFormData({
        name: "",
        email: "",
        subject: "Legal Inquiry",
        message: "",
      });
    }, 2000);
  };

  const practiceAreas = [
    {
      code: "01",
      title: "Corporate & Commercial",
      description:
        "Mergers & acquisitions, corporate restructuring, regulatory compliance, and cross-border commercial transactions.",
    },
    {
      code: "02",
      title: "Dispute Resolution & Litigation",
      description:
        "Strategic advocacy, commercial arbitration, white-collar defense, and complex civil litigation in Indonesian jurisdictions.",
    },
    {
      code: "03",
      title: "Banking, Finance & Capital Markets",
      description:
        "Structured finance, syndicated lending, project finance, debt restructuring, and financial regulatory advisory.",
    },
    {
      code: "04",
      title: "Infrastructure & Energy",
      description:
        "Project procurement, mining & natural resources, renewable energy projects, PPPs, and real estate development.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[#BA9448]/20 selection:text-[#0F1D30]">
      {/* Top Utility Bar */}
      <header className="border-b border-[#E5DFD3] bg-[#FAF8F5]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#BA9448] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#6E6A63]">
              Jakarta &bull; Indonesia
            </span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={handleCopyEmail}
              className="text-xs tracking-wider uppercase font-medium text-[#0F1D30] hover:text-[#BA9448] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>{email}</span>
              {copied ? (
                <span className="text-[10px] bg-[#BA9448] text-white px-2 py-0.5 rounded font-sans tracking-normal">
                  Copied
                </span>
              ) : (
                <svg
                  className="w-3.5 h-3.5 text-[#BA9448]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              )}
            </button>

            {/* <button
              onClick={() => setShowInquiryModal(true)}
              className="hidden sm:inline-flex text-xs uppercase tracking-[0.15em] font-medium px-4 py-2 border border-[#0F1D30] text-[#0F1D30] hover:bg-[#0F1D30] hover:text-[#FAF8F5] transition-all cursor-pointer"
            >
              Direct Inquiry
            </button> */}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 md:py-20 flex flex-col items-center">
        {/* Brand Logo Presentation */}
        <div className="mb-5 text-center flex flex-col items-center">
          <div className="relative w-44 h-44 md:w-56 md:h-56 mb-4 flex items-center justify-center p-2 bg-[#FAF8F5]">
            <Image
              src="/img/assets/logo.jpeg"
              alt="Harahap & Natapraja Law Firm Logo"
              width={240}
              height={240}
              priority
              className="object-contain mix-blend-multiply drop-shadow-sm"
            />
          </div>

          {/* Custom Elegant Line Divider */}
          <div className="w-48 sm:w-64 flex items-center justify-center gap-3 my-4 opacity-75">
            <div className="h-[1px] flex-1 bg-[#BA9448]" />
            <span className="text-[#BA9448] text-xs select-none">◇</span>
            <div className="h-[1px] flex-1 bg-[#BA9448]" />
          </div>
        </div>

        {/* Editorial Headline */}
        <div className="max-w-2xl text-center mb-14">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-[#0F1D30] tracking-tight leading-[1.25] mb-6">
            Refining Our Digital Presence
          </h1>
          {/* <p className="text-sm md:text-base text-[#52575D] leading-relaxed font-normal">
            Harahap & Natapraja Law Firm is constructing a comprehensive digital
            portal to support our corporate clients and legal partners. Our firm
            remains fully active across all legal practice divisions.
          </p> */}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5DFD3] bg-[#FAF8F5] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#7A756C]">
          <div>
            &copy; {new Date().getFullYear()} Harahap & Natapraja Law Firm. All
            rights reserved.
          </div>
          <div className="flex items-center gap-6">
            {/* <span>Corporate Governance</span> */}
            {/* <span>&bull;</span> */}
            {/* <span>Commercial Litigation</span> */}
            {/* <span>&bull;</span> */}
            <span>Jakarta, ID</span>
          </div>
        </div>
      </footer>

      {/* Direct Inquiry Modal */}
      {showInquiryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1D30]/60 backdrop-blur-sm animate-fadeIn">
          <div
            className="bg-[#FAF8F5] border border-[#E5DFD3] max-w-lg w-full p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowInquiryModal(false)}
              className="absolute top-6 right-6 text-[#7A756C] hover:text-[#0F1D30] text-sm uppercase tracking-wider font-mono cursor-pointer"
            >
              ✕ Close
            </button>

            <div className="mb-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#BA9448] font-semibold block mb-1">
                Direct Communication
              </span>
              <h3 className="font-serif text-2xl text-[#0F1D30] font-medium">
                Legal Inquiry Form
              </h3>
              <p className="text-xs text-[#62676D] mt-1">
                Submissions are sent directly to managing partners at Harahap &
                Natapraja.
              </p>
            </div>

            {formSubmitted ? (
              <div className="py-12 text-center">
                <div className="w-12 h-12 rounded-full bg-[#BA9448]/15 border border-[#BA9448] flex items-center justify-center mx-auto mb-4 text-[#BA9448]">
                  ✓
                </div>
                <h4 className="font-serif text-xl text-[#0F1D30] mb-2">
                  Inquiry Transmitted
                </h4>
                <p className="text-xs text-[#62676D]">
                  Thank you. Our legal coordinator will review your message
                  promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#0F1D30] mb-1.5">
                    Full Name / Title
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Adv. Budi Harahap"
                    className="w-full px-3.5 py-2.5 bg-[#F4F0E8] border border-[#E5DFD3] focus:border-[#BA9448] text-xs text-[#0F1D30] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#0F1D30] mb-1.5">
                    Corporate / Contact Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 bg-[#F4F0E8] border border-[#E5DFD3] focus:border-[#BA9448] text-xs text-[#0F1D30] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#0F1D30] mb-1.5">
                    Subject / Area of Advisory
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F4F0E8] border border-[#E5DFD3] focus:border-[#BA9448] text-xs text-[#0F1D30] outline-none transition-colors"
                  >
                    <option value="Legal Inquiry">Corporate Advisory</option>
                    <option value="Dispute Resolution">
                      Dispute Resolution & Litigation
                    </option>
                    <option value="Banking & Finance">
                      Banking & Structured Finance
                    </option>
                    <option value="General Consultation">
                      General Consultation
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#0F1D30] mb-1.5">
                    Brief Matter Summary
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Provide a concise description of your legal advisory requirement..."
                    className="w-full px-3.5 py-2.5 bg-[#F4F0E8] border border-[#E5DFD3] focus:border-[#BA9448] text-xs text-[#0F1D30] outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowInquiryModal(false)}
                    className="px-4 py-2.5 text-xs uppercase tracking-wider text-[#7A756C] hover:text-[#0F1D30] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#0F1D30] hover:bg-[#BA9448] text-white hover:text-[#0F1D30] font-medium text-xs uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Send Confidential Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
