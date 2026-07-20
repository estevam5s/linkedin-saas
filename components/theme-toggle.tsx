"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className={`w-9 h-9 rounded-lg border border-dotted border-[#2a2a2f] ${className}`} />;
  }

  const current = resolvedTheme || theme;
  const isDark = current === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Mudar tema"
      className={`border border-dotted border-[#2a2a2f] dark:border-[#2a2a2f] light:border-[#e0e0e8] rounded-xl p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3a3a3f] dark:hover:border-[#3a3a3f] light:hover:border-[#5a5a5f] ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-white/40 dark:text-white/40 light:text-black/60" strokeWidth={1.5} />
      ) : (
        <Moon className="w-4 h-4 text-black/60" strokeWidth={1.5} />
      )}
    </button>
  );
}
