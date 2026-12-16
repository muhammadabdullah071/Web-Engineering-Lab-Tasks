# Northstar Storefront — Task 12

A responsive React storefront demonstrating mock authentication, protected routes, cart management, mock checkout, persisted order history, and component testing.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Login is deliberately mocked: enter any valid email address and any non-empty password. The demo session, cart, and order history are stored in browser `localStorage`; no real credentials or payment details are sent or collected.

## Routes

- `/` — searchable, filterable, sortable product collection
- `/login` — mock login; remembers the intended protected route
- `/cart` — protected cart with quantity controls, removal, and shipping summary
- `/checkout` — protected mock checkout; creates an order and clears the cart
- `/orders` — protected order history

## Tests and production build

```bash
npm test
npm run build
npm run preview
```

Vitest runs the React Testing Library suite in jsdom. Tests cover product names and prices, search filtering, add-to-cart quantity behavior, protected-route login/return, and order placement/cart clearing.

## Deploy to Vercel

1. Push the Task-12 source to a GitHub repository and import it in Vercel.
2. Set the project root to `Task-12` if the repository contains multiple lab tasks.
3. Use the Vite defaults: build command `npm run build`, output directory `dist`, install command `npm install`.
4. The included `vercel.json` rewrites app routes to `index.html`, so refreshes on `/cart`, `/checkout`, and `/orders` resolve through the React router.
5. `VITE_API_URL` is optional and reserved for a future real API; this demo intentionally uses local mock authentication and checkout.

## Deployment report

Live deployment URL: https://web-engineering-lab-tasks.vercel.app/

Browser verification completed on 2026-12-16:

- The live storefront loads and shows all six products with names and prices.
- A direct visit to `/cart` redirects to `/login` when signed out.
- Adding a product, signing in with the mock demo form, and returning to the cart works.
- Checkout creates a confirmed mock order and empties the cart.
- The deployed storefront and successful order confirmation screenshots are attached to the task completion response.

Authentication and payment remain mock-only; no real user credentials or payments are processed.
