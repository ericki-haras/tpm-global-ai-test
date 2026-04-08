"use client";

interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
}

export default function Pagination({ currentPage = 1, totalPages = 10 }: PaginationProps) {
  const visiblePages = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1">
      <select className="text-[12px] border border-[#dadce0] rounded px-2 py-1 text-[#2a2b30] bg-white mr-2 cursor-pointer">
        <option>10 per page</option>
        <option>25 per page</option>
        <option>50 per page</option>
      </select>

      <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#eef0f2] text-[#565a5f]">
        <ChevronLeft />
      </button>

      {visiblePages.map((p) => (
        <button
          key={p}
          className={`w-7 h-7 flex items-center justify-center rounded-full text-[12px] transition-colors ${
            p === currentPage
              ? "bg-[#65299e] text-white"
              : "text-[#2a2b30] hover:bg-[#eef0f2]"
          }`}
        >
          {p}
        </button>
      ))}

      <span className="text-[#81878c] text-[12px] px-1">…</span>

      <button className="w-7 h-7 flex items-center justify-center rounded-full text-[12px] text-[#2a2b30] hover:bg-[#eef0f2]">
        {totalPages}
      </button>

      <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#eef0f2] text-[#565a5f]">
        <ChevronRight />
      </button>
    </div>
  );
}

function ChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
