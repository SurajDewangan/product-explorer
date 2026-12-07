export default function LoadingState({ label = "Loading products..." }) {
  return (
    <div
      className="grid min-h-64 place-items-center rounded-3xl border border-slate-200 bg-white"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4 text-sm font-medium text-muted">
        <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-brand-100 border-t-brand-500" />
        {label}
      </div>
    </div>
  );
}
