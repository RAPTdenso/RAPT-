import { defineConfig } from "astro/config";

export default defineConfig({
  srcDir: "./.astro-generated",
  publicDir: "./.astro-public",
  outDir: "./dist",
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  site: "https://raptdenso.github.io",
  base: "/RAPT-",
});
