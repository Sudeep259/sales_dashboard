"use client";

import { StatCardProps } from "@/types";

export function StatCard({ label, value, change, positive, icon, delay = 0 }: StatCardProps) {
  return (
    <div
      className="animate-fade-up relative overflow-hidden rounded-xl border border-[#1E1E2E] bg-[#16161F] p-6 transition-all duration-300 hover:border-[#2E2E4E] hover:bg-[#1A1A26]"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Subtle top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C8FF00]/20 to-transparent" />

      <div className="mb-4 flex items-start justify-between">
        <span className="text-2xl">{icon}</span>
        <span
          className={`font-mono text-xs font-medium px-2 py-1 rounded-full ${
            positive
              ? "bg-[#C8FF00]/10 text-[#C8FF00]"
              : "bg-[#FF6B35]/10 text-[#FF6B35]"
          }`}
        >
          {change}
        </span>
      </div>

      <p className="font-display text-3xl font-bold text-[#E8E8F0]">{value}</p>
      <p className="mt-1 text-sm text-[#8888AA]">{label}</p>
    </div>
  );
}
