"use client";

import { useState } from "react";
import BudgetSlider from "./BudgetSlider";

interface BudgetPopupProps {
  onConfirm: (budget: number) => void;
  onClose: () => void;
}

export default function BudgetPopup({ onConfirm, onClose }: BudgetPopupProps) {
  const [budget, setBudget] = useState(20000);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-6 mx-4 w-full max-w-sm shadow-2xl space-y-5 animate-fade-in">
        <h3 className="text-xl font-bold text-center text-gray-800">
          얼마까지 괜찮아요? 💰
        </h3>
        <BudgetSlider value={budget} onChange={setBudget} />
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-500 font-medium hover:bg-gray-200 transition"
          >
            취소
          </button>
          <button
            onClick={() => onConfirm(budget)}
            className="flex-1 py-3 rounded-xl bg-purple-500 text-white font-semibold hover:bg-purple-600 transition shadow-lg shadow-purple-200"
          >
            확인 ✨
          </button>
        </div>
      </div>
    </div>
  );
}
