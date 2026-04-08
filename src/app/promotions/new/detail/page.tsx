"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import { addStoredPromotion, buildPromotion } from "@/lib/promotionStore";

// ---------------------------------------------------------------------------
// Static sample data
// ---------------------------------------------------------------------------
const SKUS = [
  { code: "10002", name: "Pantene Shampoo" },
  { code: "10003", name: "Pantene Conditioner" },
  { code: "20002", name: "Redken Shampoo" },
  { code: "20003", name: "Redken Conditioner" },
  { code: "40001", name: "Kerastase Deep Conditioner" },
];

const FUNDING_CUSTOMERS = ["Asda", "Boots", "Sainsburys", "Ocado", "Waitrose"];

// ---------------------------------------------------------------------------
// Date helper
// ---------------------------------------------------------------------------
function fmtDate(d: string): string {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const [m, day, year] = d.split("/");
  if (!m || !day || !year) return d;
  return `${months[parseInt(m, 10) - 1]} ${parseInt(day, 10)}, ${year}`;
}

// ---------------------------------------------------------------------------
// Main content (needs Suspense for useSearchParams)
// ---------------------------------------------------------------------------
function DetailContent() {
  const params = useSearchParams();
  const router = useRouter();

  const name      = params.get("name")      || "New Promotion";
  const mechanic  = params.get("mechanic")  || "—";
  const customer  = params.get("customer")  || "—";
  const products  = params.get("products")  || "—";
  const buyIn     = params.get("buyIn")     || "";
  const sellOut   = params.get("sellOut")   || "";

  const [buyInStart, buyInEnd]     = buyIn.split(" - ");
  const [sellOutStart, sellOutEnd] = sellOut.split(" - ");

  const [showToast,            setShowToast]            = useState(true);
  const [volumesOpen,          setVolumesOpen]          = useState(true);
  const [financialOpen,        setFinancialOpen]        = useState(true);
  const [productFinancialsOpen,setProductFinancialsOpen]= useState(true);
  const [fundingOpen,          setFundingOpen]          = useState(true);
  const [redemptionRate,       setRedemptionRate]       = useState("");
  const [lumpSum,              setLumpSum]              = useState("");
  const [volumeData, setVolumeData] = useState<Record<string, { retained: string; executionTotal: string }>>(
    () => Object.fromEntries(SKUS.map(s => [s.code, { retained: "", executionTotal: "" }]))
  );
  const [skuLumpSumData, setSkuLumpSumData] = useState<Record<string, string>>(
    () => Object.fromEntries(SKUS.map(s => [s.code, ""]))
  );
  const [fundData, setFundData] = useState<Record<string, string>>(
    () => Object.fromEntries(FUNDING_CUSTOMERS.map(c => [c, ""]))
  );

  function updateVolume(code: string, field: "retained" | "executionTotal", value: string) {
    setVolumeData(prev => ({ ...prev, [code]: { ...prev[code], [field]: value } }));
  }

  const lumpSumTotal = Object.values(skuLumpSumData).reduce((s, v) => s + (parseFloat(v) || 0), 0);

  const retainedTotal = Object.values(volumeData).reduce((s, v) => s + (parseFloat(v.retained) || 0), 0);
  const execTotal     = Object.values(volumeData).reduce((s, v) => s + (parseFloat(v.executionTotal) || 0), 0);

  useEffect(() => {
    if (!showToast) return;
    const t = setTimeout(() => setShowToast(false), 4000);
    return () => clearTimeout(t);
  }, [showToast]);

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col">

      {/* ── Purple hero ── */}
      <div className="relative" style={{ background: "linear-gradient(95.37deg, #4b286d 35%, #634086 96%)" }}>
        <NavBar />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "url('/hero-pattern.png')", backgroundSize: "cover", backgroundPosition: "center", mixBlendMode: "screen", opacity: 0.05 }}
          aria-hidden
        />
        <div className="relative max-w-[1440px] mx-auto px-6 py-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1 text-[14px] text-white mb-4" style={{ fontFamily: "var(--font-hn-telus)" }}>
            <Link href="/" className="font-bold hover:underline" style={{ fontFamily: "var(--font-hn-telus-display)" }}>Home</Link>
            <span className="opacity-80">/</span>
            <Link href="/promotions" className="font-bold hover:underline" style={{ fontFamily: "var(--font-hn-telus-display)" }}>Promotions</Link>
            <span className="opacity-80">/</span>
            <span>{name}</span>
          </nav>

          {/* Title row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-[#f8f0ff] text-[#65299e] text-[14px] font-bold px-2 py-1 rounded-[8px]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
                SHP-1
              </div>
              <h1 className="text-white text-[28px] font-bold" style={{ fontFamily: "var(--font-hn-telus-display)" }}>
                {name}
              </h1>
              <span className="bg-[#eef0f2] text-[#2a2b30] text-[12px] px-3 py-[3px] rounded-full" style={{ fontFamily: "var(--font-hn-telus)" }}>
                Draft
              </span>
            </div>
            {/* Quick action buttons */}
            <div className="flex items-center gap-1">
              <button className="flex items-center gap-1.5 text-white text-[15px] font-medium px-4 py-2 rounded-[100px] hover:bg-white/10 transition-colors" style={{ fontFamily: "var(--font-hn-telus)" }}>
                <SyncAltIcon /> Update Status
              </button>
              <button className="flex items-center gap-1.5 text-white text-[15px] font-medium px-4 py-2 rounded-[100px] hover:bg-white/10 transition-colors" style={{ fontFamily: "var(--font-hn-telus)" }}>
                <SettingsIcon /> Manage Promotion Information
              </button>
              <button className="flex items-center gap-1 text-white text-[15px] font-medium px-4 py-2 rounded-[100px] hover:bg-white/10 transition-colors" style={{ fontFamily: "var(--font-hn-telus)" }}>
                More Actions <ChevronDownIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Toast */}
        {showToast && (
          <div className="absolute top-[76px] right-6 flex items-center gap-2 bg-white border border-[#dadce0] rounded-[4px] shadow-[0px_3px_10px_rgba(0,0,0,0.12)] px-4 py-2.5 z-50">
            <div className="w-5 h-5 rounded-full bg-[#2b8000] flex items-center justify-center shrink-0">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <span className="text-[14px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>Promotion created successfully</span>
            <button onClick={() => setShowToast(false)} className="ml-2 text-[#81878c] hover:text-[#2a2b30]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        )}
      </div>

      {/* ── Main content ── */}
      <div className="flex-1 max-w-[1440px] mx-auto w-full px-6 py-6 pb-32 flex flex-col gap-6">

        {/* Promotion Details summary */}
        <div className="bg-white rounded-[8px] shadow-[0px_3px_7px_0px_rgba(0,0,0,0.05)] p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between pl-2">
            <h2 className="text-[20px] font-medium text-[#65299e]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>Promotion Details</h2>
            <button className="flex items-center gap-1 text-[#65299e] text-[16px] font-medium px-4 py-1 rounded-[100px] hover:bg-[#f8f0ff] transition-colors" style={{ fontFamily: "var(--font-hn-telus)" }}>
              <EditIcon /> Edit
            </button>
          </div>
          <div className="flex gap-4">
            {/* Customers card */}
            <SummaryCard icon={<CustomersIcon />} title="Customers">
              <div className="text-[14px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>
                {customer}
              </div>
            </SummaryCard>
            {/* Products card */}
            <SummaryCard icon={<ProductsIcon />} title="Products">
              <div className="text-[14px] text-[#2a2b30] leading-snug" style={{ fontFamily: "var(--font-hn-telus)" }}>
                <div>{products.split(",")[0]?.trim()}</div>
                {products.split(",").length > 1 && (
                  <div className="flex items-center gap-2 mt-1">
                    <span className="truncate max-w-[140px]">{products.split(",")[1]?.trim()}</span>
                    {products.split(",").length > 2 && (
                      <span className="bg-[#eef0f2] text-[#565a5f] text-[12px] px-2 py-[1px] rounded-full shrink-0">+ {products.split(",").length - 2}</span>
                    )}
                  </div>
                )}
              </div>
            </SummaryCard>
            {/* Tactic card */}
            <SummaryCard icon={<TacticIcon />} title="Tactic">
              <div className="text-[16px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>{mechanic}</div>
            </SummaryCard>
            {/* Buy-In dates card */}
            <SummaryCard icon={<EventIcon />} title="Buy-In Dates">
              <div className="flex gap-6">
                <div>
                  <div className="text-[14px] font-bold text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>Buy-In Start</div>
                  <div className="text-[14px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>{buyInStart ? fmtDate(buyInStart) : "—"}</div>
                </div>
                <div>
                  <div className="text-[14px] font-bold text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>Buy-In End</div>
                  <div className="text-[14px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>{buyInEnd ? fmtDate(buyInEnd) : "—"}</div>
                </div>
              </div>
            </SummaryCard>
            {/* Sell-Out dates card */}
            <SummaryCard icon={<EventIcon />} title="Sell-Out Dates">
              <div className="flex gap-6">
                <div>
                  <div className="text-[14px] font-bold text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>Sell-Out Start</div>
                  <div className="text-[14px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>{sellOutStart ? fmtDate(sellOutStart) : "—"}</div>
                </div>
                <div>
                  <div className="text-[14px] font-bold text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>Sell-Out End</div>
                  <div className="text-[14px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>{sellOutEnd ? fmtDate(sellOutEnd) : "—"}</div>
                </div>
              </div>
            </SummaryCard>
          </div>
        </div>

        {/* Volumes */}
        <CollapsibleBlock
          title="Volumes"
          open={volumesOpen}
          onToggle={() => setVolumesOpen(o => !o)}
          extra={
            <button className="flex items-center gap-1 text-[#65299e] text-[14px] hover:underline" style={{ fontFamily: "var(--font-hn-telus)" }}>
              <InfoIcon /> View Promotion Forecast Comparison
            </button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] min-w-[900px] border-collapse">
              <thead>
                <tr className="bg-[#fafafa]">
                  <th className="border border-[#bfc3c5] px-4 py-3 text-left font-medium text-[#2a2b30] whitespace-nowrap min-w-[200px]">SKU Name <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Units Per Case <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Retained <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Lift % <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Execution Base <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Execution Incremental <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Execution Total <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Ship Base <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Ship Incremental <SortIcon /></th>
                </tr>
              </thead>
              <tbody>
                {SKUS.map(sku => (
                  <tr key={sku.code} className="hover:bg-[#fafafa]/60">
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30]">({sku.code}) {sku.name}</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0</td>
                    {/* Retained — editable */}
                    <td className="border border-[#bfc3c5] p-2 h-[44px]">
                      <div className="bg-[#f8f0ff] border border-[#d6c4e6] rounded-[2px] h-[28px] flex items-center justify-end px-2">
                        <input
                          type="text"
                          value={volumeData[sku.code].retained}
                          onChange={e => updateVolume(sku.code, "retained", e.target.value)}
                          placeholder="0.00"
                          className="w-full bg-transparent text-[13px] text-[#2a2b30] placeholder:text-[#9ea3a7] outline-none text-right"
                          style={{ fontFamily: "var(--font-hn-telus)" }}
                        />
                      </div>
                    </td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00%</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                    {/* Execution Total — editable */}
                    <td className="border border-[#bfc3c5] p-2 h-[44px]">
                      <div className="bg-[#f8f0ff] border border-[#d6c4e6] rounded-[2px] h-[28px] flex items-center justify-end px-2">
                        <input
                          type="text"
                          value={volumeData[sku.code].executionTotal}
                          onChange={e => updateVolume(sku.code, "executionTotal", e.target.value)}
                          placeholder="0.00"
                          className="w-full bg-transparent text-[13px] text-[#2a2b30] placeholder:text-[#9ea3a7] outline-none text-right"
                          style={{ fontFamily: "var(--font-hn-telus)" }}
                        />
                      </div>
                    </td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                  </tr>
                ))}
                <tr className="bg-[#fafafa] font-bold">
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30]">Totals</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">
                    {retainedTotal > 0 ? retainedTotal.toFixed(2) : "0.00"}
                  </td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00%</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">
                    {execTotal > 0 ? execTotal.toFixed(2) : "0.00"}
                  </td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <TablePagination />
        </CollapsibleBlock>

        {/* Financial Measures */}
        <CollapsibleBlock title="Financial Measures" open={financialOpen} onToggle={() => setFinancialOpen(o => !o)} showEdit>
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[17px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>Redemption Rate %</label>
              <input
                type="text"
                value={redemptionRate}
                onChange={e => setRedemptionRate(e.target.value)}
                placeholder="0.00%"
                className="border border-[#9ea3a7] rounded-[4px] px-[10px] py-[10px] text-[17px] text-[#2a2b30] placeholder:text-[#9ea3a7] outline-none focus:border-[#65299e] transition-colors"
                style={{ fontFamily: "var(--font-hn-telus)" }}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[17px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>Lump Sum</label>
              <input
                type="text"
                value={lumpSum}
                onChange={e => setLumpSum(e.target.value)}
                placeholder="0"
                className="border border-[#9ea3a7] rounded-[4px] px-[10px] py-[10px] text-[17px] text-[#2a2b30] placeholder:text-[#9ea3a7] outline-none focus:border-[#65299e] transition-colors"
                style={{ fontFamily: "var(--font-hn-telus)" }}
              />
            </div>
          </div>
        </CollapsibleBlock>

        {/* Product Financials */}
        <CollapsibleBlock title="Product Financials" open={productFinancialsOpen} onToggle={() => setProductFinancialsOpen(o => !o)}>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] min-w-[900px] border-collapse">
              <thead>
                <tr className="bg-[#fafafa]">
                  <th className="border border-[#bfc3c5] px-4 py-3 text-left font-medium text-[#2a2b30] whitespace-nowrap min-w-[200px]">SKU Name <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Case Price <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">SKU LumpSum <FilterIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Temp BB (Rate per Case) <FilterIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Cost of Goods <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Costs of Goods Variable <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Execution Total <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Ship Total <SortIcon /></th>
                </tr>
              </thead>
              <tbody>
                {SKUS.map(sku => (
                  <tr key={sku.code} className="hover:bg-[#fafafa]/60">
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30]">({sku.code}) {sku.name}</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                    {/* SKU LumpSum — editable */}
                    <td className="border border-[#bfc3c5] p-2 h-[44px]">
                      <div className="bg-[#f8f0ff] border border-[#d6c4e6] rounded-[2px] h-[28px] flex items-center justify-end px-2">
                        <input
                          type="text"
                          value={skuLumpSumData[sku.code]}
                          onChange={e => setSkuLumpSumData(prev => ({ ...prev, [sku.code]: e.target.value }))}
                          placeholder="$0.00"
                          className="w-full bg-transparent text-[13px] text-[#2a2b30] placeholder:text-[#9ea3a7] outline-none text-right"
                          style={{ fontFamily: "var(--font-hn-telus)" }}
                        />
                      </div>
                    </td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                  </tr>
                ))}
                <tr className="bg-[#fafafa] font-bold">
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30]">Totals</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">
                    ${lumpSumTotal > 0 ? lumpSumTotal.toFixed(2) : "0.00"}
                  </td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">0.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <TablePagination />
        </CollapsibleBlock>

        {/* Funding Rules */}
        <CollapsibleBlock title="Funding Rules" open={fundingOpen} onToggle={() => setFundingOpen(o => !o)}>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] border-collapse">
              <thead>
                <tr className="bg-[#fafafa]">
                  <th className="border border-[#bfc3c5] px-4 py-3 text-left font-medium text-[#2a2b30] whitespace-nowrap">Customer <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-left font-medium text-[#2a2b30] whitespace-nowrap">Event <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-left font-medium text-[#2a2b30] whitespace-nowrap">Fund <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Amount to Fund <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Funded <SortIcon /></th>
                  <th className="border border-[#bfc3c5] px-4 py-3 text-right font-medium text-[#2a2b30] whitespace-nowrap">Remaining <SortIcon /></th>
                </tr>
              </thead>
              <tbody>
                {FUNDING_CUSTOMERS.map(c => (
                  <tr key={c} className="hover:bg-[#fafafa]/60">
                    <td className="border border-[#bfc3c5] px-4 py-3">
                      <button className="text-[#65299e] underline hover:opacity-80 transition-opacity" style={{ fontFamily: "var(--font-hn-telus)" }}>{c}</button>
                    </td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30]">Promo Price Fix</td>
                    {/* Fund — full-cell purple dropdown */}
                    <td className="border border-[#bfc3c5] bg-[#f8f0ff] p-0">
                      <div className="relative flex items-center">
                        <select
                          value={fundData[c]}
                          onChange={e => setFundData(prev => ({ ...prev, [c]: e.target.value }))}
                          className="w-full appearance-none bg-transparent text-[13px] text-[#2a2b30] outline-none cursor-pointer px-4 py-3 pr-8"
                          style={{ fontFamily: "var(--font-hn-telus)" }}
                        >
                          <option value="">Select Fund</option>
                          <option value="fund-a">Fund A</option>
                          <option value="fund-b">Fund B</option>
                        </select>
                        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#2a2b30]">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
                        </div>
                      </div>
                    </td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                    <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                  </tr>
                ))}
                <tr className="bg-[#fafafa] font-bold">
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30]">Totals</td>
                  <td className="border border-[#bfc3c5]" />
                  <td className="border border-[#bfc3c5]" />
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                  <td className="border border-[#bfc3c5] px-4 py-3 text-[#2a2b30] text-right">$0.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <TablePagination />
        </CollapsibleBlock>

        {/* Footer */}
        <div className="flex items-center justify-between border-t-2 border-[#64289b] px-8 py-4 mt-2">
          <div className="flex items-center gap-2">
            <span className="text-[18px] text-[#6c36a9]" style={{ fontFamily: "var(--font-hn-telus)" }}>TELUS</span>
            <span className="text-[18px] text-[#6c36a9]" style={{ fontFamily: "var(--font-hn-telus)" }}>Consumer Goods</span>
          </div>
          <span className="text-[14px] text-[#6c36a9]" style={{ fontFamily: "var(--font-hn-telus)" }}>Copyright © 2024 - Trade Promotion Management</span>
          <span className="text-[14px] text-[#6c36a9]" style={{ fontFamily: "var(--font-hn-telus)" }}>Help Guides</span>
        </div>
      </div>

      {/* ── Sticky bottom bar ── */}
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-tl-[16px] rounded-tr-[16px] shadow-[0px_-4px_4px_0px_rgba(0,0,0,0.1)] px-16 py-6 flex items-center justify-between z-40">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-1.5 text-[#65299e] text-[16px] font-medium px-5 py-2 rounded-[100px] hover:bg-[#f8f0ff] transition-colors"
          style={{ fontFamily: "var(--font-hn-telus-display)" }}
        >
          <ArrowUpIcon /> Back to Top
        </button>
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/promotions")}
            className="text-[16px] font-medium text-[#2a2b30] px-7 py-2 rounded-[100px] hover:bg-[#eef0f2] transition-colors"
            style={{ fontFamily: "var(--font-hn-telus)" }}
          >
            Cancel
          </button>
          <button
            className="text-[16px] font-medium text-white bg-[#65299e] px-7 py-2 rounded-[100px] hover:bg-[#4f1f7e] transition-colors"
            style={{ fontFamily: "var(--font-hn-telus-display)" }}
          >
            Save and Continue Editing
          </button>
          <button
            onClick={() => {
              addStoredPromotion(buildPromotion({ name, mechanic, customer, buyIn }));
              router.push("/promotions");
            }}
            className="text-[16px] font-medium text-white bg-[#2b8000] px-7 py-2 rounded-[100px] hover:bg-[#216300] transition-colors"
            style={{ fontFamily: "var(--font-hn-telus)" }}
          >
            Save and Finish
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Reusable components
// ---------------------------------------------------------------------------

function SummaryCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex-1 min-w-[200px] bg-white border border-[#eef0f2] rounded-[4px] p-4 flex flex-col gap-3 shadow-[0px_3px_7px_0px_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-2">
        <span className="text-[#65299e]">{icon}</span>
        <span className="text-[17px] font-bold text-[#65299e]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>{title}</span>
      </div>
      {children}
    </div>
  );
}

function CollapsibleBlock({
  title, open, onToggle, children, showEdit = false, extra,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  showEdit?: boolean;
  extra?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-[8px] shadow-[0px_3px_7px_0px_rgba(0,0,0,0.05)] p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[20px] font-medium text-[#65299e]" style={{ fontFamily: "var(--font-hn-telus-display)" }}>{title}</h2>
        <div className="flex items-center gap-3">
          {extra}
          {showEdit && (
            <button className="flex items-center gap-1 text-[#65299e] text-[16px] font-medium px-4 py-1 rounded-[100px] hover:bg-[#f8f0ff] transition-colors" style={{ fontFamily: "var(--font-hn-telus)" }}>
              <EditIcon /> Edit
            </button>
          )}
          <button onClick={onToggle} className="text-[#2a2b30] hover:text-[#65299e] transition-colors">
            {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
          </button>
        </div>
      </div>
      <div className="h-px bg-[#dadce0] w-full" />
      {open && <div className="flex flex-col gap-4">{children}</div>}
    </div>
  );
}

function TablePagination() {
  return (
    <div className="flex items-center justify-between pt-2">
      <div className="flex items-center gap-2 text-[13px] text-[#2a2b30]" style={{ fontFamily: "var(--font-hn-telus)" }}>
        <span>5 per page</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2a2b30" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
      </div>
      <div className="flex items-center gap-1 text-[13px]" style={{ fontFamily: "var(--font-hn-telus)" }}>
        <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#eef0f2]">‹</button>
        <button className="w-7 h-7 flex items-center justify-center rounded bg-[#65299e] text-white">1</button>
        {[2,3,4,5].map(n => (
          <button key={n} className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#eef0f2] text-[#2a2b30]">{n}</button>
        ))}
        <span className="px-1 text-[#81878c]">...</span>
        <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#eef0f2] text-[#2a2b30]">10</button>
        <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#eef0f2]">›</button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------
function SyncAltIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>;
}
function SettingsIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
}
function ChevronDownIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>;
}
function ChevronUpIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="18 15 12 9 6 15"/></svg>;
}
function EditIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
}
function ArrowUpIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>;
}
function InfoIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="8" strokeLinecap="round"/><line x1="12" y1="12" x2="12" y2="16" strokeLinecap="round"/></svg>;
}
function SortIcon() {
  return <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="inline ml-0.5 opacity-50"><polyline points="6 9 12 15 18 9"/></svg>;
}
function FilterIcon() {
  return <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="inline ml-0.5 opacity-50"><line x1="4" y1="6" x2="20" y2="6"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/></svg>;
}
function CustomersIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
}
function ProductsIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>;
}
function TacticIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>;
}
function EventIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
}

// ---------------------------------------------------------------------------
// Page export (Suspense required for useSearchParams)
// ---------------------------------------------------------------------------
export default function PromotionDetailPage() {
  return (
    <Suspense>
      <DetailContent />
    </Suspense>
  );
}
