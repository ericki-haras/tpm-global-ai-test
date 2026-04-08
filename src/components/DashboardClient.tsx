"use client";

import { useState } from "react";
import { CARD_REGISTRY, DEFAULT_SELECTED_IDS } from "@/lib/dashboardCards";
import OverviewSection from "@/components/OverviewSection";
import CustomizeDashboardButton from "@/components/CustomizeDashboardButton";

export default function DashboardClient() {
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_SELECTED_IDS);

  const selectedCards = selectedIds
    .map(id => CARD_REGISTRY[id])
    .filter(Boolean);

  return (
    <>
      {/* Overview section — pulls up to straddle the hero boundary */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 -mt-[230px]">
        <OverviewSection
          cards={selectedCards}
          customizeButton={
            <CustomizeDashboardButton
              selectedIds={selectedIds}
              onSave={setSelectedIds}
            />
          }
        />
      </div>
    </>
  );
}
