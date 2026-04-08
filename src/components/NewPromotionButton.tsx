"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Props {
  variant?: "primary" | "ghost";
}

export default function NewPromotionButton({ variant = "primary" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 text-[14px] font-medium px-5 py-2 rounded-[100px] transition-colors ${
          variant === "primary"
            ? "bg-[#65299e] text-white hover:bg-[#4f1f7e]"
            : "bg-white text-[#65299e] border border-[#65299e] text-[16px] px-6 hover:bg-[#f8f0ff]"
        }`}
        style={{ fontFamily: "var(--font-hn-telus)" }}
      >
        <PlusIcon />
        New Promotion
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 z-50 bg-white border border-[#dadce0] rounded-[4px] shadow-[0px_3px_10px_0px_rgba(0,0,0,0.1)] min-w-[280px] py-2">
          <button
            className="w-full flex items-center gap-2 px-4 py-2 text-[14px] text-[#2a2b30] hover:bg-[#fafafa] transition-colors text-left"
            style={{ fontFamily: "var(--font-hn-telus)" }}
            onClick={() => {
              setOpen(false);
              router.push("/promotions/new");
            }}
          >
            <NoteAddIcon />
            New Blank Promotion
          </button>
          <button
            className="w-full flex items-center gap-2 px-4 py-2 text-[14px] text-[#2a2b30] hover:bg-[#fafafa] transition-colors text-left"
            style={{ fontFamily: "var(--font-hn-telus)" }}
            onClick={() => setOpen(false)}
          >
            <DifferenceIcon />
            New Promotion From an Existing Promotion
          </button>
        </div>
      )}
    </div>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function NoteAddIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="12" y1="11" x2="12" y2="17" />
      <line x1="9" y1="14" x2="15" y2="14" />
    </svg>
  );
}

function DifferenceIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="5" width="13" height="14" rx="1" />
      <path d="M9 3h10a1 1 0 0 1 1 1v13" />
      <line x1="6" y1="10" x2="12" y2="10" />
      <line x1="9" y1="7" x2="9" y2="13" />
    </svg>
  );
}
