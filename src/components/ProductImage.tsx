import { useState } from "react";
import type { Category } from "../types";
import { CATEGORY_STYLE } from "../data/categoryStyle";

interface ProductImageProps {
  src: string;
  alt: string;
  category: Category;
  className?: string;
  large?: boolean;
}

export default function ProductImage({
  src,
  alt,
  category,
  className = "",
  large = false,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);
  const style = CATEGORY_STYLE[category];

  // If the photo file is missing, show a friendly category icon instead of a broken image.
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center ${style.bg} ${className}`}>
        <span className={large ? "text-9xl" : "text-6xl"} aria-hidden="true">
          {style.emoji}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
