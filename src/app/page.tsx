import NavBar from "@/components/NavBar";
import DashboardClient from "@/components/DashboardClient";
import PromotionsSection from "@/components/PromotionsSection";
import SettlementsSection from "@/components/SettlementsSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Purple hero — nav + welcome header only; cards overlap the bottom edge */}
      <div
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(to bottom, #65299e 0%, #4b286d 100%)" }}
      >
        {/* Subtle wave line pattern (screen blend, 15% opacity) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "url('/hero-pattern.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "screen",
            opacity: 0.15,
          }}
          aria-hidden
        />

        <div className="relative max-w-[1440px] mx-auto">
          <NavBar />
        </div>

        {/* Welcome header — hero ends ~240px below this, letting cards straddle the boundary */}
        <div className="relative max-w-[1440px] mx-auto px-6 pt-6 pb-[260px]">
          <div className="flex items-start justify-between">
            <div>
              <h1
                className="text-white text-[36px] font-bold leading-tight"
                style={{ fontFamily: "var(--font-hn-telus-display)" }}
              >
                Welcome back, Jane
              </h1>
              <p className="text-white/90 text-[14px] mt-2 max-w-[566px] leading-[20px]">
                <strong>This page is tailored to your role and preferences.</strong>{" "}
                Your filters and customizations are saved, so you can continue where you left off when you log in again.
              </p>
            </div>
            <div
              className="flex gap-6 text-white text-right mt-1 backdrop-blur-sm bg-white/5 px-4 py-2 rounded"
              style={{ fontFamily: "var(--font-hn-telus-micro)" }}
            >
              <div>
                <p className="text-[10px] opacity-75">Last Loaded (Sell-Out)</p>
                <p className="text-[12px] font-medium">2024-03-31</p>
              </div>
              <div>
                <p className="text-[10px] opacity-75">Last Loaded (Sell In)</p>
                <p className="text-[12px] font-medium">2024-03-31</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview section + Customize button (client — holds selected card state) */}
      <DashboardClient />

      {/* Main content — Promotions + Settlements */}
      <div className="max-w-[1440px] mx-auto px-6 py-8 flex flex-col gap-6">
        <PromotionsSection />
        <SettlementsSection />
      </div>
    </div>
  );
}
