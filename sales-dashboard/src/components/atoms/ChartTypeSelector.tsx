"use client";

import { ChartType } from "@/types";

interface ChartTypeSelectorProps {
  active: ChartType;
  onChange: (type: ChartType) => void;
}

const types: { value: ChartType; label: string; icon: string }[] = [
  { value: "bar", label: "Bar", icon: "▐" },
  { value: "line", label: "Line", icon: "∿" },
  { value: "area", label: "Area", icon: "◭" },
];

export function ChartTypeSelector({ active, onChange }: ChartTypeSelectorProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-[#1E1E2E] bg-[#111118] p-1">
      {types.map(({ value, label, icon }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium font-display transition-all duration-200 ${
            active === value
              ? "bg-[#1E1E2E] text-[#C8FF00]"
              : "text-[#4A4A6A] hover:text-[#8888AA]"
          }`}
        >
          <span>{icon}</span>
          {label}
        </button>
      ))}
    </div>
  );
}
