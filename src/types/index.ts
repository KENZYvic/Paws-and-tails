// The six product categories. "as const" lets TypeScript turn the list into a union type.
export const CATEGORIES = [
  "Dog Food",
  "Cat Food",
  "Pet Toys",
  "Pet Accessories",
  "Grooming Products",
  "Pet Cages",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  image: string;
  description: string;
  inStock: boolean;
  featured?: boolean;
  bestSeller?: boolean;
}

// A cart item is a product plus how many the customer wants.
export interface CartItem extends Product {
  quantity: number;
}

export interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  state: string;
  instructions: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export type SortOption = "default" | "price-asc" | "price-desc";
