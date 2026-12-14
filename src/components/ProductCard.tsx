import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ShoppingCart } from "lucide-react";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import ProductImage from "./ProductImage";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/10 transition hover:shadow-lg">
      <Link to={`/shop/${product.id}`} aria-label={`View ${product.name}`}>
        <ProductImage
          src={product.image}
          alt={product.name}
          category={product.category}
          className="h-48 w-full"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm text-brand">{product.category}</p>
        <Link
          to={`/shop/${product.id}`}
          className="font-display text-lg font-semibold leading-snug hover:text-brand"
        >
          {product.name}
        </Link>
        <p className={`mt-1 text-sm ${product.inStock ? "text-brand" : "text-coral"}`}>
          {product.inStock ? "In stock" : "Out of stock"}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="font-display text-xl font-semibold">{formatPrice(product.price)}</span>
          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-95 disabled:cursor-not-allowed disabled:bg-ink/20"
          >
            {added ? <Check size={16} /> : <ShoppingCart size={16} />}
            {added ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
