import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// Build as a library (ESM). We'll also register the custom element in src/index.ts
export default defineConfig({
  plugins: [
    vue({
      // Important for Vue custom elements
      template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("nomadware-") } },
    }),
  ],
  build: {
    lib: {
      entry: "src/index.ts",
      name: "NomadwareEditor",
      formats: ["es"],
      fileName: () => "index.js",
    },
    // rollupOptions: {
    //   // keep dependencies external so host controls Vue version if needed
    //   external: ["vue"],
    //   // output: {
    //   //   globals: { vue: "Vue" },
    //   // },
    // },
  },
});
