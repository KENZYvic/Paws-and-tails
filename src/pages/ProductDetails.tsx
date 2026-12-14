import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import ProductImage from "../components/ProductImage";

const MAX_QUANTITY = 20;

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">We could not find that product</h1>
        <p className="mt-3 text-ink/80">It may have been removed, or the link may be wrong.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-dark"
        >
          Back to the shop
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link to="/shop" className="inline-flex items-center gap-2 font-medium text-brand hover:underline">
        <ArrowLeft size={18} /> Back to the shop
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <ProductImage
          src={product.image}
          alt={product.name}
          category={product.category}
          large
          className="h-80 w-full rounded-3xl md:h-[28rem]"
        />

        <div>
          <p className="text-brand">{product.category}</p>
          <h1 className="mt-1 text-4xl font-bold leading-tight">{product.name}</h1>
          <p className="mt-4 font-display text-3xl font-semibold">{formatPrice(product.price)}</p>

          <p
            className={`mt-3 inline-block rounded-full px-3 py-1 text-sm font-medium ${
              product.inStock ? "bg-brand/10 text-brand" : "bg-coral/10 text-coral"
            }`}
          >
            {product.inStock ? "In stock" : "Out of stock"}
          </p>

          <p className="mt-5 max-w-prose text-lg text-ink/90">{product.description}</p>

          {product.inStock ? (
            <div className="mt-8">
              <p className="mb-2 text-sm font-medium">Quantity</p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="rounded-full p-3 ring-1 ring-ink/20 transition hover:bg-sun-soft disabled:opacity-40"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-10 text-center text-xl font-semibold" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((current) => Math.min(MAX_QUANTITY, current + 1))}
                    disabled={quantity >= MAX_QUANTITY}
                    aria-label="Increase quantity"
                    className="rounded-full p-3 ring-1 ring-ink/20 transition hover:bg-sun-soft disabled:opacity-40"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-dark active:scale-95"
                >
                  <ShoppingCart size={20} /> Add to cart
                </button>
              </div>

              {added && (
                <p className="mt-4 flex flex-wrap items-center gap-2 text-brand" role="status">
                  <Check size={18} /> Added to your cart.
                  <Link to="/cart" className="font-semibold underline">
                    View cart
                  </Link>
                </p>
              )}
            </div>
          ) : (
            <p className="mt-8 text-ink/80">
              This product is out of stock right now.{" "}
              <Link to="/shop" className="font-semibold text-brand underline">
                Browse other products
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
