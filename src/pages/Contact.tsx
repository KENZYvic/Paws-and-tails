import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import type { ContactForm } from "../types";
import { isValidEmail } from "../utils/format";
import { SITE, SOCIAL_LINKS } from "../data/siteInfo";

type FormErrors = Partial<Record<keyof ContactForm, string>>;

const emptyForm: ContactForm = { name: "", email: "", message: "" };

function validate(form: ContactForm): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 2) errors.name = "Enter your name.";
  if (!isValidEmail(form.email)) errors.email = "Enter a valid email address, like name@example.com.";
  if (form.message.trim().length < 10) errors.message = "Write a message of at least 10 characters.";
  return errors;
}

function inputClass(hasError: boolean): string {
  return `w-full rounded-xl border bg-white px-4 py-3 outline-none focus:border-brand ${
    hasError ? "border-coral" : "border-ink/20"
  }`;
}

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const foundErrors = validate(form);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;
    // There is no server in this project, so sending the message is simulated.
    setSent(true);
    setForm(emptyForm);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-4xl font-bold sm:text-5xl">Contact us</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink/80">
        Have a question about a product or an order? Send us a message and we will reply as soon as we can.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_20rem]">
        <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/10">
          {sent ? (
            <div className="py-8 text-center" role="status">
              <CheckCircle2 size={56} className="mx-auto text-brand" />
              <h2 className="mt-4 text-2xl font-semibold">Message sent</h2>
              <p className="mt-2 text-ink/80">Thank you for getting in touch. We will reply by email.</p>
              <button
                onClick={() => setSent(false)}
                className="mt-6 rounded-full px-6 py-2.5 font-semibold ring-1 ring-ink/20 transition hover:bg-sun-soft"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium">Your name</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClass(Boolean(errors.name))}
                />
                {errors.name && <p id="name-error" role="alert" className="mt-1 text-sm text-coral">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium">Email address</label>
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
                {errors.email && <p id="email-error" role="alert" className="mt-1 text-sm text-coral">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={inputClass(Boolean(errors.message))}
                />
                {errors.message && <p id="message-error" role="alert" className="mt-1 text-sm text-coral">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-dark active:scale-95"
              >
                Send message
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-5 rounded-2xl bg-sun-soft p-6">
          <h2 className="text-xl font-semibold">Visit or call us</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <Mail size={20} className="mt-0.5 shrink-0 text-brand" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:underline">{SITE.email}</a>
            </li>
            <li className="flex gap-3">
              <Phone size={20} className="mt-0.5 shrink-0 text-brand" />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:underline">{SITE.phone}</a>
            </li>
            <li className="flex gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-brand" />
              <span>
                {SITE.address}
                <br />
                <span className="text-ink/70">{SITE.hours}</span>
              </span>
            </li>
          </ul>
          <div>
            <h3 className="mb-2 font-semibold">Follow us</h3>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-4 py-1.5 text-sm font-medium ring-1 ring-ink/20 transition hover:bg-ink hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
