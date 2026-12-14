import { Link } from "react-router-dom";
import { ShieldCheck, Star, Truck, Heart } from "lucide-react";
import { products } from "../data/products";
import { CATEGORY_STYLE } from "../data/categoryStyle";
import { CATEGORIES } from "../types";
import ProductGrid from "../components/ProductGrid";

const featuredProducts = products.filter((product) => product.featured).slice(0, 4);
const bestSellers = products.filter((product) => product.bestSeller).slice(0, 4);

const testimonials = [
  {
    name: "Amaka O.",
    pet: "Owner of Biscuit, a Labrador",
    text: "The dog food arrived the next day and Biscuit finished the bag in record time. Easy to order and easy to pay.",
  },
  {
    name: "Tunde A.",
    pet: "Owner of two cats",
    text: "I found the wet food my cats actually eat. The product pages tell you exactly what you are getting.",
  },
  {
    name: "Ngozi E.",
    pet: "Owner of a rabbit and a puppy",
    text: "One shop for the cage, the toys and the grooming brush. Delivery was quick and everything was well packed.",
  },
];

const reasons = [
  { icon: Truck, title: "Delivery to your door", text: "Order online and we bring it to you." },
  { icon: ShieldCheck, title: "Trusted products", text: "Food and care items chosen for safety and quality." },
  { icon: Heart, title: "Made for pet lovers", text: "Run by people who share their homes with pets." },
];

export default function Home() {
  return (
    <>
      <section className="bg-brand text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Everything your pet needs, delivered to your door
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/90">
              Food, toys, grooming products and cosy places to sleep for dogs, cats and small pets.
              Choose what you need and we will bring it to you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="rounded-full bg-sun px-7 py-3 font-semibold text-ink transition hover:bg-white active:scale-95"
              >
                Shop now
              </Link>
              <Link
                to="/about"
                className="rounded-full px-7 py-3 font-semibold ring-2 ring-white/60 transition hover:bg-white/10"
              >
                About us
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto flex h-64 w-64 items-center justify-center rounded-full bg-sun text-8xl sm:h-80 sm:w-80 sm:text-9xl"
          >
            <span className="-mr-3">🐕</span>
            <span className="-ml-3 mt-10">🐈</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14">
        <h2 className="text-3xl font-semibold">Shop by category</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/shop?category=${encodeURIComponent(category)}`}
              className="flex flex-col items-center gap-3 rounded-2xl bg-white p-5 text-center ring-1 ring-ink/10 transition hover:-translate-y-1 hover:shadow-md"
            >
              <span
                className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl ${CATEGORY_STYLE[category].bg}`}
                aria-hidden="true"
              >
                {CATEGORY_STYLE[category].emoji}
              </span>
              <span className="font-medium">{category}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold">Featured products</h2>
          <Link to="/shop" className="font-medium text-brand hover:underline">
            See all products
          </Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14">
        <h2 className="mb-6 text-3xl font-semibold">Best-selling products</h2>
        <ProductGrid products={bestSellers} />
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-4">
        <div className="grid gap-6 rounded-3xl bg-sun-soft p-8 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-brand">
                <Icon size={24} />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-ink/80">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14">
        <h2 className="mb-6 text-3xl font-semibold">What our customers say</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-2xl bg-white p-6 ring-1 ring-ink/10">
              <div className="flex gap-1 text-sun" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-4 text-ink/90">{testimonial.text}</blockquote>
              <figcaption className="mt-4">
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-ink/70">{testimonial.pet}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
