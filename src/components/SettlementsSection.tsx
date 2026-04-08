"use client";

import { useState } from "react";
import StatusBadge, { StatusVariant } from "@/components/ui/StatusBadge";
import Pagination from "@/components/ui/Pagination";

interface Claim {
  code: string;
  hasAlert: boolean;
  name: string;
  customers: string[];
  erpReference: string;
  type: "Scan" | "Bill Back" | "Off-Invoice";
  status: StatusVariant;
  value: string;
  daysAged: number;
}

const unmatchedClaims: Claim[] = [
  { code: "CLM-001", hasAlert: true,  name: "Q3 Summer Display Claim",   customers: ["Walmart"],       erpReference: "ERP-44821", type: "Scan",       status: "in-flight", value: "$123,123.00", daysAged: 142 },
  { code: "CLM-002", hasAlert: true,  name: "Spring Promo Claim",         customers: ["Shoppers"],      erpReference: "ERP-44733", type: "Bill Back",  status: "confirmed", value: "$123,123.00", daysAged: 103 },
  { code: "CLM-003", hasAlert: true,  name: "Holiday Bundle Claim",       customers: ["Costco"],        erpReference: "ERP-44699", type: "Scan",       status: "approved",  value: "$123,123.00", daysAged: 75  },
  { code: "CLM-004", hasAlert: false, name: "New Product Launch Claim",   customers: ["Canadian Tire"], erpReference: "ERP-44601", type: "Bill Back",  status: "draft",     value: "$123,123.00", daysAged: 9   },
  { code: "CLM-005", hasAlert: false, name: "Summer Category Promo Claim",customers: ["Metro"],         erpReference: "ERP-44588", type: "Scan",       status: "proposed",  value: "$123,123.00", daysAged: 2   },
];

const eventAdjustments: Claim[] = [
  { code: "ADJ-001", hasAlert: false, name: "Spring Campaign Adjustment", customers: ["Walmart"],  erpReference: "ERP-43100", type: "Off-Invoice", status: "approved",  value: "$45,200.00",  daysAged: 30 },
  { code: "ADJ-002", hasAlert: false, name: "Q1 Display Adjustment",      customers: ["Loblaw"],   erpReference: "ERP-43088", type: "Scan",        status: "proposed",  value: "$12,750.00",  daysAged: 15 },
  { code: "ADJ-003", hasAlert: true,  name: "Holiday Season Adjustment",  customers: ["Costco"],   erpReference: "ERP-43042", type: "Bill Back",   status: "draft",     value: "$98,000.00",  daysAged: 60 },
];

export default function SettlementsSection() {
  const [activeTab, setActiveTab] = useState<"claims" | "adjustments">("claims");
  const rows = activeTab === "claims" ? unmatchedClaims : eventAdjustments;

  return (
    <div className="bg-white rounded-[4px] shadow-[0px_0.5px_2px_rgba(0,0,0,0.1),0px_3px_7px_rgba(0,0,0,0.13)] p-8 flex flex-col gap-6">
      {/* Header */}
      <h2
        className="text-[20px] font-medium text-[#65299e]"
        style={{ fontFamily: "var(--font-hn-telus-display)" }}
      >
        Settlements
      </h2>

      {/* Tabs */}
      <div className="flex flex-col">
        <div className="flex gap-2">
          <TabButton
            label="Unmatched Claims"
            active={activeTab === "claims"}
            onClick={() => setActiveTab("claims")}
          />
          <TabButton
            label="Event Adjustments"
            active={activeTab === "adjustments"}
            onClick={() => setActiveTab("adjustments")}
          />
        </div>
        <div className="h-px bg-[#bfc3c5] w-full" />
      </div>

      {/* Animated tab content */}
      <div key={activeTab} className="animate-tab-enter flex flex-col gap-6">

      {/* Summary */}
      <p className="text-[14px] text-[#2a2b30]">
        {activeTab === "claims" ? (
          <>You have <strong>{unmatchedClaims.length} Unmatched Claims.</strong></>
        ) : (
          <>You have <strong>{eventAdjustments.length} Event Adjustments.</strong></>
        )}
      </p>

      {/* Filter row */}
      <div className="flex items-center gap-3">
        <select className="text-[13px] border border-[#dadce0] rounded px-3 py-2 text-[#2a2b30] bg-white cursor-pointer min-w-[140px]">
          <option>Any Age</option>
          <option>0–30 days</option>
          <option>31–60 days</option>
          <option>60+ days</option>
        </select>
        <div className="ml-auto flex items-center gap-2">
          <IconButton title="Settings"><SettingsIcon /></IconButton>
          <IconButton title="Download"><DownloadIcon /></IconButton>
          <IconButton title="Invoice"><InvoiceIcon /></IconButton>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="bg-[#fafafa] border-b border-[#eef0f2]">
              <th className="w-10 px-3 py-3 text-left">
                <Checkbox />
              </th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Code</th>
              <th className="w-8 px-2 py-3" />
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Name</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Customers</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">ERP Reference</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Type</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Status</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Value</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Days Aged</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.code} className="border-b border-[#eef0f2] hover:bg-[#fafafa] transition-colors">
                <td className="px-3 py-3"><Checkbox /></td>
                <td className="px-3 py-3 text-[#9ea3a7] font-medium">{row.code}</td>
                <td className="px-2 py-3 text-center">
                  {row.hasAlert && (
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#dc3b3b] text-white text-[10px] font-bold">!</span>
                  )}
                </td>
                <td className="px-3 py-3 text-[#2a2b30]">{row.name}</td>
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-1">
                    {row.customers.map((c) => (
                      <span key={c} className="text-[12px] bg-[#eef0f2] text-[#565a5f] px-2 py-0.5 rounded-full">
                        {c}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-3 py-3 text-[#2a2b30]">{row.erpReference}</td>
                <td className="px-3 py-3 text-[#2a2b30]">{row.type}</td>
                <td className="px-3 py-3"><StatusBadge status={row.status} /></td>
                <td className="px-3 py-3 text-[#2a2b30] font-medium">{row.value}</td>
                <td className="px-3 py-3">
                  <span className={row.daysAged > 60 ? "text-[#9c230a] font-bold" : "text-[#2a2b30]"}>
                    {row.daysAged}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination currentPage={1} totalPages={10} />

      </div>{/* end animate-tab-enter */}
    </div>
  );
}

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-3 text-[14px] font-medium transition-colors ${
        active
          ? "text-[#65299e] border-b-[3px] border-[#65299e] -mb-px"
          : "text-[#81878c] hover:text-[#2a2b30]"
      }`}
      style={{ fontFamily: "var(--font-hn-telus-display)" }}
    >
      {label}
    </button>
  );
}

function Checkbox() {
  return (
    <div className="w-4 h-4 rounded border border-[#bfc3c5] bg-white cursor-pointer hover:border-[#65299e] transition-colors" />
  );
}

function IconButton({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <button
      title={title}
      className="w-8 h-8 flex items-center justify-center rounded-full text-[#65299e] hover:bg-[#f8f0ff] transition-colors"
    >
      {children}
    </button>
  );
}

function SettingsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function InvoiceIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}
