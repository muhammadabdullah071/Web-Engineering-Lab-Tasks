# People — User Management

A responsive user directory built with React and Redux Toolkit. It loads users from JSONPlaceholder, lets you search the directory, add users locally, and export the current results as CSV.

## Run locally

```bash
npm install
npm run dev
```

## Tests and production build

```bash
npm test
npm run build
```

## Redux Toolkit implementation

- `src/store.js` creates the Redux store with `configureStore`.
- `src/features/users/userSlice.js` defines the requested `{ users, loading, error }` state, synchronous `addUser` reducer, `fetchUsers` async thunk, and pending/fulfilled/rejected handling.
- `selectAllUsers` provides a reusable selector for the user list. Selectors keep components decoupled from the state tree shape, so state structure changes can be handled in one place and derived lookups can be shared or optimized later.
- `src/main.jsx` provides the store to React through `<Provider>`.

Users added through the form are held in the client-side Redux store for the current page session; they are not sent to the JSONPlaceholder API.
