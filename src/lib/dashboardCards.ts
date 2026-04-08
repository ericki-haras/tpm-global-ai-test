export type StatusVariant =
  | "pending-approval" | "approved" | "in-flight" | "proposed"
  | "completed" | "end-early" | "draft" | "confirmed" | "unmatched";

export interface DashboardCardData {
  id: string;
  category: string;       // grouping in modal library
  label: string;          // status label shown in modal chip
  // Overview card display
  title: string;
  count: number;
  countColor: string;
  statusVariant: StatusVariant;
  trendPercent: string;
  trendUp: boolean;
  rows: { name: string; days: number }[];
}

export const CARD_REGISTRY: Record<string, DashboardCardData> = {
  // ── Promotions ──────────────────────────────────────────────────────────────
  "promo-pending": {
    id: "promo-pending", category: "Promotions", label: "Pending Approval",
    title: "Promotions", count: 9, countColor: "#9c230a",
    statusVariant: "pending-approval", trendPercent: "+1.9%", trendUp: true,
    rows: [
      { name: "Q1 Summer Display",   days: 0 },
      { name: "Holiday Bundle Deal", days: 0 },
      { name: "Spring Category Reset", days: 2 },
    ],
  },
  "promo-inflight": {
    id: "promo-inflight", category: "Promotions", label: "In-Flight",
    title: "Promotions", count: 12, countColor: "#2a2b30",
    statusVariant: "in-flight", trendPercent: "+1.5%", trendUp: true,
    rows: [
      { name: "Co-op Spring Campaign",  days: 0 },
      { name: "Loyalty Reward Drive",   days: 0 },
      { name: "Winter Warm-Up Event",   days: 0 },
    ],
  },
  "promo-approved": {
    id: "promo-approved", category: "Promotions", label: "Approved",
    title: "Promotions", count: 24, countColor: "#2a2b30",
    statusVariant: "approved", trendPercent: "+3.1%", trendUp: true,
    rows: [
      { name: "Back-to-School Drive",   days: 5 },
      { name: "End of Season Sale",     days: 12 },
      { name: "New Product Launch",     days: 18 },
    ],
  },
  "promo-cancelled": {
    id: "promo-cancelled", category: "Promotions", label: "Cancelled",
    title: "Promotions", count: 3, countColor: "#565a5f",
    statusVariant: "draft", trendPercent: "-0.5%", trendUp: false,
    rows: [
      { name: "Summer Flash Sale",      days: 0 },
      { name: "Q4 Clearance Event",     days: 0 },
      { name: "Cross-Sell Bundle",      days: 0 },
    ],
  },
  "promo-completed": {
    id: "promo-completed", category: "Promotions", label: "Completed",
    title: "Promotions", count: 18, countColor: "#2a2b30",
    statusVariant: "completed", trendPercent: "+2.3%", trendUp: true,
    rows: [
      { name: "Holiday Season Display", days: 0 },
      { name: "Q3 Price Reduction",     days: 0 },
      { name: "Customer Loyalty Boost", days: 0 },
    ],
  },
  "promo-confirmed": {
    id: "promo-confirmed", category: "Promotions", label: "Confirmed",
    title: "Promotions", count: 7, countColor: "#174300",
    statusVariant: "confirmed", trendPercent: "+0.8%", trendUp: true,
    rows: [
      { name: "Spring Category Reset",  days: 3 },
      { name: "Bundle Deal Campaign",   days: 7 },
      { name: "Co-op Advertising",      days: 11 },
    ],
  },
  "promo-draft": {
    id: "promo-draft", category: "Promotions", label: "Draft",
    title: "Promotions", count: 5, countColor: "#565a5f",
    statusVariant: "draft", trendPercent: "+0.2%", trendUp: true,
    rows: [
      { name: "Summer Campaign Draft",  days: 30 },
      { name: "Q2 Promo Concept",       days: 45 },
      { name: "Volume Incentive Plan",  days: 60 },
    ],
  },
  "promo-end-early": {
    id: "promo-end-early", category: "Promotions", label: "End Early",
    title: "Promotions", count: 2, countColor: "#002ac4",
    statusVariant: "end-early", trendPercent: "-1.0%", trendUp: false,
    rows: [
      { name: "Holiday Flash Sale",     days: 0 },
      { name: "Category Blitz Event",   days: 0 },
      { name: "Q1 Clearance",           days: 0 },
    ],
  },
  "promo-proposed": {
    id: "promo-proposed", category: "Promotions", label: "Proposed",
    title: "Promotions", count: 6, countColor: "#210542",
    statusVariant: "proposed", trendPercent: "+0.6%", trendUp: true,
    rows: [
      { name: "Loyalty Tier Promo",     days: 20 },
      { name: "Category Captain",       days: 25 },
      { name: "Endcap Display",         days: 30 },
    ],
  },
  "promo-rejected": {
    id: "promo-rejected", category: "Promotions", label: "Rejected",
    title: "Promotions", count: 1, countColor: "#9c230a",
    statusVariant: "pending-approval", trendPercent: "-0.1%", trendUp: false,
    rows: [
      { name: "Unapproved Discount",    days: 0 },
      { name: "Out-of-Policy Promo",    days: 0 },
      { name: "Budget Exceeded",        days: 0 },
    ],
  },
  // ── Settlements ─────────────────────────────────────────────────────────────
  "settle-unmatched": {
    id: "settle-unmatched", category: "Settlements", label: "Unmatched Claims",
    title: "Claims", count: 7, countColor: "#9c230a",
    statusVariant: "unmatched", trendPercent: "+0.2%", trendUp: true,
    rows: [
      { name: "Q3 Display Claim",       days: 2 },
      { name: "Spring Promo Claim",     days: 3 },
      { name: "Holiday Bundle Claim",   days: 3 },
    ],
  },
  "settle-approved": {
    id: "settle-approved", category: "Settlements", label: "Approved",
    title: "Settlements", count: 15, countColor: "#174300",
    statusVariant: "approved", trendPercent: "+2.1%", trendUp: true,
    rows: [
      { name: "Q2 Scan Allowance",      days: 0 },
      { name: "Co-op Bill Back",        days: 0 },
      { name: "Off-Invoice Deal",       days: 0 },
    ],
  },
  "settle-confirmed": {
    id: "settle-confirmed", category: "Settlements", label: "Confirmed",
    title: "Settlements", count: 9, countColor: "#174300",
    statusVariant: "confirmed", trendPercent: "+1.1%", trendUp: true,
    rows: [
      { name: "Spring Scan Claim",      days: 1 },
      { name: "Holiday Bill Back",      days: 4 },
      { name: "New Product Allowance",  days: 6 },
    ],
  },
  "settle-draft": {
    id: "settle-draft", category: "Settlements", label: "Draft",
    title: "Settlements", count: 4, countColor: "#565a5f",
    statusVariant: "draft", trendPercent: "-0.3%", trendUp: false,
    rows: [
      { name: "Q4 Promo Allowance",     days: 14 },
      { name: "Category Scan Draft",    days: 21 },
      { name: "Summer Bill Back",       days: 28 },
    ],
  },
  "settle-inflight": {
    id: "settle-inflight", category: "Settlements", label: "In-Flight",
    title: "Settlements", count: 11, countColor: "#2a2b30",
    statusVariant: "in-flight", trendPercent: "-1.9%", trendUp: false,
    rows: [
      { name: "Curly Hair Promo Adj.",  days: 0 },
      { name: "Straight Hair Adj.",     days: 0 },
      { name: "Long Hair Promo Adj.",   days: 0 },
    ],
  },
  "settle-proposed": {
    id: "settle-proposed", category: "Settlements", label: "Proposed",
    title: "Settlements", count: 3, countColor: "#210542",
    statusVariant: "proposed", trendPercent: "+0.4%", trendUp: true,
    rows: [
      { name: "Volume Incentive Claim", days: 10 },
      { name: "Endcap Scan Allowance",  days: 15 },
      { name: "Co-op Advertising Claim",days: 20 },
    ],
  },
};

// Groups as displayed in the modal library
export const CARD_LIBRARY_GROUPS: { group: string; ids: string[] }[] = [
  {
    group: "Promotions",
    ids: ["promo-approved","promo-cancelled","promo-completed","promo-confirmed","promo-draft","promo-end-early","promo-proposed","promo-rejected"],
  },
  {
    group: "Settlements",
    ids: ["settle-approved","settle-confirmed","settle-draft","settle-inflight","settle-proposed"],
  },
];

export const DEFAULT_SELECTED_IDS = [
  "promo-pending",
  "promo-inflight",
  "settle-unmatched",
  "settle-inflight",
];
