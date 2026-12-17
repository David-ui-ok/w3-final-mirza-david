import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  devtools: {
    apply: "build",
  },
  base: "/w3-final-mirza-david/",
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
