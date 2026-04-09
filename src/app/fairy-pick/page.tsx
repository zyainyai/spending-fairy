"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, useCallback, Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import SparkleOverlay from "@/components/SparkleOverlay";
import BudgetPopup from "@/components/BudgetPopup";
import { getRandomProduct, type Product } from "@/lib/products";

function FairyPickContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const budgetParam = searchParams.get("budget");
  const [budget, setBudget] = useState<number | null>(
    budgetParam ? Number(budgetParam) : null
  );
  const [showPopup, setShowPopup] = useState(!budgetParam);
  const [loading, setLoading] = useState(false);
  const [sparkle, setSparkle] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);

  const pickProduct = useCallback(
    (b: number) => {
      setLoading(true);
      setSparkle(true);
      setProduct(null);

      setTimeout(() => {
        const picked = getRandomProduct(b);
        setProduct(picked);
        setLoading(false);
        setTimeout(() => setSparkle(false), 300);
      }, 800);
    },
    []
  );

  useEffect(() => {
    if (budget && !showPopup && !product && !loading) {
      pickProduct(budget);
    }
  }, [budget, showPopup, product, loading, pickProduct]);

  const handleBudgetConfirm = (b: number) => {
    setBudget(b);
    setShowPopup(false);
    pickProduct(b);
  };

  const handleReroll = () => {
    if (budget) pickProduct(budget);
  };

  return (
    <div className="px-5 py-8 min-h-screen flex flex-col">
      <SparkleOverlay active={sparkle} />

      {showPopup && (
        <BudgetPopup
          onConfirm={handleBudgetConfirm}
          onClose={() => router.push("/")}
        />
      )}

      {/* Header */}
      <div className="text-center space-y-1 mb-8">
        <h1 className="text-2xl font-extrabold">요정이 골라줬어요 🧚✨</h1>
        <p className="text-gray-500 text-sm">두 눈 감고 골라봤어요 ✨</p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="text-6xl animate-bounce">🧚</div>
          <p className="text-purple-500 font-medium animate-pulse">
            요정이 고르는 중...
          </p>
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-400 loading-dot" />
            <div className="w-3 h-3 rounded-full bg-purple-400 loading-dot" />
            <div className="w-3 h-3 rounded-full bg-purple-400 loading-dot" />
          </div>
        </div>
      )}

      {/* Result */}
      {!loading && product && (
        <div className="flex-1 flex flex-col">
          <div className="animate-bounce-in">
            <ProductCard product={product} featured />
          </div>

          <div className="space-y-3 mt-8">
            <button
              onClick={handleReroll}
              className="btn-shimmer w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white text-lg font-bold hover:opacity-90 transition-all shadow-xl shadow-purple-300 active:scale-[0.98]"
            >
              다른 거 골라줘 🔄✨
            </button>
            <button
              onClick={() => router.push("/")}
              className="w-full py-3 rounded-2xl bg-white/70 text-gray-500 font-medium border border-purple-100 hover:bg-purple-50 transition"
            >
              처음으로 돌아가기
            </button>
          </div>
        </div>
      )}

      {/* No product found */}
      {!loading && !product && !showPopup && (
        <div className="flex-1 flex flex-col items-center justify-center gap-3">
          <p className="text-5xl">🧚‍♀️</p>
          <p className="text-gray-500 text-center">
            이 예산으로는 골라줄 상품이 없어요...
            <br />
            예산을 조금 올려볼까요?
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-4 px-6 py-3 rounded-2xl bg-purple-500 text-white font-bold shadow-lg shadow-purple-200"
          >
            돌아가서 다시 설정하기
          </button>
        </div>
      )}
    </div>
  );
}

export default function FairyPickPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-6xl animate-bounce">🧚</div>
        </div>
      }
    >
      <FairyPickContent />
    </Suspense>
  );
}
