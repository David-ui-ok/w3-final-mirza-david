import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "build",
  },
  base: "./",
  build: {
    rolldownOptions: {
      input: {
        index: "index.html",
        jeu: "jeu.html",
        contact: "contact.html",
      },
    },
  },
});
