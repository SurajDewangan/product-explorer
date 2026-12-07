export default function EmptyState({ onClear }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-2xl text-brand-600">
        ◌
      </span>
      <h2 className="mt-4 text-lg font-bold text-ink">No products found</h2>
      <p className="mt-2 text-sm text-muted">
        Try another search or choose a different category.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 text-sm font-semibold text-brand-600 hover:text-brand-700"
      >
        Clear filters
      </button>
    </div>
  );
}
