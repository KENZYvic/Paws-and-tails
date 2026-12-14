import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { products } from "../data/products";
import { CATEGORIES } from "../types";
import type { Category, SortOption } from "../types";
import CategoryFilter from "../components/CategoryFilter";
import ProductGrid from "../components/ProductGrid";

function isCategory(value: string | null): value is Category {
  return CATEGORIES.some((category) => category === value);
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("default");

  // The selected category lives in the URL (/shop?category=Pet%20Toys), so links from the home page work.
  const categoryParam = searchParams.get("category");
  const category: Category | "All" = isCategory(categoryParam) ? categoryParam : "All";

  const handleCategoryChange = (next: Category | "All") => {
    if (next === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: next });
    }
  };

  const clearFilters = () => {
    setSearch("");
    setSort("default");
    setSearchParams({});
  };

  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = products.filter(
      (product) =>
        (category === "All" || product.category === category) &&
        product.name.toLowerCase().includes(term),
    );
    if (sort === "price-asc") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [search, category, sort]);

  const hasFilters = search !== "" || category !== "All" || sort !== "default";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-bold">Shop</h1>
      <p className="mt-2 text-ink/80">Food, toys, accessories, grooming products and cages for your pets.</p>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-end">
        <div className="flex-1">
          <label htmlFor="search" className="mb-1 block text-sm font-medium">
            Search products
          </label>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/50" />
            <input
              id="search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by product name"
              className="w-full rounded-xl border border-ink/20 bg-white py-3 pl-11 pr-4 outline-none focus:border-brand"
            />
          </div>
        </div>
        <div>
          <label htmlFor="sort" className="mb-1 block text-sm font-medium">
            Sort by price
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            className="w-full rounded-xl border border-ink/20 bg-white px-4 py-3 outline-none focus:border-brand md:w-56"
          >
            <option value="default">Featured order</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <CategoryFilter selected={category} onChange={handleCategoryChange} />
      </div>

      <div className="mb-5 mt-8 flex items-center justify-between gap-4">
        <p className="text-ink/80" aria-live="polite">
          {visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}
          {category !== "All" && ` in ${category}`}
        </p>
        {hasFilters && (
          <button onClick={clearFilters} className="font-medium text-brand hover:underline">
            Clear filters
          </button>
        )}
      </div>

      <ProductGrid
        products={visibleProducts}
        emptyMessage="No products match your search. Try a different name or clear the filters."
      />
    </div>
  );
}
