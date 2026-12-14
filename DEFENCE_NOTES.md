# Defence notes: how Paws & Tails works

Read this before the presentation. It explains the app in plain language and answers the 15
defence questions using this project's own code. Open each file mentioned and read the code
next to the explanation, so that you can say it in your own words.

## 1. How the application works (short version)

- `main.tsx` starts the app. It wraps `<App />` in `<BrowserRouter>` (page navigation) and
  `<CartProvider>` (the shared cart).
- `App.tsx` holds the Navbar, the Footer and a list of `<Route>` entries. Each URL (for example
  `/shop` or `/shop/3`) shows one page component from `src/pages/`.
- Product data is a typed array in `src/data/products.ts`. Pages read from it and pass each
  product to reusable components such as `ProductCard`.

## 2. How React state is managed

- **Local state (`useState`)** for things only one component cares about: the search text and
  sort choice in `Shop.tsx`, the quantity in `ProductDetails.tsx`, the form fields and errors in
  `Checkout.tsx` and `Contact.tsx`, and whether the mobile menu is open in `Navbar.tsx`.
- **Global state (Context API)** for the cart, because many pages need it (Navbar badge, product
  cards, product details, cart page, checkout). It lives in `src/context/CartContext.tsx`.
- **The URL** holds the selected category (`/shop?category=Pet%20Toys`), so a link from the home
  page can open the shop already filtered.

## 3. How the shopping cart works

1. `CartContext.tsx` keeps an array `items` (each item is a product plus a `quantity`).
2. `addToCart` checks whether the product is already in the array. If yes, it adds to the
   quantity. If no, it adds a new item.
3. `increaseQuantity`, `decreaseQuantity` and `removeFromCart` update that array.
4. The total price is calculated with `reduce`: for each item, `price * quantity`, added together.
   The total number of items is calculated the same way from the quantities.
5. A `useEffect` saves `items` to LocalStorage every time it changes. When the app starts, the
   initial state is read back from LocalStorage, so refreshing the page keeps the cart.
6. Any component calls `useCart()` to read the cart or change it.

## 4. The 15 defence questions

**1. What is React, and why did you use it?**
React is a JavaScript library for building user interfaces out of reusable components. I used it
because the shop has many repeated pieces (product cards, cart rows) and the screen must update
automatically when data changes, such as the cart count in the Navbar.

**2. What is the difference between props and state?**
Props are data passed into a component from its parent and are read-only. For example,
`<ProductCard product={product} />`. State is data a component owns and can change, such as the
search text in `Shop.tsx`. Changing state re-renders the component.

**3. What is the purpose of `useState`?**
It lets a component remember a value between renders and re-render when it changes. Example:
`const [search, setSearch] = useState("")` in `Shop.tsx`.

**4. What is the purpose of `useEffect`?**
It runs code after render, for side effects that are not part of drawing the screen. I use it in
`CartContext.tsx` to save the cart to LocalStorage whenever `items` changes, and in `App.tsx` to
scroll to the top when the page changes.

**5. What is TypeScript, and why did you use it?**
TypeScript is JavaScript with types. It catches mistakes before the code runs, such as a
misspelled category or a missing field, and it makes the code easier to read and maintain.

**6. What is an interface in TypeScript?**
It describes the shape of an object. `Product` in `src/types/index.ts` says every product has an
id, name, category, price, image, description and inStock value. `CartItem extends Product` and
adds `quantity`.

**7. How did you pass product information from one component to another?**
Through props. `Shop.tsx` passes a list of products to `ProductGrid`, which passes each one to
`ProductCard`. Details are found from the URL: `/shop/3` gives `id = 3` through `useParams`, and
the page finds that product in the data file.

**8. How does your search functionality work?**
The search box is controlled by state (`search`). In `Shop.tsx`, I filter the products array so
only products whose lowercase name includes the lowercase search text remain, together with the
category filter. The result is passed to `ProductGrid`.

**9. How does your shopping cart calculate the total price?**
With `reduce` in `CartContext.tsx`: it starts at 0 and for each cart item adds
`item.price * item.quantity`.

**10. Why did you use Context API?**
The cart is needed in many places far apart in the component tree. Without Context I would have to
pass the cart down through every component (prop drilling). With Context, any component can call
`useCart()`.

**11. What is LocalStorage?**
A small storage space in the browser that keeps data after the page is closed or refreshed. It
stores text, so I convert the cart with `JSON.stringify` when saving and `JSON.parse` when loading.

**12. How did you make your website responsive?**
With Tailwind's responsive prefixes. For example, the product grid uses
`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`, so it shows more columns on bigger
screens. The Navbar shows a menu button on small screens and full links from the `md` size up.

**13. What happens when a customer refreshes the page?**
React restarts, but the cart is read back from LocalStorage, so it is still there. On the deployed
site, the redirect rule (`public/_redirects` or `vercel.json`) sends every URL to `index.html`, so
refreshing a page such as `/shop/3` does not give a "not found" error.

**14. How did you handle errors and form validation?**
Each form (`Checkout.tsx`, `Contact.tsx`) has a `validate` function that returns an object of error
messages: name length, a valid email pattern, a phone number with 10 to 15 digits, address length
and a chosen state. If there are errors, the form does not submit and the messages appear under
the fields. Errors disappear as the customer edits the field. Unknown URLs show a NotFound page,
an unknown product id shows a friendly message, and missing product photos fall back to an icon.

**15. How did you deploy your website?**
Fill this in with what you actually did. If you used Netlify: `npm run build` creates the `dist`
folder, and I uploaded it to Netlify. If you used Vercel: I pushed the code to GitHub, imported
the repository in Vercel and it built the site automatically. Mention the redirect file.

## 5. Things you might be asked to show or change live

- Add a product: add one object to the array in `src/data/products.ts`. It appears everywhere.
- Change a colour: edit the values under `@theme` in `src/index.css`.
- Show where the cart is saved: open the browser tools, then Application, then Local Storage, and
  look for the key `paws-and-tails-cart`.

## 6. Optional extra challenge (wishlist)

The brief suggests a wishlist. It would follow the same pattern as the cart: a `WishlistContext`
holding an array of product ids, a heart button on `ProductCard` that adds or removes the id, saved
to LocalStorage in a `useEffect`, and a Wishlist page that lists the matching products.
