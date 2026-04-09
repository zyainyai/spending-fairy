import { type Product, formatPrice, CATEGORY_EMOJI } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

function StarRating({ score }: { score: number }) {
  const full = Math.floor(score);
  const hasHalf = score - full >= 0.3;
  return (
    <span className="text-yellow-400 text-sm tracking-tight">
      {"★".repeat(full)}
      {hasHalf && "☆"}
      <span className="text-gray-300 ml-1 text-xs font-medium">{score.toFixed(1)}</span>
    </span>
  );
}

export default function ProductCard({ product, featured }: ProductCardProps) {
  return (
    <div
      className={`rounded-2xl bg-white/80 backdrop-blur border border-purple-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
        featured ? "shadow-xl ring-2 ring-purple-300" : "shadow-md"
      }`}
    >
      {/* Image placeholder */}
      <div
        className={`w-full bg-gradient-to-br from-purple-100 to-pink-50 flex items-center justify-center ${
          featured ? "h-52" : "h-40"
        }`}
      >
        <span className={featured ? "text-7xl" : "text-5xl"}>
          {CATEGORY_EMOJI[product.category]}
        </span>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={`font-bold text-gray-800 leading-tight ${
              featured ? "text-lg" : "text-base"
            }`}
          >
            {product.name}
          </h3>
        </div>

        <p className="text-sm text-gray-500">{product.description}</p>

        <div className="flex items-center justify-between pt-1">
          <StarRating score={product.score} />
          <span className="text-lg font-bold text-purple-600">
            {formatPrice(product.price)}
          </span>
        </div>

        <a
          href={product.purchaseUrl}
          className={`block w-full text-center py-2.5 rounded-xl font-semibold transition-all duration-200 ${
            featured
              ? "bg-purple-500 text-white hover:bg-purple-600 shadow-lg shadow-purple-200"
              : "bg-purple-50 text-purple-600 hover:bg-purple-100"
          }`}
        >
          {featured ? "지금 바로 구매하기 🛒" : "지금 구매하기 →"}
        </a>
      </div>
    </div>
  );
}
