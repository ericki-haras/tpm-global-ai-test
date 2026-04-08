import Link from "next/link";

const navItems = ["Demand Planning", "Sales Planning", "Reports", "Admin"];

interface NavBarProps {
  variant?: "hero" | "light";
}

export default function NavBar({ variant = "hero" }: NavBarProps) {
  const isLight = variant === "light";

  return (
    <nav
      className={`px-6 flex items-center justify-between h-16 ${
        isLight
          ? "bg-[#fafafa] border-b border-[#dadce0] shadow-[0px_2px_5px_0px_rgba(0,0,0,0.25)]"
          : "border-b border-white/30"
      }`}
    >
      {/* Logo */}
      <Link
        href="/"
        className={`text-[26px] leading-none select-none transition-opacity hover:opacity-80 ${
          isLight ? "text-[#65299e]" : "text-white"
        }`}
        style={{ fontFamily: "var(--font-hn-telus)" }}
      >
        TPM Global
      </Link>

      {/* Nav items */}
      <div className="flex items-center gap-1">
        {navItems.map((item) => (
          <button
            key={item}
            className={`flex items-center gap-1 text-[16px] font-medium px-3 py-3 rounded transition-colors ${
              isLight
                ? "text-[#2a2b30] hover:bg-black/5"
                : "text-white hover:bg-white/10"
            }`}
            style={{ fontFamily: "var(--font-hn-telus)" }}
          >
            {item}
            <ChevronDown isLight={isLight} />
          </button>
        ))}
      </div>

      {/* Profile avatar */}
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center ${
          isLight
            ? "bg-[#65299e]"
            : "bg-white/20 border border-white/40"
        }`}
      >
        <span className="text-white text-[14px] font-medium select-none">JD</span>
      </div>
    </nav>
  );
}

function ChevronDown({ isLight }: { isLight: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={isLight ? "#2a2b30" : "currentColor"}
      strokeWidth="2.5"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
