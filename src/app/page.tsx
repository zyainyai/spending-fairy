"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BudgetSlider from "@/components/BudgetSlider";
import CategorySelector from "@/components/CategorySelector";
import type { Category } from "@/lib/products";

export default function HomePage() {
  const router = useRouter();
  const [budget, setBudget] = useState(20000);
  const [category, setCategory] = useState<Category | null>(null);

  const handleRecommend = () => {
    const params = new URLSearchParams({ budget: String(budget) });
    if (category) params.set("category", category);
    router.push(`/result?${params.toString()}`);
  };

  const handleFairyPick = () => {
    router.push(`/fairy-pick?budget=${budget}`);
  };

  return (
    <div className="px-5 py-10 space-y-8 animate-fade-in">
      {/* Hero */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight">
          소비요정 <span className="inline-block animate-bounce">🧚</span>
        </h1>
        <p className="text-gray-500 text-base">
          예산 안에서 가장 만족스러운 소비를 도와줄게요!
        </p>
      </div>

      {/* Budget */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-gray-700">
          💰 얼마 쓸 수 있어요?
        </h2>
        <div className="bg-white/60 backdrop-blur rounded-2xl p-5 border border-purple-100 shadow-sm">
          <BudgetSlider value={budget} onChange={setBudget} />
        </div>
      </section>

      {/* Category */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-gray-700">
          🛍️ 어떤 게 필요해요?
        </h2>
        <CategorySelector selected={category} onChange={setCategory} />
      </section>

      {/* CTA Buttons */}
      <div className="space-y-3 pt-2">
        <button
          onClick={handleRecommend}
          className="w-full py-4 rounded-2xl bg-purple-500 text-white text-lg font-bold hover:bg-purple-600 transition-all duration-200 shadow-lg shadow-purple-200 active:scale-[0.98]"
        >
          요정에게 물어보기 🔮
        </button>

        <button
          onClick={handleFairyPick}
          className="btn-shimmer w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white text-lg font-bold hover:opacity-90 transition-all duration-200 shadow-xl shadow-purple-300 active:scale-[0.98] animate-pulse-glow"
        >
          요정이 골라줘 🧚✨
        </button>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-gray-300 pt-4">
        소비요정은 더 나은 소비를 응원합니다 🌟
      </p>
    </div>
  );
}
