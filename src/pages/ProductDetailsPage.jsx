import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import { getProductById } from "../services/productApi.js";
import { useDispatch } from "react-redux";
import { addToCart, setIsCartOpen } from "../store/cartSlice.js";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(price);
}

export default function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setLoading(true);
      setError("");
      setProduct(null);

      try {
        const data = await getProductById(id, { signal: controller.signal });
        setProduct(data);
      } catch (requestError) {
        if (requestError.code !== "ERR_CANCELED") {
          setError(
            requestError.response?.data?.message ||
              requestError.message ||
              "Could not load this product. Please try again.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [id, retry]);

  return (
    <section className="page-shell min-h-[65vh] py-8 sm:py-12">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-ink/55 transition hover:text-ink"
      >
        <span aria-hidden="true">←</span> Back to products
      </Link>

      {loading ? (
        <LoadingState label="Loading product details..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => setRetry((value) => value + 1)} />
      ) : product ? (
        <article className="grid overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-card lg:grid-cols-2">
          <div className="product-image grid min-h-[320px] place-items-center p-8 sm:min-h-[480px]">
            <img
              src={product.images?.[0] || product.thumbnail}
              alt={product.title}
              className="max-h-[440px] w-full object-contain"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <span className="eyebrow w-fit rounded-full bg-lime px-3 py-2 text-ink">
              {product.category.replaceAll("-", " ")}
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.12em] text-ink/45">
              {product.brand || "Featured product"} <span className="mx-1 text-lime-700">/</span> ★ {product.rating?.toFixed(1) ?? "New"}
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              {product.title}
            </h1>
            <p className="mt-5 text-base leading-7 text-ink/60">
              {product.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-black tracking-tight text-ink">
                {formatPrice(product.price)}
              </span>
              {product.discountPercentage > 0 && (
                <span className="rounded-full bg-lime px-3 py-1.5 text-xs font-bold text-ink">
                  {product.discountPercentage.toFixed(1)}% off
                </span>
              )}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 border-y border-ink/10 py-5 text-sm">
              <div>
                <p className="text-ink/45">Availability</p>
                <p className="mt-1 font-semibold text-ink">{product.availabilityStatus || "In stock"}</p>
              </div>
              <div>
                <p className="text-ink/45">Stock</p>
                <p className="mt-1 font-semibold text-ink">{product.stock ?? "Check availability"}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                dispatch(addToCart(product));
                dispatch(setIsCartOpen(true));
              }}
              disabled={product.stock === 0}
              className="mt-7 inline-flex w-fit items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-bold text-white transition hover:bg-lime hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
            >
              {product.stock === 0 ? "Sold out" : "Add to bag"}
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </article>
      ) : null}
    </section>
  );
}
