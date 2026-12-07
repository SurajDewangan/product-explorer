import { Link, NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItemCount,
  setIsCartOpen,
} from "../store/cartSlice.js";

export default function Header() {
  const dispatch = useDispatch();
  const itemCount = useSelector(selectCartItemCount);

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur-xl">
      <div className="page-shell flex h-[72px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3" aria-label="Product Explorer home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-lime">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="m4.5 7.7 7.5 4.4 7.5-4.4M12 12v8.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-[16px] font-black tracking-tight text-ink">
            Suraj<span className="text-ink/40">Mart</span><span className="ml-1 text-lime-700">.</span>
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-5" aria-label="Main navigation">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hidden rounded-full px-4 py-2 text-sm font-bold transition sm:block ${
                isActive
                  ? "text-ink"
                  : "text-ink/50 hover:text-ink"
              }`
            }
          >
            Discover
          </NavLink>
          <button
            type="button"
            onClick={() => dispatch(setIsCartOpen(true))}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white transition hover:bg-ink/80"
            aria-label={`Open shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
              <path d="M3.5 4.5h2l2.2 11.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 9H7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="20" r="1" fill="currentColor" />
              <circle cx="18" cy="20" r="1" fill="currentColor" />
            </svg>
            <span>Bag</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 text-[11px] font-black text-ink bg-white">
              {itemCount}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
