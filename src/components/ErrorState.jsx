export default function ErrorState({ message, onRetry }) {
  return (
    <div
      className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-10 text-center"
      role="alert"
    >
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white text-xl text-rose-500 shadow-sm">
        !
      </span>
      <h2 className="mt-4 text-lg font-bold text-ink">Something went wrong</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        {message}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
        >
          Try again
        </button>
      )}
    </div>
  );
}
