"use client";

import { ActiveYear } from "@/types";

interface YearSelectorProps {
  activeYear: ActiveYear;
  onChange: (year: ActiveYear) => void;
}

const years: ActiveYear[] = [2022, 2023, 2024];

export function YearSelector({ activeYear, onChange }: YearSelectorProps) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-[#1E1E2E] bg-[#16161F] p-1">
      {years.map((year) => (
        <button
          key={year}
          onClick={() => onChange(year)}
          className={`font-display rounded-lg px-5 py-2 text-sm font-semibold transition-all duration-200 ${
            activeYear === year
              ? "bg-[#C8FF00] text-[#0A0A0F] shadow-lg shadow-[#C8FF00]/20"
              : "text-[#8888AA] hover:text-[#E8E8F0]"
          }`}
        >
          {year}
        </button>
      ))}
    </div>
  );
}
