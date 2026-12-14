# Paws & Tails: Pet Shop E-Commerce Website

A responsive online pet shop built with React, TypeScript and Tailwind CSS. Customers can browse
pets' food, toys, accessories, grooming products and cages, search, filter and sort products, view
product details, manage a cart and place a (simulated) order.

## Features

- Home page: hero, featured products, categories, best sellers, testimonials, footer
- Shop page: product grid, search by name, filter by category, sort by price
- Product details page: large image, description, price, category, availability, quantity selector
- Cart: increase, decrease and remove items, total price, continue shopping, proceed to checkout
- Checkout: validated delivery form, order summary, simulated order success message
- About and Contact pages (the contact form is validated)
- Cart saved in the browser's LocalStorage, so it survives a page refresh
- Responsive on mobile, tablet and desktop

## Tech stack

React, TypeScript, Tailwind CSS, React Router DOM, Lucide icons, Context API, LocalStorage, Vite

## Run it

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

Other commands: `npm run build` (production build), `npm run preview` (try the build locally), `npm run lint`.

If `npm install` fails with `Cannot read properties of null (reading 'edgesOut')`, run
`npm install --legacy-peer-deps` instead.

## Project structure

```
src/
├── components/   Navbar, Footer, ProductCard, ProductGrid, CategoryFilter, CartItem, ProductImage
├── pages/        Home, Shop, ProductDetails, Cart, Checkout, About, Contact, NotFound
├── context/      CartContext.tsx (global cart state + LocalStorage)
├── data/         products.ts (18 sample products), siteInfo.ts, categoryStyle.ts
├── types/        index.ts (Product, CartItem, form types, categories)
├── utils/        format.ts (price formatting and form checks)
├── App.tsx       Routes
├── main.tsx      Entry point (Router + CartProvider)
└── index.css     Tailwind and brand colours
public/images/    Product photos (see the README.txt inside)
```

## Product photos

Put your photos in `public/images/` using the file names listed in `public/images/README.txt`.
If a photo is missing, the site shows a category icon instead of a broken image.

## Change the shop details

Edit `src/data/siteInfo.ts` for the email, phone number, address and social links.
Edit `src/data/products.ts` to add or change products.

## Deploy

**Netlify:** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.
The file `public/_redirects` makes page refreshes work.

**Vercel:** push the project to GitHub, import it at https://vercel.com/new and keep the default
settings. The file `vercel.json` makes page refreshes work.

After deploying, open a product page, refresh the browser, and check it still loads.
