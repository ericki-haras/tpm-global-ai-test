import Link from "next/link";
import StatusBadge from "@/components/ui/StatusBadge";
import { DashboardCardData } from "@/lib/dashboardCards";

interface Props {
  cards: DashboardCardData[];
  customizeButton: React.ReactNode;
}

export default function OverviewSection({ cards, customizeButton }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <h2
          className="text-white text-[20px] font-bold leading-[26px]"
          style={{ fontFamily: "var(--font-hn-telus-display)" }}
        >
          Overview
        </h2>
        {customizeButton}
      </div>

      {/* Cards — flex so they fill the row regardless of count */}
      <div className="flex gap-6">
        {cards.map((card) => (
          <OverviewCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}

function OverviewCard({ card }: { card: DashboardCardData }) {
  const { title, count, countColor, statusVariant, trendPercent, trendUp, rows, category } = card;
  const viewAllHref = category === "Promotions" ? "/promotions" : undefined;

  return (
    <div className="flex-1 min-w-0 bg-white border border-[#dadce0] rounded-[4px] flex flex-col overflow-hidden shadow-[0px_0.5px_2px_rgba(0,0,0,0.1),0px_3px_7px_rgba(0,0,0,0.13)]">
      {/* Card header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b border-[#eef0f2]"
        style={{ background: "linear-gradient(90deg, #ffffff 0%, #fafafa 50%, #ffffff 100%)" }}
      >
        <span className="text-[14px] font-bold text-[#2a2b30]"
          style={{ fontFamily: "var(--font-hn-telus-display)" }}>
          {title}
        </span>
        <StatusBadge status={statusVariant} />
      </div>

      {/* Metric */}
      <div className="px-4 py-6 flex items-end gap-3">
        <span className="text-[56px] font-bold leading-[64px]"
          style={{ color: countColor, fontFamily: "var(--font-hn-telus-display)" }}>
          {count}
        </span>
        <div className="flex items-center gap-1 mb-2">
          {trendUp
            ? <TrendingUp color="#216300" />
            : <TrendingDown color="#9c230a" />
          }
          <span className="text-[12px]" style={{ color: trendUp ? "#216300" : "#9c230a" }}>
            {trendPercent}
          </span>
        </div>
      </div>

      {/* Mini table */}
      <div className="px-2 pb-2 flex flex-col flex-1">
        <div className="flex items-center border-b border-[#eef0f2] py-1 px-3">
          <span className="flex-1 text-[13px] font-medium text-[#2a2b30]">Name</span>
          <span className="text-[13px] font-medium text-[#2a2b30]">Days Until Buy-In</span>
        </div>
        {rows.map((row, i) => (
          <div key={i} className="flex items-center border-b border-[#eef0f2] py-2 px-3">
            <span className="flex-1 text-[13px] text-[#2a2b30] truncate pr-2">{row.name}</span>
            <span className={`text-[13px] ${row.days === 0 ? "text-[#9c230a] font-bold" : "text-[#2a2b30]"}`}>
              {row.days}
            </span>
          </div>
        ))}
      </div>

      {/* View all — ghost button */}
      <div className="px-2 pb-2 pt-1">
        {viewAllHref ? (
          <Link href={viewAllHref} className="block w-full text-center min-w-[80px] text-[#65299e] text-[16px] font-medium px-[28px] py-[4px] rounded-[100px] hover:bg-[#f8f0ff]/60 transition-colors">
            View all
          </Link>
        ) : (
          <button className="w-full min-w-[80px] text-[#65299e] text-[16px] font-medium px-[28px] py-[4px] rounded-[100px] hover:bg-[#f8f0ff]/60 transition-colors">
            View all
          </button>
        )}
      </div>
    </div>
  );
}

function TrendingUp({ color }: { color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function TrendingDown({ color }: { color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  );
}
