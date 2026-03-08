"use client";

import { useState } from "react";

interface FilterInputProps {
  threshold: number;
  onChange: (value: number) => void;
}

export function FilterInput({ threshold, onChange }: FilterInputProps) {
  const [inputVal, setInputVal] = useState(String(threshold));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputVal(e.target.value);
    const num = Number(e.target.value);
    if (!isNaN(num) && num >= 0) onChange(num);
  };

  return (
    <div className="flex items-center gap-2 rounded-lg border border-[#1E1E2E] bg-[#111118] px-3 py-1.5">
      <span className="text-[#4A4A6A] text-xs font-display">Min Revenue</span>
      <span className="text-[#2E2E4E]">|</span>
      <span className="text-[#8888AA] text-xs font-mono">$</span>
      <input
        type="number"
        value={inputVal}
        onChange={handleChange}
        min={0}
        step={10000}
        className="w-24 bg-transparent text-xs font-mono text-[#C8FF00] outline-none placeholder:text-[#4A4A6A]"
        placeholder="0"
      />
    </div>
  );
}
