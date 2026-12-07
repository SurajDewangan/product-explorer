import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  selectCartItems,
  selectCartItemCount,
  selectCartSubtotal,
  selectIsCartOpen,
  setIsCartOpen,
  updateQuantity,
} from "../store/cartSlice.js";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(price);
}

export default function CartDrawer() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const itemCount = useSelector(selectCartItemCount);
  const subtotal = useSelector(selectCartSubtotal);
  const isCartOpen = useSelector(selectIsCartOpen);

  const closeCart = () => dispatch(setIsCartOpen(false));

  useEffect(() => {
    if (!isCartOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") dispatch(setIsCartOpen(false));
    }
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [dispatch, isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="presentation">
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-black/45 backdrop-blur-[2px]"
        onClick={closeCart}
        aria-label="Close shopping cart"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="relative flex h-full w-full max-w-md flex-col bg-paper shadow-2xl bg-white animate-drawer-in"
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <div>
            <p className="eyebrow">YOUR BAG</p>
            <h2 id="cart-title" className="mt-1 text-2xl font-black tracking-tight text-ink">
              Cart <span className="font-medium text-ink/45">({itemCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-xl text-ink transition hover:bg-ink hover:text-white"
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="grid flex-1 place-items-center px-8 text-center">
            <div>
              <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-lime text-3xl">
                ✳
              </span>
              <h3 className="mt-5 text-xl font-bold text-ink">Your bag is taking a breather.</h3>
              <p className="mt-2 text-sm leading-6 text-ink/60">
                Good things are out there. Add a find that feels like you.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-6 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-ink/80"
              >
                Keep exploring
              </button>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="grid grid-cols-[76px_1fr_auto] gap-3 rounded-2xl border border-ink/10 bg-white p-3"
                >
                  <Link
                    to={`/products/${product.id}`}
                    onClick={closeCart}
                    className="grid h-[76px] place-items-center rounded-xl bg-paper"
                  >
                    <img
                      src={product.thumbnail || product.images?.[0]}
                      alt=""
                      className="h-full w-full object-contain p-2"
                    />
                  </Link>
                  <div className="min-w-0 py-0.5">
                    <Link
                      to={`/products/${product.id}`}
                      onClick={closeCart}
                      className="line-clamp-1 text-sm font-bold text-ink hover:underline"
                    >
                      {product.title}
                    </Link>
                    <p className="mt-1 text-sm font-semibold text-ink/60">
                      {formatPrice(product.price)}
                    </p>
                    <div className="mt-2 inline-flex items-center gap-3 rounded-full bg-paper px-2 py-1">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              productId: product.id,
                              quantity: quantity - 1,
                            }),
                          )
                        }
                        className="grid h-5 w-5 place-items-center text-sm font-bold text-ink"
                        aria-label={`Decrease ${product.title} quantity`}
                      >
                        −
                      </button>
                      <span className="min-w-3 text-center text-xs font-bold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              productId: product.id,
                              quantity: quantity + 1,
                            }),
                          )
                        }
                        disabled={quantity >= (product.stock ?? Infinity)}
                        className="grid h-5 w-5 place-items-center text-sm font-bold text-ink disabled:opacity-30"
                        aria-label={`Increase ${product.title} quantity`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between py-0.5">
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(product.id))}
                      className="text-xs font-semibold text-ink/45 underline-offset-2 hover:text-red-600 hover:underline"
                      aria-label={`Remove ${product.title} from cart`}
                    >
                      Remove
                    </button>
                    <span className="text-sm font-bold text-ink">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-ink/10 bg-white px-6 py-5">
              <div className="flex items-center justify-between text-sm text-ink/60">
                <span>Subtotal</span>
                <span className="text-xl font-black tracking-tight text-ink">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink/45">Your picks stay saved in your bag on this device.</p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-lime px-5 py-4 text-sm font-black text-ink transition hover:bg-lime/80"
              >
                Keep exploring <span aria-hidden="true">↗</span>
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
