"use client";

import { CATEGORIES, CATEGORY_EMOJI, type Category } from "@/lib/products";

interface CategorySelectorProps {
  selected: Category | null;
  onChange: (category: Category | null) => void;
}

export default function CategorySelector({
  selected,
  onChange,
}: CategorySelectorProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(selected === cat ? null : cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            selected === cat
              ? "bg-purple-500 text-white shadow-lg shadow-purple-200 scale-105"
              : "bg-white/70 text-gray-600 hover:bg-purple-100 border border-purple-100"
          }`}
        >
          {CATEGORY_EMOJI[cat]} {cat}
        </button>
      ))}
    </div>
  );
}
