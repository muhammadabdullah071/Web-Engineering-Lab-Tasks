# Task 8: Client-Side Routing

Each question is a standalone React application so it can be installed and run
independently.

## Run an application

From the folder for the question you want to run:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. The apps are in `Q1`, `Q2`, and `Q3`.

- **Q1:** Home, About, and Products routes with client-side navigation.
- **Q2:** The same core routes, plus a login flow and a protected Dashboard.
  Use the Login link to authenticate; use Logout to test the guard again.
- **Q3:** The About page is dynamically imported. Run `npm run build` and look
  for a separate About-related JavaScript chunk in `dist/assets`. To verify it
  loads on demand, open DevTools Network, enable *Disable cache*, load `/`,
  then visit `/about` and observe the additional JavaScript request.

