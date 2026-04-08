import type { StatusVariant } from "@/components/ui/StatusBadge";

export interface StoredPromotion {
  code: string;
  name: string;
  customers: string[];
  extraCustomers: number;
  status: StatusVariant;
  daysUntilBuyIn: number;
  buyInStart: string;
}

const KEY = "tpm_promotions";

export function getStoredPromotions(): StoredPromotion[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function addStoredPromotion(p: StoredPromotion): void {
  const existing = getStoredPromotions();
  const filtered = existing.filter((e) => e.code !== p.code);
  localStorage.setItem(KEY, JSON.stringify([p, ...filtered]));
}

export function generatePromoCode(): string {
  const n = getStoredPromotions().length + 13; // avoid collisions with static PRO-01..12
  return `PRO-${String(n).padStart(2, "0")}`;
}

/** Build a StoredPromotion from new-promotion form params */
export function buildPromotion(params: {
  name: string;
  mechanic: string;
  customer: string;
  buyIn: string;
}): StoredPromotion {
  const code = generatePromoCode();
  const buyInStart = params.buyIn.split(" - ")[0] ?? "";

  // Parse "MM/DD/YYYY" → days from today (0 if past)
  let daysUntilBuyIn = 0;
  if (buyInStart) {
    const [m, d, y] = buyInStart.split("/");
    const date = new Date(parseInt(y, 10), parseInt(m, 10) - 1, parseInt(d, 10));
    const diff = Math.ceil((date.getTime() - Date.now()) / 86_400_000);
    daysUntilBuyIn = Math.max(0, diff);
  }

  // Format "MM/DD/YYYY" → "MMM D, YYYY" for display
  let buyInStartDisplay = buyInStart;
  if (buyInStart) {
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const [m, d, y] = buyInStart.split("/");
    buyInStartDisplay = `${months[parseInt(m, 10) - 1]} ${parseInt(d, 10)}, ${y}`;
  }

  return {
    code,
    name: params.name || "New Promotion",
    customers: params.customer ? [params.customer] : [],
    extraCustomers: 0,
    status: "pending-approval",
    daysUntilBuyIn,
    buyInStart: buyInStartDisplay,
  };
}
