import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem as CartItemType } from "../types";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import ProductImage from "./ProductImage";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  return (
    <li className="flex flex-col gap-4 rounded-2xl bg-white p-4 ring-1 ring-ink/10 sm:flex-row sm:items-center">
      <ProductImage
        src={item.image}
        alt={item.name}
        category={item.category}
        className="h-24 w-24 shrink-0 rounded-xl"
      />

      <div className="flex-1">
        <Link to={`/shop/${item.id}`} className="font-display text-lg font-semibold hover:text-brand">
          {item.name}
        </Link>
        <p className="text-sm text-ink/70">{item.category}</p>
        <p className="text-sm">{formatPrice(item.price)} each</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => decreaseQuantity(item.id)}
          disabled={item.quantity <= 1}
          aria-label={`Decrease quantity of ${item.name}`}
          className="rounded-full p-2 ring-1 ring-ink/20 transition hover:bg-sun-soft disabled:opacity-40"
        >
          <Minus size={16} />
        </button>
        <span className="w-8 text-center font-semibold" aria-live="polite">
          {item.quantity}
        </span>
        <button
          onClick={() => increaseQuantity(item.id)}
          aria-label={`Increase quantity of ${item.name}`}
          className="rounded-full p-2 ring-1 ring-ink/20 transition hover:bg-sun-soft"
        >
          <Plus size={16} />
        </button>
      </div>

      <p className="font-display text-xl font-semibold sm:w-32 sm:text-right">
        {formatPrice(item.price * item.quantity)}
      </p>

      <button
        onClick={() => removeFromCart(item.id)}
        aria-label={`Remove ${item.name} from cart`}
        className="self-start rounded-full p-2 text-coral transition hover:bg-coral/10 sm:self-center"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
}
