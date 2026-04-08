"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import NewPromotionButton from "@/components/NewPromotionButton";
import StatusBadge, { StatusVariant } from "@/components/ui/StatusBadge";
import Pagination from "@/components/ui/Pagination";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface Promotion {
  code: string;
  name: string;
  customers: string[];
  status: StatusVariant;
  daysUntilBuyIn: string;
  buyInStartDate: string;
  buyInEndDate: string;
  daysUntilSellOut: string;
  sellOutStartDate: string;
  sellOutEndDate: string;
}

type QuickFilter = "next30" | "pending-approval" | "pending-claim" | "in-flight" | "draft";

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------
const promotions: Promotion[] = [
  {
    code: "CHP-2", name: "Curly Hair Promotion",
    customers: ["Asda", "Boots", "Sainsburys"], status: "in-flight",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "STP-4", name: "Straight Hair Promotion",
    customers: ["Asda", "Boots", "Sainsburys"], status: "confirmed",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "LHP-8", name: "Long Hair Promotion",
    customers: ["Asda", "Boots", "Sainsburys"], status: "approved",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "SHP-1", name: "Smooth Hair Promotion",
    customers: ["Asda", "Boots", "Sainsburys"], status: "draft",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "SRP-3", name: "Short Hair Promotion",
    customers: ["Asda", "Boots", "Sainsburys"], status: "proposed",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "CHP-0", name: "Coloured Hair Promotion",
    customers: ["Ocado", "Waitrose"], status: "end-early",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "WHP-5", name: "White Hair Promotion",
    customers: ["Ocado", "Waitrose"], status: "pending-approval",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "BHP-6", name: "Black Hair Promotion",
    customers: ["Boots"], status: "completed",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "BLP-7", name: "Blond Hair Promotion",
    customers: ["Sainsburys"], status: "end-early",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "BCP-9", name: "Beach Hair Promotion",
    customers: ["Asda"], status: "end-early",
    daysUntilBuyIn: "0 days", buyInStartDate: "May 01, 2024", buyInEndDate: "May 10, 2024",
    daysUntilSellOut: "15 days", sellOutStartDate: "May 15, 2024", sellOutEndDate: "May 31, 2024",
  },
  {
    code: "PCH-3", name: "Pantene Claim Q2",
    customers: ["Asda", "Boots"], status: "pending-claim",
    daysUntilBuyIn: "0 days", buyInStartDate: "Apr 01, 2024", buyInEndDate: "Apr 15, 2024",
    daysUntilSellOut: "0 days", sellOutStartDate: "Apr 15, 2024", sellOutEndDate: "Apr 30, 2024",
  },
  {
    code: "PCH-7", name: "Herbal Essences Claim",
    customers: ["Sainsburys", "Ocado"], status: "pending-claim",
    daysUntilBuyIn: "0 days", buyInStartDate: "Mar 15, 2024", buyInEndDate: "Mar 25, 2024",
    daysUntilSellOut: "0 days", sellOutStartDate: "Mar 25, 2024", sellOutEndDate: "Apr 10, 2024",
  },
  {
    code: "DRF-4", name: "Summer Wave Campaign",
    customers: ["Waitrose"], status: "draft",
    daysUntilBuyIn: "12 days", buyInStartDate: "Jun 01, 2024", buyInEndDate: "Jun 10, 2024",
    daysUntilSellOut: "30 days", sellOutStartDate: "Jun 10, 2024", sellOutEndDate: "Jun 30, 2024",
  },
  {
    code: "PAP-2", name: "Redken Spring Push",
    customers: ["Boots", "Waitrose"], status: "pending-approval",
    daysUntilBuyIn: "5 days", buyInStartDate: "May 20, 2024", buyInEndDate: "May 28, 2024",
    daysUntilSellOut: "20 days", sellOutStartDate: "May 28, 2024", sellOutEndDate: "Jun 15, 2024",
  },
];

const statusLabelOverride: Partial<Record<string, string>> = {
  "BLP-7": "Cancelled",
  "BCP-9": "Rejected",
  "CHP-0": "Ended Early",
};

// Quick filter realistic counts
const QUICK_FILTER_COUNTS: Record<QuickFilter, number> = {
  "next30": 47,
  "pending-approval": 23,
  "pending-claim": 12,
  "in-flight": 8,
  "draft": 31,
};

// ---------------------------------------------------------------------------
// Filter sidebar
// ---------------------------------------------------------------------------
interface SidebarFilters {
  customerLevel: string;
  customers: string;
  productLevel: string;
  products: string;
  statuses: string;
  dateRange: string;
}

