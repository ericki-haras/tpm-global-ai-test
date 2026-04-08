"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import NewPromotionButton from "@/components/NewPromotionButton";
import StatusBadge, { StatusVariant } from "@/components/ui/StatusBadge";
import Pagination from "@/components/ui/Pagination";
import { getStoredPromotions } from "@/lib/promotionStore";

interface Promotion {
  code: string;
  name: string;
  customers: string[];
  extraCustomers: number;
  status: StatusVariant;
  daysUntilBuyIn: number;
  buyInStart: string;
}

const pendingPromotions: Promotion[] = [
  { code: "PRO-01", name: "Q1 Summer Display", customers: ["Walmart", "Target"], extraCustomers: 3, status: "pending-approval", daysUntilBuyIn: 3, buyInStart: "Mar 1, 2025" },
  { code: "PRO-02", name: "Holiday Bundle Deal", customers: ["Costco"], extraCustomers: 2, status: "approved", daysUntilBuyIn: 7, buyInStart: "Mar 5, 2025" },
  { code: "PRO-03", name: "Price Reduction Event", customers: ["Loblaw"], extraCustomers: 0, status: "proposed", daysUntilBuyIn: 14, buyInStart: "Mar 12, 2025" },
  { code: "PRO-04", name: "Co-op Advertising Support", customers: ["Shoppers"], extraCustomers: 0, status: "in-flight", daysUntilBuyIn: 0, buyInStart: "Feb 15, 2025" },
  { code: "PRO-05", name: "Spring Category Reset", customers: ["Canadian Tire"], extraCustomers: 1, status: "approved", daysUntilBuyIn: 21, buyInStart: "Mar 21, 2025" },
  { code: "PRO-06", name: "New Product Launch", customers: ["Walmart"], extraCustomers: 0, status: "pending-approval", daysUntilBuyIn: 5, buyInStart: "Mar 3, 2025" },
  { code: "PRO-07", name: "End of Season Sale", customers: ["Metro", "Sobeys"], extraCustomers: 0, status: "proposed", daysUntilBuyIn: 28, buyInStart: "Mar 28, 2025" },
  { code: "PRO-08", name: "Loyalty Reward Program", customers: ["Shoppers"], extraCustomers: 4, status: "approved", daysUntilBuyIn: 11, buyInStart: "Mar 11, 2025" },
  { code: "PRO-09", name: "Back-to-School Drive", customers: ["Staples", "Target"], extraCustomers: 2, status: "pending-approval", daysUntilBuyIn: 1, buyInStart: "Feb 22, 2025" },
];

const inFlightPromotions: Promotion[] = [
  { code: "PRO-10", name: "Winter Warm-Up Event", customers: ["Walmart", "Costco"], extraCustomers: 1, status: "in-flight", daysUntilBuyIn: 0, buyInStart: "Jan 15, 2025" },
  { code: "PRO-11", name: "Valentine's Day Special", customers: ["Shoppers"], extraCustomers: 0, status: "in-flight", daysUntilBuyIn: 0, buyInStart: "Feb 1, 2025" },
  { code: "PRO-12", name: "Customer Loyalty Boost", customers: ["Loblaw"], extraCustomers: 2, status: "in-flight", daysUntilBuyIn: 0, buyInStart: "Feb 10, 2025" },
];

