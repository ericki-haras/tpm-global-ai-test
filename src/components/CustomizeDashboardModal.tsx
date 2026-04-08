"use client";

import { useState, useRef } from "react";
import {
  CARD_REGISTRY,
  CARD_LIBRARY_GROUPS,
  DashboardCardData,
} from "@/lib/dashboardCards";

const MAX_SELECTED = 4;

type Tab = "overview" | "tables" | "charts";
type Zone = "selected" | "library";

// ─── Icons ────────────────────────────────────────────────────────────────────

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#65299e" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}
function DragIcon({ active }: { active: boolean }) {
  const c = active ? "#65299e" : "#bfc3c5";
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={c} className="shrink-0 cursor-grab">
      <circle cx="9" cy="7" r="1.5" /><circle cx="15" cy="7" r="1.5" />
      <circle cx="9" cy="12" r="1.5" /><circle cx="15" cy="12" r="1.5" />
      <circle cx="9" cy="17" r="1.5" /><circle cx="15" cy="17" r="1.5" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

// ─── Checkbox (Tables / Charts tabs) ─────────────────────────────────────────

function Checkbox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange} className="w-10 h-10 flex items-center justify-center shrink-0" role="checkbox" aria-checked={checked}>
      {checked ? (
        <div className="w-5 h-5 rounded-[3px] bg-[#65299e] flex items-center justify-center">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="2 6.5 4.5 9 10 3" />
          </svg>
        </div>
      ) : (
        <div className="w-5 h-5 rounded-[3px] border-2 border-[#dadce0] bg-white" />
      )}
    </button>
  );
}

// ─── Overview Tab with drag-and-drop ─────────────────────────────────────────

