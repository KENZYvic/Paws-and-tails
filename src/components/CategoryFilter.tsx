import { CATEGORIES } from "../types";
import type { Category } from "../types";

interface CategoryFilterProps {
  selected: Category | "All";
  onChange: (category: Category | "All") => void;
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  const options: (Category | "All")[] = ["All", ...CATEGORIES];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          aria-pressed={selected === option}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            selected === option
              ? "bg-ink text-white"
              : "bg-white text-ink ring-1 ring-ink/20 hover:bg-sun-soft"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
