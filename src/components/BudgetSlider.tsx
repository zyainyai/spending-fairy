"use client";

import { formatPrice } from "@/lib/products";

interface BudgetSliderProps {
  value: number;
  onChange: (value: number) => void;
}

const STEPS = [5000, 10000, 20000, 30000, 50000, 70000, 100000];

export default function BudgetSlider({ value, onChange }: BudgetSliderProps) {
  const stepIndex = STEPS.findIndex((s) => s >= value);
  const currentIndex = stepIndex === -1 ? STEPS.length - 1 : stepIndex;

  return (
    <div className="w-full space-y-3">
      <div className="text-center">
        <span className="text-3xl font-bold text-purple-600">
          {formatPrice(value)}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={STEPS.length - 1}
        value={currentIndex}
        onChange={(e) => onChange(STEPS[Number(e.target.value)])}
        className="w-full h-3 rounded-full appearance-none cursor-pointer slider-purple"
      />
      <div className="flex justify-between text-xs text-gray-400 px-1">
        <span>5천원</span>
        <span>1만원</span>
        <span>3만원</span>
        <span>5만원</span>
        <span>10만원</span>
      </div>
    </div>
  );
}
