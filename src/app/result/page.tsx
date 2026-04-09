"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import { getFilteredProducts, formatPrice, type Category } from "@/lib/products";

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const budget = Number(searchParams.get("budget")) || 20000;
  const category = searchParams.get("category") as Category | null;

  const filtered = getFilteredProducts(budget, category || undefined);
  const top = filtered.slice(0, 5);

  return (
    <div className="px-5 py-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-extrabold">추천 결과 🎁</h1>
        <p className="text-gray-500 text-sm">
          {formatPrice(budget)} 예산
          {category ? ` · ${category}` : ""} 기준으로 골라봤어요!
        </p>
      </div>

      {/* Product List */}
      {top.length > 0 ? (
        <div className="space-y-4">
          {top.map((product, i) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 space-y-3">
          <p className="text-5xl">🧚‍♀️</p>
          <p className="text-gray-500">
            이 예산으로는 추천할 상품이 없어요...
            <br />
            예산을 조금 올려볼까요?
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-3 pt-2">
        <button
          onClick={() => router.back()}
          className="w-full py-3.5 rounded-2xl bg-purple-500 text-white font-bold hover:bg-purple-600 transition shadow-lg shadow-purple-200 active:scale-[0.98]"
        >
          다시 골라줘 🔄
        </button>
        <button
          onClick={() => router.push("/")}
          className="w-full py-3 rounded-2xl bg-white/70 text-gray-500 font-medium border border-purple-100 hover:bg-purple-50 transition"
        >
          처음으로 돌아가기
        </button>
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-400 loading-dot" />
            <div className="w-3 h-3 rounded-full bg-purple-400 loading-dot" />
            <div className="w-3 h-3 rounded-full bg-purple-400 loading-dot" />
          </div>
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