const EMPTY_FILTERS: SidebarFilters = {
  customerLevel: "", customers: "", productLevel: "",
  products: "", statuses: "", dateRange: "",
};

function FilterSidebar({
  open, onClose, onApply,
}: {
  open: boolean;
  onClose: () => void;
  onApply: (f: SidebarFilters) => void;
}) {
  const [form, setForm] = useState<SidebarFilters>(EMPTY_FILTERS);
  const [saveFilter, setSaveFilter] = useState(false);

  function set(key: keyof SidebarFilters, val: string) {
    setForm(prev => ({ ...prev, [key]: val }));
  }

  function handleClear() {
    setForm(EMPTY_FILTERS);
    setSaveFilter(false);
    onApply(EMPTY_FILTERS);
  }

  function handleApply() {
    onApply(form);
    onClose();
  }

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 transition-opacity"
          onClick={onClose}
          aria-hidden
        />
      )}

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-[632px] bg-white z-50 flex flex-col shadow-[-4px_0_24px_rgba(0,0,0,0.12)] rounded-tl-[8px] rounded-bl-[8px] transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex flex-col gap-2 px-[22px] pt-6 pb-0">
          <div className="flex items-center justify-between px-[10px]">
            <h2
              className="text-[24px] font-bold text-[#2a2b30]"
              style={{ fontFamily: "var(--font-hn-telus-display)" }}
            >
              Filters
            </h2>
            <button onClick={onClose} className="text-[#565a5f] hover:text-[#2a2b30] transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className="h-px bg-[#bfc3c5] w-full" />
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-[22px] py-6">
          <div className="flex flex-col gap-6 px-[10px]">
            {/* Row 1 */}
            <div className="grid grid-cols-2 gap-6">
              <SidebarField label="Customer Level">
                <SidebarSelect
                  value={form.customerLevel}
                  onChange={v => set("customerLevel", v)}
                  placeholder="Select Customer Level"
                  options={["Country - (UK) United Kingdom", "Region", "District"]}
                />
              </SidebarField>
              <SidebarField label="Customers">
                <SidebarSelect
                  value={form.customers}
                  onChange={v => set("customers", v)}
                  placeholder="Select Customers"
                  options={["Asda", "Boots", "Sainsburys", "Ocado", "Waitrose"]}
                />
              </SidebarField>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-2 gap-6">
              <SidebarField label="Product Level">
                <SidebarSelect
                  value={form.productLevel}
                  onChange={v => set("productLevel", v)}
                  placeholder="Select Products Level"
                  options={["Attribute", "Category", "Brand", "SKU"]}
                />
              </SidebarField>
              <SidebarField label="Products">
                <SidebarSelect
                  value={form.products}
                  onChange={v => set("products", v)}
                  placeholder="Select Products"
                  options={["Pantene", "Head & Shoulders", "Herbal Essences", "Redken", "Kerastase"]}
                />
              </SidebarField>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-2 gap-6">
              <SidebarField label="Statuses">
                <SidebarSelect
                  value={form.statuses}
                  onChange={v => set("statuses", v)}
                  placeholder="Select Statuses"
                  options={["pending-approval", "pending-claim", "approved", "in-flight", "draft", "proposed", "completed", "confirmed"]}
                  labelMap={{
                    "pending-approval": "Pending Approval",
                    "pending-claim": "Pending Claim",
                    approved: "Approved",
                    "in-flight": "In-Flight",
                    draft: "Draft",
                    proposed: "Proposed",
                    completed: "Completed",
                    confirmed: "Confirmed",
                  }}
                />
              </SidebarField>
              <SidebarField label="Date Range">
                <div className="relative">
                  <input
                    type="text"
                    value={form.dateRange}
                    onChange={e => set("dateRange", e.target.value)}
                    placeholder="MM/DD/YYYY - MM/DD/..."
                    className="w-full border border-[#9ea3a7] rounded-[4px] px-[10px] pt-[11px] pb-[10px] text-[17px] text-[#2a2b30] placeholder:text-[#9ea3a7] outline-none focus:border-[#65299e] pr-10 transition-colors"
                    style={{ fontFamily: "var(--font-hn-telus)" }}
                  />
                  <div className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2 text-[#65299e]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                </div>
              </SidebarField>
            </div>

            {/* Save filter checkbox */}
            <label className="flex items-center gap-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={saveFilter}
                onChange={e => setSaveFilter(e.target.checked)}
                className="w-[18px] h-[18px] accent-[#65299e]"
              />
              <span className="text-[14px] text-[#2a2b30] leading-[20px]" style={{ fontFamily: "var(--font-hn-telus)" }}>
                Save Filter Selection
              </span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="px-[22px] py-5 flex items-center justify-end gap-4">
          <button
            onClick={handleClear}
            className="text-[16px] font-medium text-[#2a2b30] px-7 py-2 rounded-[100px] hover:bg-[#eef0f2] transition-colors"
            style={{ fontFamily: "var(--font-hn-telus)" }}
          >
            Clear Filters
          </button>
          <button
            onClick={handleApply}
            className="text-[16px] font-medium text-white bg-[#65299e] px-7 py-2 rounded-[100px] hover:bg-[#4f1f7e] transition-colors"
            style={{ fontFamily: "var(--font-hn-telus-display)" }}
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
}

function SidebarField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[16px] font-medium text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

function SidebarSelect({
  value, onChange, placeholder, options, labelMap,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: string[];
  labelMap?: Record<string, string>;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full appearance-none border border-[#9ea3a7] rounded-[4px] px-[10px] pt-[11px] pb-[10px] text-[17px] bg-white outline-none focus:border-[#65299e] cursor-pointer pr-9 transition-colors ${
          value ? "text-[#2a2b30]" : "text-[#9ea3a7]"
        }`}
        style={{ fontFamily: "var(--font-hn-telus)" }}
      >
        <option value="">{placeholder}</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{labelMap?.[opt] ?? opt}</option>
        ))}
      </select>
      <div className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2 text-[#2a2b30]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z" /></svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Content switcher
// ---------------------------------------------------------------------------
function ContentSwitcher({
  active, onChange,
}: {
  active: QuickFilter;
  onChange: (f: QuickFilter) => void;
}) {
  const tabs: { id: QuickFilter; label: string }[] = [
    { id: "next30",           label: `Next 30 Days (${QUICK_FILTER_COUNTS["next30"]})` },
    { id: "pending-approval", label: `Pending Approval (${QUICK_FILTER_COUNTS["pending-approval"]})` },
    { id: "pending-claim",    label: `Pending Claim (${QUICK_FILTER_COUNTS["pending-claim"]})` },
    { id: "in-flight",        label: `In-Flight (${QUICK_FILTER_COUNTS["in-flight"]})` },
    { id: "draft",            label: `Draft (${QUICK_FILTER_COUNTS["draft"]})` },
  ];

  return (
    <div className="flex items-center">
      {tabs.map((tab, i) => {
        const isFirst = i === 0;
        const isLast = i === tabs.length - 1;
        const isActive = tab.id === active;
        const rounded = isFirst ? "rounded-l-[24px]" : isLast ? "rounded-r-[24px]" : "";
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`h-8 px-[22px] py-[6px] text-[14px] leading-[20px] border border-[#dadce0] -ml-px whitespace-nowrap transition-colors ${rounded} ${
              isActive
                ? "bg-[#65299e] text-white border-[#65299e] z-10 relative"
                : "bg-white text-[#565a5f] hover:bg-[#fafafa]"
            }`}
            style={{ fontFamily: "var(--font-hn-telus)" }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Table sub-components
// ---------------------------------------------------------------------------
function TH({ children }: { children: React.ReactNode }) {
  return (
    <th className="bg-[#fafafa] border-b border-[#bfc3c5] px-4 py-[10px] text-left whitespace-nowrap">
      <div className="flex items-center gap-1">
        <span className="text-[14px] font-medium text-[#2a2b30] leading-[20px]" style={{ fontFamily: "var(--font-hn-telus)" }}>
          {children}
        </span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2a2b30" strokeWidth="2" className="shrink-0">
          <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
        </svg>
      </div>
    </th>
  );
}

function TD({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`border-b border-[#bfc3c5] px-4 py-[12px] ${className}`}>{children}</td>;
}

function CustomersCell({ customers }: { customers: string[] }) {
  const shown = customers.slice(0, 2);
  const extra = customers.length - 2;
  return (
    <span className="text-[14px] text-[#2a2b30] leading-[20px]">
      {shown.join(", ")}
      {extra > 0 && <span className="ml-1 text-[12px] text-[#65299e] font-medium">+{extra}</span>}
    </span>
  );
}

const OVERRIDE_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  "BLP-7": { bg: "#fff0ec", text: "#601410", border: "#ffd9cc" },
  "BCP-9": { bg: "#f9dedc", text: "#601410", border: "#f5c0bc" },
  "CHP-0": { bg: "#dff3ff", text: "#062e6f", border: "#b3e5fc" },
};

function StatusBadgeOverride({ code, status }: { code: string; status: StatusVariant }) {
  const override = OVERRIDE_STYLES[code];
  if (!override) return <StatusBadge status={status} />;
  return (
    <span
      className="inline-flex items-center justify-center px-2 py-[3px] rounded-[50px] border text-[12px] leading-[16px] whitespace-nowrap"
      style={{ backgroundColor: override.bg, color: override.text, borderColor: override.border }}
    >
      {statusLabelOverride[code]}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Toolbar
// ---------------------------------------------------------------------------
function Toolbar({ count, onFilterClick }: { count: number; onFilterClick: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 w-[458px] h-[50px] border border-[#bfc3c5] rounded-[90px] bg-white px-4 py-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#565a5f" strokeWidth="2" className="shrink-0">
            <circle cx="11" cy="11" r="7" /><line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <input
            type="text"
            placeholder="Filter results"
            className="flex-1 text-[17px] text-[#565a5f] bg-transparent outline-none placeholder:text-[#565a5f]"
          />
          <button className="w-[34px] h-[34px] rounded-[40px] bg-[#65299e] flex items-center justify-center shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
        <span className="text-[14px] text-black whitespace-nowrap" style={{ fontFamily: "var(--font-hn-telus-display)", fontWeight: 500 }}>
          1-{count} of {count} results
        </span>
      </div>
      <div className="flex items-center gap-2 h-12">
        <button onClick={onFilterClick} className="p-1 rounded hover:bg-[#eef0f2] transition-colors text-[#565a5f]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
        <button className="p-1 rounded hover:bg-[#eef0f2] transition-colors text-[#565a5f]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page tabs
// ---------------------------------------------------------------------------
const PAGE_TABS = ["Promotions", "Phasing Profiles", "Charts"];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function PromotionsPage() {
  const [activeQuickFilter, setActiveQuickFilter] = useState<QuickFilter>("next30");
  const [filterOpen, setFilterOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<SidebarFilters>(EMPTY_FILTERS);

  const filteredPromotions = useMemo(() => {
    let result = [...promotions];

    // Quick filter
    if (activeQuickFilter === "pending-approval") {
      result = result.filter(p => p.status === "pending-approval");
    } else if (activeQuickFilter === "pending-claim") {
      result = result.filter(p => p.status === "pending-claim");
    } else if (activeQuickFilter === "in-flight") {
      result = result.filter(p => p.status === "in-flight");
    } else if (activeQuickFilter === "draft") {
      result = result.filter(p => p.status === "draft");
    }
    // "next30" — show all

    // Sidebar filters (stack on top)
    if (appliedFilters.statuses) {
      result = result.filter(p => p.status === appliedFilters.statuses);
    }
    if (appliedFilters.customers) {
      result = result.filter(p =>
        p.customers.some(c => c.toLowerCase() === appliedFilters.customers.toLowerCase())
      );
    }

    return result;
  }, [activeQuickFilter, appliedFilters]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f2f5]">

      {/* ── Top nav bar ── */}
      <div
        className="relative shrink-0"
        style={{ background: "linear-gradient(94.12deg, #4b286d 35%, #634086 96%)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "url('/hero-pattern.png')", backgroundSize: "cover", backgroundPosition: "center", mixBlendMode: "screen", opacity: 0.10 }}
          aria-hidden
        />
        <div className="relative max-w-[1440px] mx-auto">
          <NavBar />
          <div className="px-6 pt-10 pb-0">
            <nav className="flex items-center gap-1 text-[17px] text-white mb-2">
              <Link href="/" className="font-bold hover:underline" style={{ fontFamily: "var(--font-hn-telus)" }}>Home</Link>
              <span className="font-medium opacity-80">/</span>
              <span style={{ fontFamily: "var(--font-hn-telus)" }}>Promotions</span>
            </nav>
            <div className="flex items-center justify-between">
              <h1 className="text-white text-[40px] font-bold leading-tight" style={{ fontFamily: "var(--font-hn-telus)" }}>
                Promotions
              </h1>
              <NewPromotionButton variant="ghost" />
            </div>
            <div className="flex items-center gap-1 mt-4">
              {PAGE_TABS.map((tab, i) => (
                <button
                  key={tab}
                  className={`px-5 py-3 text-[14px] transition-colors ${
                    i === 0
                      ? "text-white font-bold border-b-[5px] border-white pb-[7px]"
                      : "text-white/80 font-medium hover:text-white"
                  }`}
                  style={{ fontFamily: "var(--font-hn-telus-display)" }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-6 py-8">
        {/* Quick-filter + Saved Filters / Filters buttons */}
        <div className="flex items-center justify-between mb-6">
          <ContentSwitcher active={activeQuickFilter} onChange={f => { setActiveQuickFilter(f); setAppliedFilters(EMPTY_FILTERS); }} />
          <div className="flex items-center gap-2">
            <button
              className="flex items-center gap-2 bg-white border border-[#65299e] rounded-[100px] px-4 py-1 text-[16px] font-medium text-[#65299e] hover:bg-[#f8f0ff] transition-colors"
              style={{ fontFamily: "var(--font-hn-telus)" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              Saved Filters
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <button
              onClick={() => setFilterOpen(true)}
              className="flex items-center gap-1 bg-white border border-[#65299e] rounded-[100px] pl-5 pr-7 py-1 text-[16px] font-medium text-[#65299e] hover:bg-[#f8f0ff] transition-colors"
              style={{ fontFamily: "var(--font-hn-telus)" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
              </svg>
              Filters
            </button>
          </div>
        </div>

        {/* Results card */}
        <div className="bg-white rounded border border-[#dadce0] shadow-sm">
          <div className="px-4 pt-5 pb-0">
            <Toolbar count={filteredPromotions.length} onFilterClick={() => setFilterOpen(true)} />
          </div>
          <div className="mt-5 px-4 overflow-x-auto">
            <table className="w-full border-separate border-spacing-0 border border-[#bfc3c5] rounded-[4px]">
              <thead>
                <tr>
                  <th className="bg-[#fafafa] border-b border-[#bfc3c5] px-4 py-[10px] w-[56px] rounded-tl-[4px]">
                    <input type="checkbox" className="w-4 h-4 accent-[#65299e]" />
                  </th>
                  <TH>Code</TH>
                  <TH>Name</TH>
                  <TH>Customers</TH>
                  <TH>Status</TH>
                  <TH>Days Until Buy-In</TH>
                  <TH>Buy-In Start Date</TH>
                  <TH>Buy-In End Date</TH>
                  <TH>Days Until Sell-Out</TH>
                  <TH>Sell-Out Start Date</TH>
                  <TH>Sell-Out End Date</TH>
                </tr>
              </thead>
              <tbody>
                {filteredPromotions.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="text-center py-10 text-[14px] text-[#81878c]" style={{ fontFamily: "var(--font-hn-telus)" }}>
                      No promotions match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredPromotions.map(p => (
                    <tr key={p.code} className="hover:bg-[#fafafa] transition-colors">
                      <TD><input type="checkbox" className="w-4 h-4 accent-[#65299e]" /></TD>
                      <TD><span className="text-[14px] text-[#2a2b30] leading-[20px]">{p.code}</span></TD>
                      <TD><span className="text-[14px] text-[#2a2b30] leading-[20px]">{p.name}</span></TD>
                      <TD><CustomersCell customers={p.customers} /></TD>
                      <TD>
                        {statusLabelOverride[p.code]
                          ? <StatusBadgeOverride code={p.code} status={p.status} />
                          : <StatusBadge status={p.status} />}
                      </TD>
                      <TD><span className="text-[14px] text-[#2a2b30] leading-[20px]">{p.daysUntilBuyIn}</span></TD>
                      <TD><span className="text-[14px] text-[#2a2b30] leading-[20px]">{p.buyInStartDate}</span></TD>
                      <TD><span className="text-[14px] text-[#2a2b30] leading-[20px]">{p.buyInEndDate}</span></TD>
                      <TD><span className="text-[14px] text-[#2a2b30] leading-[20px]">{p.daysUntilSellOut}</span></TD>
                      <TD><span className="text-[14px] text-[#2a2b30] leading-[20px]">{p.sellOutStartDate}</span></TD>
                      <TD><span className="text-[14px] text-[#2a2b30] leading-[20px]">{p.sellOutEndDate}</span></TD>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-end px-4 py-4 border-t border-[#eef0f2]">
            <Pagination currentPage={1} totalPages={10} />
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="bg-white border-t-2 border-[#64289b] mt-auto">
        <div className="max-w-[1440px] mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/telus-logo.svg" alt="TELUS" className="h-8" />
            <span className="text-[#6c36a9] text-[22px] tracking-[-0.24px]" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
              Consumer Goods
            </span>
          </div>
          <p className="text-[#6c36a9] text-[22px] tracking-[-0.24px]" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
            Copyright © 2024 - Trade Promotion Management
          </p>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full border-2 border-[#6c36a9] flex items-center justify-center text-[#6c36a9] font-bold text-[14px]">?</span>
            <span className="text-[#6c36a9] text-[22px] tracking-[-0.24px]" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>Help Guides</span>
          </div>
        </div>
      </footer>

      {/* ── Filter sidebar ── */}
      <FilterSidebar
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        onApply={f => setAppliedFilters(f)}
      />
    </div>
  );
}
