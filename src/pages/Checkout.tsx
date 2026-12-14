import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import type { CheckoutForm } from "../types";
import { formatPrice, isValidEmail, isValidPhone } from "../utils/format";

const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto",
  "Taraba", "Yobe", "Zamfara",
];

type FormErrors = Partial<Record<keyof CheckoutForm, string>>;

const emptyForm: CheckoutForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  state: "",
  instructions: "",
};

interface PlacedOrder {
  reference: string;
  name: string;
  phone: string;
  totalItems: number;
  totalPrice: number;
}

function validate(form: CheckoutForm): FormErrors {
  const errors: FormErrors = {};
  if (form.fullName.trim().length < 3) errors.fullName = "Enter your full name (at least 3 characters).";
  if (!isValidEmail(form.email)) errors.email = "Enter a valid email address, like name@example.com.";
  if (!isValidPhone(form.phone)) errors.phone = "Enter a phone number with 10 to 15 digits.";
  if (form.address.trim().length < 5) errors.address = "Enter your full delivery address.";
  if (!form.state) errors.state = "Choose your state.";
  return errors;
}

function inputClass(hasError: boolean): string {
  return `w-full rounded-xl border bg-white px-4 py-3 outline-none focus:border-brand ${
    hasError ? "border-coral" : "border-ink/20"
  }`;
}

interface FieldProps {
  label: string;
  name: keyof CheckoutForm;
  error?: string;
  children: ReactNode;
}

function Field({ label, name, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1 text-sm text-coral">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Checkout() {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState<CheckoutForm>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const foundErrors = validate(form);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    // Payment is not part of this project, so a successful checkout is simulated.
    setPlacedOrder({
      reference: `PT-${Date.now().toString().slice(-6)}`,
      name: form.fullName.trim(),
      phone: form.phone.trim(),
      totalItems,
      totalPrice,
    });
    clearCart();
  };

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <CheckCircle2 size={64} className="mx-auto text-brand" />
        <h1 className="mt-5 text-4xl font-bold">Order placed. Thank you!</h1>
        <p className="mt-4 text-lg text-ink/90">
          Thank you, {placedOrder.name}. We have received your order{" "}
          <strong>{placedOrder.reference}</strong> for {placedOrder.totalItems}{" "}
          {placedOrder.totalItems === 1 ? "item" : "items"} ({formatPrice(placedOrder.totalPrice)}).
          We will call {placedOrder.phone} to confirm delivery.
        </p>
        <p className="mt-2 text-sm text-ink/70">This is a demo shop, so no payment was taken.</p>
        <Link
          to="/shop"
          className="mt-8 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-dark"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-3 text-ink/80">Add something to your cart before checking out.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-dark"
        >
          Go to the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-bold">Checkout</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem]">
        <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl bg-white p-6 ring-1 ring-ink/10">
          <h2 className="text-xl font-semibold">Delivery details</h2>

          <Field label="Full name" name="fullName" error={errors.fullName}>
            <input
              id="fullName"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              autoComplete="name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={inputClass(Boolean(errors.fullName))}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Email address" name="email" error={errors.email}>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={inputClass(Boolean(errors.email))}
              />
            </Field>
            <Field label="Phone number" name="phone" error={errors.phone}>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={inputClass(Boolean(errors.phone))}
              />
            </Field>
          </div>

          <Field label="Delivery address" name="address" error={errors.address}>
            <input
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              autoComplete="street-address"
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "address-error" : undefined}
              className={inputClass(Boolean(errors.address))}
            />
          </Field>

          <Field label="State" name="state" error={errors.state}>
            <select
              id="state"
              name="state"
              value={form.state}
              onChange={handleChange}
              aria-invalid={Boolean(errors.state)}
              aria-describedby={errors.state ? "state-error" : undefined}
              className={inputClass(Boolean(errors.state))}
            >
              <option value="">Choose your state</option>
              {NIGERIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Additional delivery instructions (optional)" name="instructions">
            <textarea
              id="instructions"
              name="instructions"
              rows={3}
              value={form.instructions}
              onChange={handleChange}
              className={inputClass(false)}
            />
          </Field>

          <button
            type="submit"
            className="w-full rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark active:scale-95"
          >
            Place order
          </button>
        </form>

        <aside className="h-fit rounded-2xl bg-white p-6 ring-1 ring-ink/10 lg:sticky lg:top-24">
          <h2 className="text-xl font-semibold">Your order</h2>
          <ul className="mt-4 divide-y divide-ink/10">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4 py-3">
                <span>
                  {item.name} <span className="text-ink/70">× {item.quantity}</span>
                </span>
                <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-ink/10 pt-4">
            <div className="flex justify-between">
              <dt>Total quantity</dt>
              <dd className="font-medium">{totalItems}</dd>
            </div>
            <div className="flex justify-between text-lg">
              <dt className="font-semibold">Total price</dt>
              <dd className="font-display text-2xl font-semibold">{formatPrice(totalPrice)}</dd>
            </div>
          </dl>
          <Link to="/cart" className="mt-5 block text-center font-medium text-brand hover:underline">
            Edit your cart
          </Link>
        </aside>
      </div>
    </div>
  );
}
