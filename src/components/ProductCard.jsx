import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice.js";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(price);
}

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    dispatch(addToCart(product));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="product-card group relative overflow-hidden rounded-[1.65rem] border border-ink/[0.08] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link
        to={`/products/${product.id}`}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-700"
        aria-label={`View ${product.title} details`}
      >
        <div className="product-image relative m-2 grid h-52 place-items-center overflow-hidden rounded-[1.3rem] sm:h-56">
          <span className="absolute left-3 top-3 z-10 rounded-full border border-white/60 bg-white/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/70 backdrop-blur">
            {product.category.replaceAll("-", " ")}
          </span>
          {product.discountPercentage > 10 && (
            <span className="absolute right-3 top-3 z-10 rounded-full bg-lime px-2.5 py-1.5 text-[10px] font-black text-ink">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
          <img
            src={product.thumbnail || product.images?.[0]}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-6 transition duration-500 group-hover:scale-110"
          />
        </div>
        <div className="px-4 pb-4 pt-2 sm:px-5 sm:pb-5">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-ink/55">
            <span className="text-lime-700" aria-hidden="true">★</span>
            <span>{product.rating?.toFixed(1) ?? "New"}</span>
            <span className="font-medium text-ink/35">/ {product.brand || "GOOD FIND"}</span>
          </div>
          <h2 className="line-clamp-1 min-h-6 text-[15px] font-bold tracking-tight text-ink">
            {product.title}
          </h2>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-lg font-black tracking-tight text-ink">
              {formatPrice(product.price)}
            </span>
            <span className="text-[11px] font-semibold text-ink/40">USD</span>
          </div>
        </div>
      </Link>
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={product.stock === 0}
        className="mx-4 mb-4 flex w-[calc(100%-2rem)] items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-xs font-bold text-white transition hover:bg-lime hover:text-black disabled:cursor-not-allowed disabled:opacity-50 sm:mx-5 sm:mb-5 sm:w-[calc(100%-2.5rem)]"
        aria-label={`Add ${product.title} to cart`}
      >
        {added ? "Added to bag ✓" : product.stock === 0 ? "Sold out" : "Add to bag"}
        {!added && product.stock !== 0 && <span aria-hidden="true">↗</span>}
      </button>
    </article>
  );
}