function OverviewTab({
  selected,
  setSelected,
}: {
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
}) {
  // What's being dragged
  const dragId  = useRef<string | null>(null);
  const dragZone = useRef<Zone | null>(null);

  // Visual drop target tracking
  const [dropTargetId, setDropTargetId]     = useState<string | null>(null);
  const [dropAtEnd, setDropAtEnd]           = useState(false);
  const [libraryHighlight, setLibraryHighlight] = useState(false);

  const isFull = selected.length >= MAX_SELECTED;

  // ── drag handlers ──────────────────────────────────────────────────────────

  const onDragStart = (id: string, zone: Zone) => {
    dragId.current  = id;
    dragZone.current = zone;
  };

  const onDragEnd = () => {
    dragId.current  = null;
    dragZone.current = null;
    setDropTargetId(null);
    setDropAtEnd(false);
    setLibraryHighlight(false);
  };

  // Drop ON a specific selected card → insert before it
  const onDropOnCard = (targetId: string) => {
    const id   = dragId.current;
    const zone = dragZone.current;
    if (!id) return;

    if (zone === "selected") {
      // Reorder
      setSelected(prev => {
        const filtered = prev.filter(x => x !== id);
        const idx = filtered.indexOf(targetId);
        filtered.splice(idx, 0, id);
        return filtered;
      });
    } else if (zone === "library" && !isFull) {
      // Add before target
      setSelected(prev => {
        const idx = prev.indexOf(targetId);
        const next = [...prev];
        next.splice(idx, 0, id);
        return next;
      });
    }
    onDragEnd();
  };

  // Drop on the "after last card" zone
  const onDropAtEnd = () => {
    const id   = dragId.current;
    const zone = dragZone.current;
    if (!id) return;

    if (zone === "selected") {
      setSelected(prev => [...prev.filter(x => x !== id), id]);
    } else if (zone === "library" && !isFull) {
      setSelected(prev => [...prev, id]);
    }
    onDragEnd();
  };

  // Drop back on library → remove from selected
  const onDropOnLibrary = (e: React.DragEvent) => {
    e.preventDefault();
    if (dragZone.current === "selected" && dragId.current) {
      const removed = dragId.current;
      setSelected(prev => prev.filter(x => x !== removed));
    }
    onDragEnd();
  };

  // ── Rendering ──────────────────────────────────────────────────────────────

  const libraryIds = CARD_LIBRARY_GROUPS.flatMap(g => g.ids).filter(id => !selected.includes(id));

  return (
    <div className="animate-tab-enter flex flex-col">

      {/* ── Selected zone ── */}
      <div className="flex flex-col gap-4 p-6 border-b border-[#dadce0] bg-white">
        <div className="flex items-center gap-2">
          <InfoIcon />
          <span className="text-[14px] text-[#2a2b30] leading-[20px]">
            Drag and drop — maximum {MAX_SELECTED} cards.
          </span>
        </div>

        {/* Drop zone: the row of selected chips */}
        <div
          className="flex gap-2 min-h-[56px]"
          onDragOver={(e) => { e.preventDefault(); }}
          onDrop={(e) => { e.preventDefault(); }}
        >
          {selected.map((id) => {
            const card = CARD_REGISTRY[id];
            if (!card) return null;
            const isTarget = dropTargetId === id;
            return (
              <div
                key={id}
                draggable
                onDragStart={() => onDragStart(id, "selected")}
                onDragEnd={onDragEnd}
                onDragOver={(e) => { e.preventDefault(); setDropTargetId(id); setDropAtEnd(false); }}
                onDrop={(e) => { e.preventDefault(); onDropOnCard(id); }}
                className={`flex flex-1 items-center gap-2 p-3 rounded border transition-all cursor-grab active:cursor-grabbing select-none
                  ${dragId.current === id ? "opacity-40" : "opacity-100"}
                  ${isTarget ? "border-[#65299e] bg-[#f8f0ff]" : "border-[#d6c4e6] bg-[#fafafa]"}
                `}
              >
                <DragIcon active />
                <div className="flex flex-col gap-1 flex-1 min-w-0">
                  <span className="text-[12px] font-medium text-[#65299e] leading-[16px] truncate"
                    style={{ fontFamily: "var(--font-hn-telus-micro)" }}>
                    {card.category}
                  </span>
                  <span className="text-[14px] text-[#2a2b30] leading-[20px] truncate">{card.label}</span>
                </div>
                <button
                  onClick={() => setSelected(prev => prev.filter(x => x !== id))}
                  className="shrink-0 w-5 h-5 flex items-center justify-center rounded-full text-[#81878c] hover:text-[#9c230a] hover:bg-[#fff0ec] transition-colors"
                  title="Remove"
                >
                  <XIcon />
                </button>
              </div>
            );
          })}

          {/* End-of-row drop target — only visible while dragging */}
          <div
            className={`min-h-[56px] rounded border-2 border-dashed transition-all duration-150
              ${dragId.current ? "w-12 border-[#d6c4e6]" : "w-0 border-transparent overflow-hidden"}
              ${dropAtEnd ? "!border-[#65299e] bg-[#f8f0ff]" : ""}
            `}
            onDragOver={(e) => { e.preventDefault(); setDropAtEnd(true); setDropTargetId(null); }}
            onDragLeave={() => setDropAtEnd(false)}
            onDrop={(e) => { e.preventDefault(); onDropAtEnd(); }}
          />
        </div>
      </div>

      {/* ── Library zone ── */}
      <div
        className={`flex flex-col gap-6 p-6 transition-colors ${libraryHighlight ? "bg-[#f0eaf7]" : "bg-[#fafafa]"}`}
        onDragOver={(e) => { e.preventDefault(); setLibraryHighlight(dragZone.current === "selected"); }}
        onDragLeave={() => setLibraryHighlight(false)}
        onDrop={onDropOnLibrary}
      >
        {libraryHighlight && (
          <div className="text-[13px] text-[#65299e] font-medium -mb-2">
            Drop here to remove from selected
          </div>
        )}
        {CARD_LIBRARY_GROUPS.map((group) => {
          const visibleIds = group.ids.filter(id => !selected.includes(id));
          if (visibleIds.length === 0) return null;
          return (
            <div key={group.group} className="flex flex-col gap-2">
              <h3 className="text-[20px] font-medium text-[#2a2b30]"
                style={{ fontFamily: "var(--font-hn-telus-display)" }}>
                {group.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {visibleIds.map((id) => {
                  const card = CARD_REGISTRY[id];
                  const disabled = isFull;
                  return (
                    <div
                      key={id}
                      draggable={!disabled}
                      onDragStart={() => !disabled && onDragStart(id, "library")}
                      onDragEnd={onDragEnd}
                      className={`flex items-center gap-4 px-3 py-2 rounded border border-[#eef0f2] bg-white w-[222px] transition-opacity
                        ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-grab active:cursor-grabbing"}
                        ${dragId.current === id ? "opacity-40" : ""}
                      `}
                      title={disabled ? "Maximum 4 cards selected" : `Add ${card?.label}`}
                    >
                      <DragIcon active={false} />
                      <span className="text-[14px] text-[#2a2b30] leading-[20px] truncate">{card?.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {libraryIds.length === 0 && !libraryHighlight && (
          <p className="text-[14px] text-[#81878c]">All available cards are selected.</p>
        )}
      </div>
    </div>
  );
}

// ─── Tables Tab ───────────────────────────────────────────────────────────────

const INITIAL_TABLE_ITEMS = [
  { label: "Promotions",   checked: true  },
  { label: "Settlements",  checked: true  },
  { label: "Base Volumes", checked: true  },
  { label: "Programs",     checked: false },
  { label: "Phasing",      checked: false },
  { label: "Calendar",     checked: false },
];

function TablesTab() {
  const [items, setItems] = useState(INITIAL_TABLE_ITEMS);
  const toggle = (i: number) => setItems(p => p.map((it, j) => j === i ? { ...it, checked: !it.checked } : it));
  return (
    <div className="animate-tab-enter flex flex-col gap-1 p-6 bg-[#fafafa]">
      {items.map((item, i) => (
        <div key={item.label} className="flex items-center gap-2">
          <DragIcon active={item.checked} />
          <div className="flex flex-1 items-center gap-1">
            <Checkbox checked={item.checked} onChange={() => toggle(i)} />
            <span className="text-[14px] text-[#2a2b30] leading-[20px]">{item.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Charts Tab ───────────────────────────────────────────────────────────────

const INITIAL_CHART_GROUPS = [
  { group: "Promotions", items: [
    { label: "Incremental Contribution Vs Spend",              checked: true  },
    { label: "Incremental Revenue Vs Spend",                   checked: true  },
    { label: "Average Incremental Volume Vs. Mechanic",        checked: false },
    { label: "Magic Quadrant",                                 checked: false },
    { label: "Promotion Contribution Per Month",               checked: false },
    { label: "Number of Promotions Per Month",                 checked: false },
    { label: "Promotion Effectiveness",                        checked: false },
    { label: "Promotion Efficiency",                           checked: false },
    { label: "Incremental Contribution Vs. Incremental Revenue", checked: false },
  ]},
  { group: "Base Volumes", items: [
    { label: "Forecast Accuracy",       checked: true  },
    { label: "Shipment vs Consumption", checked: true  },
    { label: "Volumes Chart",           checked: false },
  ]},
];

function ChartsTab() {
  const [groups, setGroups] = useState(INITIAL_CHART_GROUPS);
  const toggle = (gi: number, ii: number) =>
    setGroups(p => p.map((g, gj) => gj !== gi ? g : {
      ...g,
      items: g.items.map((it, ij) => ij !== ii ? it : { ...it, checked: !it.checked }),
    }));
  return (
    <div className="animate-tab-enter flex flex-col gap-6 p-6 bg-[#fafafa]">
      {groups.map((group, gi) => (
        <div key={group.group} className="flex flex-col">
          <h3 className="text-[20px] font-medium text-[#2a2b30] mb-1"
            style={{ fontFamily: "var(--font-hn-telus-display)" }}>
            {group.group}
          </h3>
          {group.items.map((item, ii) => (
            <div key={item.label} className="flex items-center gap-2">
              <DragIcon active={item.checked} />
              <div className="flex flex-1 items-center gap-1">
                <Checkbox checked={item.checked} onChange={() => toggle(gi, ii)} />
                <span className="text-[14px] text-[#2a2b30] leading-[20px]">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Modal shell ─────────────────────────────────────────────────────────────

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "tables",   label: "Tables"   },
  { id: "charts",   label: "Charts"   },
];

interface Props {
  currentSelected: string[];
  onSave: (ids: string[]) => void;
  onClose: () => void;
}

export default function CustomizeDashboardModal({ currentSelected, onSave, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  // Local copy of selection — only committed on "Save Changes"
  const [selected, setSelected] = useState<string[]>(currentSelected);

  const handleSave = () => {
    onSave(selected);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col w-full max-w-[970px] max-h-[85vh] bg-white rounded-[8px] border border-[#dadce0] shadow-[0px_4px_10px_rgba(0,0,0,0.1)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex flex-col gap-4 px-6 pt-6 bg-white border-b border-[#dadce0] shadow-[0px_2px_8px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between">
            <h2 className="text-[24px] font-bold text-[#2a2b30]"
              style={{ fontFamily: "var(--font-hn-telus-display)" }}>
              Customize Dashboard
            </h2>
            <button onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#565a5f] hover:bg-[#eef0f2] transition-colors">
              <CloseIcon />
            </button>
          </div>
          <div className="flex gap-2">
            {TABS.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-[14px] font-medium transition-colors ${
                  activeTab === tab.id
                    ? "text-[#65299e] border-b-[3px] border-[#65299e] -mb-px"
                    : "text-[#81878c] hover:text-[#2a2b30]"
                }`}
                style={{ fontFamily: "var(--font-hn-telus-display)" }}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === "overview" && <OverviewTab selected={selected} setSelected={setSelected} />}
          {activeTab === "tables"   && <TablesTab />}
          {activeTab === "charts"   && <ChartsTab />}
        </div>

        {/* Footer */}
        <div className="shrink-0 flex justify-end items-center gap-2 px-6 py-5 bg-white border-t border-[#dadce0] shadow-[0px_-2px_8px_rgba(16,16,16,0.08)]">
          <button onClick={onClose}
            className="min-w-[80px] px-7 py-2 rounded-full text-[16px] font-medium text-[#65299e] hover:bg-[#f8f0ff] transition-colors">
            Cancel
          </button>
          <button onClick={handleSave}
            className="min-w-[80px] px-7 py-2 rounded-full text-[16px] font-medium text-white bg-[#65299e] hover:bg-[#4f1f7e] transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
