# Task 10: State Management with Redux Toolkit

Each question is a standalone React + Vite project, so you can run and inspect
the examples independently.

## Run a question

From the repository root, choose a question folder and start its development
server:

```powershell
cd Task-10\Q1
npm install
npm run dev
```

Replace `Q1` with `Q2` or `Q3` to run the other example. Each project also
supports `npm run build`.

## Examples

- **Q1:** Sets up a centralized store with `configureStore` and makes it
  available to React components with `Provider`.
- **Q2:** Adds a `counterSlice` with increment, decrement, custom increment,
  and reset actions.
- **Q3:** Combines the counter with a product slice that fetches
  `public/products.json` using `createAsyncThunk`, including loading, error,
  retry, and success states.
