"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import NavBar from "@/components/NavBar";
import { addStoredPromotion, buildPromotion } from "@/lib/promotionStore";

// ---------------------------------------------------------------------------
// Calendar date lookup (auto-fills Buy-In / Sell-Out once calendar is picked)
// ---------------------------------------------------------------------------
const CALENDAR_DATES: Record<string, { buyIn: string; sellOut: string }> = {
  "Asda Quarter 3":  { buyIn: "07/15/2024 - 07/23/2024", sellOut: "07/23/2024 - 07/30/2024" },
  "Asda Quarter 4":  { buyIn: "10/01/2024 - 10/10/2024", sellOut: "10/10/2024 - 10/31/2024" },
  "Boots Q3":        { buyIn: "07/01/2024 - 07/07/2024", sellOut: "07/07/2024 - 07/28/2024" },
};

export default function NewPromotionPage() {
  const router = useRouter();

  const [name, setName]                   = useState("");
  const [mechanic, setMechanic]           = useState("");
  const [customerLevel, setCustomerLevel] = useState("");
  const [customer, setCustomer]           = useState("");
  const [productLevel, setProductLevel]   = useState("");
  const [products, setProducts]           = useState("");
  const [calendar, setCalendar]           = useState("");

  const dates = calendar ? CALENDAR_DATES[calendar] : null;

  const isComplete =
    name.trim() !== "" &&
    mechanic !== "" &&
    customerLevel !== "" &&
    customer !== "" &&
    productLevel !== "" &&
    products !== "" &&
    calendar !== "";

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col">
      {/* Purple mini-hero — nav lives inside so it gets white text */}
      <div
        className="relative"
        style={{ background: "linear-gradient(95.37deg, #4b286d 35%, #634086 96%)" }}
      >
        <NavBar />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "url('/hero-pattern.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "screen",
            opacity: 0.05,
          }}
          aria-hidden
        />
        <div className="relative max-w-[1440px] mx-auto px-6 py-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1 text-[14px] text-white mb-4" style={{ fontFamily: "var(--font-hn-telus)" }}>
            <Link href="/" className="font-bold hover:underline" style={{ fontFamily: "var(--font-hn-telus-display)" }}>Home</Link>
            <span className="opacity-80">/</span>
            <Link href="/promotions" className="font-bold hover:underline" style={{ fontFamily: "var(--font-hn-telus-display)" }}>Promotions</Link>
            <span className="opacity-80">/</span>
            <span>New Promotion</span>
          </nav>

          {/* Title row */}
          <div className="flex items-center gap-3">
            <div className="bg-[#f8f0ff] text-[#65299e] text-[14px] font-bold px-2 py-1 rounded-[8px]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
              SHP-1
            </div>
            <h1 className="text-white text-[28px] font-bold" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
              New Promotion
            </h1>
            <span className="bg-[#eef0f2] text-[#2a2b30] text-[12px] px-3 py-[3px] rounded-full" style={{ fontFamily: "var(--font-hn-telus)" }}>
              Draft
            </span>
          </div>
        </div>
      </div>

      {/* Form content */}
      <div className="flex-1 max-w-[1440px] mx-auto w-full px-6 py-8 pb-32 flex flex-col gap-6">
        <div className="bg-white rounded-[8px] shadow-[0px_3px_7px_0px_rgba(0,0,0,0.05)] p-6 flex flex-col gap-6">
          {/* Section header */}
          <div className="flex flex-col gap-2">
            <h2 className="text-[20px] font-medium text-[#65299e]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
              Promotion Details
            </h2>
            <div className="h-px bg-[#bfc3c5] w-full" />
          </div>

          <div className="flex flex-col gap-10">
            {/* Basic Information */}
            <section className="flex flex-col gap-4">
              <h3 className="text-[17px] font-bold text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
                Basic Information
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <FormField label="Name">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Add Promotion Name"
                    className="w-full border border-[#9ea3a7] rounded-[4px] px-[10px] py-[10px] text-[17px] text-[#2a2b30] placeholder:text-[#9ea3a7] outline-none focus:border-[#65299e] transition-colors"
                    style={{ fontFamily: "var(--font-hn-telus)" }}
                  />
                </FormField>
                <FormField label="Mechanic">
                  <SelectField
                    value={mechanic}
                    onChange={setMechanic}
                    placeholder="Select Mechanics"
                    options={["Buy One Get One Free", "Price Reduction", "Co-op Advertising", "Display Allowance"]}
                  />
                </FormField>
              </div>
            </section>

            {/* Customer Information */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <h3 className="text-[17px] font-bold text-[#2a2b30] shrink-0" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
                  Customer Information
                </h3>
                <div className="flex items-center gap-2 bg-[rgba(248,240,255,0.5)] rounded-[20px] px-4 py-2">
                  <span className="text-[16px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>
                    Plan customer information at a hierarchy level
                  </span>
                  <InfoIcon />
                  <Toggle />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <FormField label="Customer Level">
                  <SelectField
                    value={customerLevel}
                    onChange={setCustomerLevel}
                    placeholder="Select Customer Level"
                    options={["Country - (UK) United Kingdom", "Region", "District"]}
                  />
                </FormField>
                <FormField label="Customer">
                  <SelectField
                    value={customer}
                    onChange={setCustomer}
                    placeholder="Select Customer"
                    options={["(20010) Asda", "(20011) Boots", "(20012) Sainsbury's"]}
                  />
                </FormField>
              </div>
            </section>

            {/* Product Information */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <h3 className="text-[17px] font-bold text-[#2a2b30] shrink-0" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
                  Product Information
                </h3>
                <div className="flex items-center gap-2 bg-[rgba(248,240,255,0.5)] rounded-[20px] px-4 py-2">
                  <span className="text-[16px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>
                    Plan product information at a hierarchy level
                  </span>
                  <InfoIcon />
                  <Toggle />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <FormField label="Product Level">
                  <SelectField
                    value={productLevel}
                    onChange={setProductLevel}
                    placeholder="Select Product Level"
                    options={["Attribute - Curly Hair Products", "Category", "Brand", "SKU"]}
                  />
                </FormField>
                <FormField label="Products">
                  <SelectField
                    value={products}
                    onChange={setProducts}
                    placeholder="Select Products"
                    options={[
                      "(10002) Pantene Shampoo, (10003) Pantene Conditioner, ... +3",
                      "(10001) Head & Shoulders",
                      "(10005) Herbal Essences",
                    ]}
                  />
                </FormField>
              </div>
            </section>

            {/* Buy-In and Sell-Out Dates */}
            <section className="flex flex-col gap-4">
              <h3 className="text-[17px] font-bold text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
                Buy-In and Sell-Out Dates
              </h3>
              <div className="grid grid-cols-3 gap-6 items-end">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1">
                    <label className="text-[17px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>
                      Customer Calendar
                    </label>
                    <InfoIcon />
                  </div>
                  <SelectField
                    value={calendar}
                    onChange={setCalendar}
                    placeholder="Select a Customer Calendar"
                    options={["Asda Quarter 3", "Asda Quarter 4", "Boots Q3"]}
                  />
                </div>
                <DateRangeField
                  label="Buy-In Date"
                  value={dates?.buyIn ?? ""}
                  disabled={!dates}
                />
                <DateRangeField
                  label="Sell-Out Date"
                  value={dates?.sellOut ?? ""}
                  disabled={!dates}
                />
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Sticky bottom action bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-tl-[16px] rounded-tr-[16px] shadow-[0px_-4px_4px_0px_rgba(0,0,0,0.1)] px-16 py-6 flex items-center justify-end gap-4 z-40">
        <button
          onClick={() => router.push("/promotions")}
          className="text-[16px] font-medium text-[#2a2b30] px-7 py-2 rounded-[100px] hover:bg-[#eef0f2] transition-colors"
          style={{ fontFamily: "var(--font-hn-telus)" }}
        >
          Cancel
        </button>
        <button
          disabled={!isComplete}
          onClick={() => {
            if (!isComplete) return;
            const p = new URLSearchParams({
              name,
              mechanic,
              customer,
              products,
              calendar,
              buyIn: dates?.buyIn ?? "",
              sellOut: dates?.sellOut ?? "",
            });
            router.push(`/promotions/new/detail?${p.toString()}`);
          }}
          className={`text-[16px] font-medium text-white px-7 py-2 rounded-[100px] transition-colors ${
            isComplete ? "bg-[#65299e] hover:bg-[#4f1f7e]" : "bg-[#bfc3c5] cursor-not-allowed"
          }`}
          style={{ fontFamily: "var(--font-hn-telus)" }}
        >
          Continue to Promotion Page
        </button>
        <button
          disabled={!isComplete}
          onClick={() => {
            if (!isComplete) return;
            addStoredPromotion(buildPromotion({ name, mechanic, customer, buyIn: dates?.buyIn ?? "" }));
            router.push("/promotions");
          }}
          className={`text-[16px] font-medium text-white px-7 py-2 rounded-[100px] transition-colors ${
            isComplete ? "bg-[#2b8000] hover:bg-[#216300]" : "bg-[#bfc3c5] cursor-not-allowed"
          }`}
          style={{ fontFamily: "var(--font-hn-telus)" }}
        >
          Save and Finish
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Reusable sub-components
// ---------------------------------------------------------------------------

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[17px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

function SelectField({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: string[];
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none border border-[#9ea3a7] rounded-[4px] px-[10px] py-[10px] text-[17px] bg-white outline-none focus:border-[#65299e] transition-colors cursor-pointer ${
          value ? "text-[#2a2b30]" : "text-[#9ea3a7]"
        }`}
        style={{ fontFamily: "var(--font-hn-telus)" }}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
        <ChevronDownIcon />
      </div>
    </div>
  );
}

function DateRangeField({ label, value, disabled }: { label: string; value: string; disabled: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <label
        className={`text-[17px] ${disabled ? "text-[#81878c]" : "text-[#2a2b30]"}`}
        style={{ fontFamily: "var(--font-hn-telus)" }}
      >
        {label}
      </label>
      <div
        className={`flex items-center justify-between border rounded-[4px] px-[10px] py-[10px] ${
          disabled
            ? "border-[#9ea3a7] bg-[#eef0f2] text-[#9ea3a7]"
            : "border-[#9ea3a7] bg-white text-[#2a2b30]"
        }`}
      >
        <span className="text-[17px]" style={{ fontFamily: "var(--font-hn-telus)" }}>
          {value || "MM/DD/YYYY - MM/DD/YYYY"}
        </span>
        <CalendarIcon />
      </div>
    </div>
  );
}

function Toggle() {
  return (
    <div className="relative w-[40px] h-[20px] shrink-0">
      <div className="absolute inset-0 rounded-full bg-[#bfc3c5]" />
      <div className="absolute left-[3px] top-[3px] w-[14px] h-[14px] rounded-full bg-white shadow-sm" />
    </div>
  );
}

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#65299e" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="8" strokeLinecap="round" />
      <line x1="12" y1="12" x2="12" y2="16" strokeLinecap="round" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2a2b30" strokeWidth="2">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#65299e" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
