import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sun-soft text-brand">
          <ShoppingBag size={36} />
        </span>
        <h1 className="mt-6 text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-3 text-ink/80">Add food, toys or accessories to start your order.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-dark"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-4xl font-bold">Your cart</h1>
        <button onClick={clearCart} className="font-medium text-coral hover:underline">
          Empty cart
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <ul className="space-y-4">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>

        <aside className="h-fit rounded-2xl bg-white p-6 ring-1 ring-ink/10 lg:sticky lg:top-24">
          <h2 className="text-xl font-semibold">Order summary</h2>
          <dl className="mt-4 space-y-3">
            <div className="flex justify-between">
              <dt>Items</dt>
              <dd className="font-medium">{totalItems}</dd>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-3 text-lg">
              <dt className="font-semibold">Total</dt>
              <dd className="font-display text-2xl font-semibold">{formatPrice(totalPrice)}</dd>
            </div>
          </dl>
          <Link
            to="/checkout"
            className="mt-6 block rounded-full bg-brand px-6 py-3 text-center font-semibold text-white transition hover:bg-brand-dark active:scale-95"
          >
            Proceed to checkout
          </Link>
          <Link
            to="/shop"
            className="mt-3 block rounded-full px-6 py-3 text-center font-semibold ring-1 ring-ink/20 transition hover:bg-sun-soft"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
