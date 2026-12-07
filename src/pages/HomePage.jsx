import { useEffect, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import { getCategories, getProducts } from "../services/productApi.js";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        const data = await getCategories({ signal: controller.signal });
        setCategories(data);
        setCategoryError("");
      } catch (requestError) {
        if (requestError.code !== "ERR_CANCELED") {
          setCategoryError("Categories could not be loaded. You can still search products.");
        }
      }
    }

    loadCategories();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const data = await getProducts({
          search,
          category,
          signal: controller.signal,
        });
        setProducts(data);
      } catch (requestError) {
        if (requestError.code !== "ERR_CANCELED") {
          setError(
            requestError.response?.data?.message ||
              requestError.message ||
              "Could not load products. Please check your connection and try again.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [search, category, retry]);

  function clearFilters() {
    setSearch("");
    setCategory("");
  }

  const selectedCategory = categories.find((item) => item.slug === category);

  return (
    <>

<section className="page-shell py-6 sm:py-2 mt-4">
  <div className="relative overflow-hidden rounded-[2rem] bg-[#f5f5f0]">

    <div className="grid min-h-[520px] items-center lg:grid-cols-2">

      {/* Left content */}
      <div className="relative z-10 px-7 py-10 sm:px-12 lg:px-16 lg:py-10">

        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#8a927b]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7c8274]">
            Thoughtfully curated
          </span>
        </div>

        <h1 className="mt-9 max-w-xl text-[clamp(3.5rem,6vw,5.8rem)] font-semibold leading-[0.98] tracking-[-0.07em] text-[#292d26]">
          Everyday things,
          <span className="mt-2 block font-serif font-normal italic text-[#879078]">
            a little better.
          </span>
        </h1>

        <p className="mt-7 max-w-[390px] text-sm leading-7 text-[#777c70] sm:text-base">
          Discover thoughtfully selected pieces that
          bring simplicity, style and a little joy to
          your everyday life.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href="#products"
            className="group inline-flex items-center gap-5 rounded-full bg-[#343b31] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#59644f]"
          >
            Explore collection
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>

          <span className="text-xs text-[#85897e]">
            Discover something special
          </span>
        </div>

        <div className="mt-14 flex items-center gap-8 border-t border-[#343b31]/10 pt-6">
          <div>
            <p className="font-serif text-2xl text-[#343b31]">01</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-[#92958b]">
              Carefully selected
            </p>
          </div>
          <div className="h-10 w-px bg-[#343b31]/15" />
          <div>
            <p className="font-serif text-2xl text-[#343b31]">Everyday</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-[#92958b]">
              Made for living
            </p>
          </div>
        </div>
      </div>

      {/* Right image */}
      <div className="relative min-h-[380px] p-4 sm:min-h-[500px] sm:p-7 lg:min-h-[600px] lg:p-8">

        <div className="group relative h-full min-h-[350px] overflow-hidden rounded-[1.5rem] bg-[#e5e4da] sm:min-h-[460px]">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=85"
            alt="Curated lifestyle collection"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between sm:bottom-8 sm:left-8 sm:right-8">
            <div className="text-white">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">
                The good edit
              </p>
              <p className="mt-2 font-serif text-2xl italic sm:text-3xl">
                Made for your everyday.
              </p>
            </div>

            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-xl text-[#343b31] transition-transform duration-300 hover:rotate-45">
              ↗
            </span>
          </div>
        </div>

        {/* Small image label */}
        <span className="absolute right-10 top-10 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#343b31] backdrop-blur-md sm:right-14 sm:top-14">
          Edition No. 01
        </span>

      </div>
    </div>
  </div>
</section>


   
      {/* <section className="page-shell py-5 sm:py-8">
        <div className="hero-panel relative grid min-h-[430px] overflow-hidden rounded-[2rem] text-white lg:min-h-[490px] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 flex flex-col items-start justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
            <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-white/80">
              <span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_14px_#d4f568]" />
              The considered edit · No. 01
            </span>
            <h1 className="mt-7 max-w-2xl text-[clamp(3.2rem,7vw,6.3rem)] font-black leading-[0.88] tracking-[-0.075em]">
              Good things
              <span className="mt-2 block text-lime">find you.</span>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-6 text-white/65 sm:text-base sm:leading-7">
              Thoughtful finds for your everyday. Less scrolling, more
              “that’s exactly it.”
            </p>
            <a
              href="#products"
              className="mt-8 inline-flex items-center gap-4 rounded-full bg-lime px-5 py-3.5 text-sm font-black text-ink transition hover:scale-[1.03] bg-white hover:bg-white"
            >
              Explore the edit
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-white" aria-hidden="true">↓</span>
            </a>
            <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
              Find a little something. Feel a lot.
            </p>
          </div>

          <div className="hero-photo relative min-h-[260px] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[49%]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#1b1e19]/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#1b1e19]/30 lg:via-transparent lg:to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
              <div>
                <p className="eyebrow text-white/70">A slower kind of shopping</p>
                <p className="mt-1 text-lg font-bold tracking-tight text-white sm:text-xl">
                  Curated for the curious.
                </p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-xl text-ink">↗</span>
            </div>
            <span className="absolute right-6 top-6 rounded-full border border-white/30 bg-black/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur">
              The good edit
            </span>
          </div>
        </div>
      </section> */}

      <section id="products" className="page-shell scroll-mt-24 py-10 sm:py-16">
        <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-lime-700">THE GOOD EDIT · 01</p>
            <h2 className="mt-2 text-3xl font-black tracking-[-0.045em] text-ink sm:text-4xl">
              Find your kind of good.
            </h2>
            <p className="mt-2 text-sm text-ink/55">
              {selectedCategory?.name || "Browse the latest picks"}
              {!loading && !error && (
                <span> · {products.length} {products.length === 1 ? "item" : "items"}</span>
              )}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-[minmax(230px,1fr)_220px] lg:w-[520px]">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/35"
                aria-hidden="true"
              >
                <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
                <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                className="h-12 w-full rounded-full border border-ink/10 bg-white pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-lime-700 focus:ring-4 focus:ring-lime/40"
              />
            </label>

            <label className="relative block">
              <span className="sr-only">Filter by category</span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-12 w-full appearance-none rounded-full border border-ink/10 bg-white px-4 pr-10 text-sm font-bold capitalize text-ink outline-none transition focus:border-lime-700 focus:ring-4 focus:ring-lime/40"
              >
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45"
                aria-hidden="true"
              >
                <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </label>
          </div>
        </div>

        {categoryError && (
          <p className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800" role="status">
            {categoryError}
          </p>
        )}

        {loading ? (
          <LoadingState label="Finding products for you..." />
        ) : error ? (
          <ErrorState message={error} onRetry={() => setRetry((value) => value + 1)} />
        ) : products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <EmptyState onClear={clearFilters} />
        )}
      </section>
    </>
  );
}
