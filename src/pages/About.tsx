import { Link } from "react-router-dom";
import { Heart, ShieldCheck, Truck } from "lucide-react";
import { CATEGORIES } from "../types";

const reasons = [
  { icon: ShieldCheck, title: "Products we trust", text: "We choose food and care items for quality and safety, and we do not stock anything we would not give our own pets." },
  { icon: Truck, title: "Simple ordering and delivery", text: "Pick what you need, check out in a minute and we bring it to your door." },
  { icon: Heart, title: "Advice from pet lovers", text: "Our team lives with dogs, cats and small pets, so we can help you choose well." },
];

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-4xl font-bold sm:text-5xl">About Paws &amp; Tails</h1>

      <section className="mt-8 max-w-3xl space-y-4 text-lg text-ink/90">
        <p>
          Paws &amp; Tails is an online pet shop run by people who love animals. We started it because
          finding good food and care products for a pet should not mean visiting four different shops.
        </p>
        <p>
          Today we help pet owners across Nigeria feed, play with, groom and care for their dogs, cats
          and small pets, all from one simple website.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">What we sell</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {CATEGORIES.map((category) => (
            <li key={category}>
              <Link
                to={`/shop?category=${encodeURIComponent(category)}`}
                className="block rounded-xl bg-white px-5 py-4 font-medium ring-1 ring-ink/10 transition hover:bg-sun-soft"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Why shop with us</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl bg-white p-6 ring-1 ring-ink/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sun-soft text-brand">
                <Icon size={24} />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-ink/80">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl bg-brand p-8 text-white">
        <h2 className="text-2xl font-semibold">Our commitment to pet care</h2>
        <p className="mt-3 max-w-3xl text-lg text-white/90">
          A happy pet is a healthy pet. We promise honest product descriptions, fair prices and quick help
          when you have a question. If something is not right with your order, tell us and we will fix it.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-sun px-7 py-3 font-semibold text-ink transition hover:bg-white"
        >
          Start shopping
        </Link>
      </section>
    </div>
  );
}
