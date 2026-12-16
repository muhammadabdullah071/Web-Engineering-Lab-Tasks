# Web Engineering Lab

### Learn by building. Grow with every task.

A collection of practical Web Engineering labs, from JavaScript and browser
fundamentals to APIs, React, Redux, testing, and a complete storefront. Work is
organized by task, with question folders where an exercise has multiple parts.

## Repository structure

```text
Web-Engineering-Lab-Tasks/
├── Task-01/   # JavaScript fundamentals and array methods
├── Task-02/   # Objects, classes, and asynchronous JavaScript
├── Task-03/   # Express APIs and clean architecture
├── Task-04/   # Models and in-memory repositories
├── Task-05/   # User registration, login, and JWT protection
├── Task-06/   # Unit and API testing
├── Task-07/   # React fundamentals and hooks
├── Task-08/   # React Router, protected routes, and lazy loading
├── Task-09/   # Data tables with TanStack Table
├── Task-10/   # State management with Redux Toolkit
├── Task-11/   # Product API, catalog filters, and Redux cart
└── Task-12/   # Storefront with auth, cart, checkout, and orders
```

Tasks with multiple exercises group their solutions into folders such as `Q1`,
`Q2`, and `Q3`. Task 10 also includes `Q4`. Choose the specific question folder
for the exercise you want to explore.

## Task guide

| Task | Topics |
| --- | --- |
| **01** | JavaScript variables, destructuring, template strings, default parameters, arrow functions, and array `map`, `filter`, and `reduce`. |
| **02** | Product classes and inheritance, optional chaining, nullish coalescing, and fetching multiple API resources asynchronously. |
| **03** | Express server and API basics, user registration, clean architecture layers, and a health-check endpoint. |
| **04** | User models and in-memory repositories for adding and retrieving records. |
| **05** | Express registration and login flows, JSON Web Tokens (JWT), authentication middleware, and a protected profile route. |
| **06** | Jest unit tests and Express endpoint tests with Supertest. |
| **07** | React state and effects, refs for input focus, and optimistic UI updates. |
| **08** | Client-side routing, login state, protected pages, and lazy-loaded routes. |
| **09** | TanStack Table with product data, sorting, search, category filters, and pagination. |
| **10** | Redux Toolkit store setup, slices, async product fetching, and selectors. |
| **11** | A mock `GET /products` API, TanStack Table, combined search and category filters, and a Redux Toolkit shopping cart. |
| **12** | A responsive mock storefront with authentication, protected routes, cart management, checkout, order history, and component tests. |

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) and npm for the Node.js and React applications
- Git to clone the repository (optional if you already have the files)
- A modern browser for the HTML and React exercises

### Run an exercise

There is no single app at the repository root. Open a terminal in the folder
for the task or question you want to run. For example:

```bash
cd Task-11/Q3
npm install
npm run dev
```

Open the local address printed in the terminal. Replace `Task-11/Q3` with the
folder for another exercise. In a question folder, check its `package.json` for
available commands; depending on the project, these may include:

```bash
npm start
npm run dev
npm test
npm run build
```

For plain HTML and JavaScript exercises that do not have a `package.json`, open
the question's `index.html` in a browser. For setup details, check for a README
in the relevant task or question folder.

## Notes

- Task 11 includes local sample data and a mock API, so no separate backend is
  required to run those examples.
- Task 12 uses mock authentication and checkout for demonstration. It does not
  process real payments.
- Some backend labs use in-memory sample data and are intended for learning,
  not production deployment.

---

*Built one lab at a time.*
