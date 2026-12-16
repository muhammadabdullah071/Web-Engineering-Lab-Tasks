import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const products = readFileSync(new URL("./products.json", import.meta.url), "utf8");

function productsMockApi() {
  const middleware = (request, response, next) => {
    const pathname = new URL(request.url, "http://localhost").pathname;
    if (pathname !== "/products" || request.method !== "GET") {
      next();
      return;
    }

    response.statusCode = 200;
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    response.end(products);
  };

  return {
    name: "products-mock-api",
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), productsMockApi()],
});