export default function PromotionsSection() {
  const [activeTab, setActiveTab] = useState<"pending" | "in-flight">("pending");
  const [stored, setStored] = useState<Promotion[]>([]);

  useEffect(() => {
    setStored(getStoredPromotions() as Promotion[]);
  }, []);

  const allPending = [...stored, ...pendingPromotions];
  const promotions = activeTab === "pending" ? allPending : inFlightPromotions;
  const pendingCount = allPending.length;

  return (
    <div className="bg-white rounded-[4px] shadow-[0px_0.5px_2px_rgba(0,0,0,0.1),0px_3px_7px_rgba(0,0,0,0.13)] p-8 flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2
          className="text-[20px] font-medium text-[#65299e]"
          style={{ fontFamily: "var(--font-hn-telus-display)" }}
        >
          Promotions
        </h2>
        <NewPromotionButton variant="primary" />
      </div>

      {/* Tabs */}
      <div className="flex flex-col">
        <div className="flex gap-2">
          <TabButton
            label="Pending Approval"
            active={activeTab === "pending"}
            onClick={() => setActiveTab("pending")}
          />
          <TabButton
            label="In Flight Promotions"
            active={activeTab === "in-flight"}
            onClick={() => setActiveTab("in-flight")}
          />
        </div>
        <div className="h-px bg-[#bfc3c5] w-full" />
      </div>

      {/* Animated tab content */}
      <div key={activeTab} className="animate-tab-enter flex flex-col gap-6">

      {/* Summary */}
      <p className="text-[14px] text-[#2a2b30]">
        {activeTab === "pending" ? (
          <>You have <strong>{pendingCount} promotions</strong> pending approval.</>
        ) : (
          <>You have <strong>{inFlightPromotions.length} promotions</strong> currently in flight.</>
        )}
      </p>

      {/* Filter row */}
      <div className="flex items-center gap-3">
        <select className="text-[13px] border border-[#dadce0] rounded px-3 py-2 text-[#2a2b30] bg-white cursor-pointer min-w-[140px]">
          <option>All Statuses</option>
          <option>Pending Approval</option>
          <option>Approved</option>
          <option>In-Flight</option>
          <option>Proposed</option>
        </select>
        <div className="flex items-center gap-2 border border-[#dadce0] rounded px-3 py-2 text-[13px] text-[#2a2b30] bg-white min-w-[240px]">
          <CalendarIcon />
          <span>01/01/2025 – 01/09/2025</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <IconButton title="Settings"><SettingsIcon /></IconButton>
          <IconButton title="Download"><DownloadIcon /></IconButton>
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
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Name</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Customers</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Status</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Days Until Buy-In</th>
              <th className="px-3 py-3 text-left font-medium text-[#2a2b30]">Buy-In Start Date</th>
            </tr>
          </thead>
          <tbody>
            {promotions.map((promo) => (
              <tr key={promo.code} className="border-b border-[#eef0f2] hover:bg-[#fafafa] transition-colors">
                <td className="px-3 py-3">
                  <Checkbox />
                </td>
                <td className="px-3 py-3 text-[#9ea3a7] font-medium">{promo.code}</td>
                <td className="px-3 py-3 text-[#2a2b30]">{promo.name}</td>
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-1 items-center">
                    {promo.customers.map((c) => (
                      <span key={c} className="text-[12px] bg-[#eef0f2] text-[#565a5f] px-2 py-0.5 rounded-full">
                        {c}
                      </span>
                    ))}
                    {promo.extraCustomers > 0 && (
                      <span className="text-[12px] bg-[#f8f0ff] text-[#65299e] px-2 py-0.5 rounded-full font-medium">
                        +{promo.extraCustomers}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-3 py-3">
                  <StatusBadge status={promo.status} />
                </td>
                <td className="px-3 py-3">
                  <span className={promo.daysUntilBuyIn === 0 ? "text-[#9c230a] font-bold" : "text-[#2a2b30]"}>
                    {promo.daysUntilBuyIn === 0 ? "Today" : `${promo.daysUntilBuyIn}d`}
                  </span>
                </td>
                <td className="px-3 py-3 text-[#2a2b30]">{promo.buyInStart}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <Pagination currentPage={1} totalPages={10} />
      </div>

      {/* Footer CTA */}
      <div className="flex justify-center pt-2">
        <Link href="/promotions" className="text-[#65299e] text-[15px] font-medium px-7 py-2 rounded-[100px] border border-[#65299e] hover:bg-[#f8f0ff] transition-colors">
          View all promotions
        </Link>
      </div>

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

function CalendarIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#81878c" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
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
