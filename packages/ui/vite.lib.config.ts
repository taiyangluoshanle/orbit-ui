import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ["src"],
      outDir: "dist",
      rollupTypes: true,
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  build: {
    copyPublicDir: false,
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      formats: ["es"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react-router",
        "@base-ui/react",
        /^@base-ui\/react\/.*/,
        "class-variance-authority",
        "clsx",
        "tailwind-merge",
        "lucide-react",
        /^lucide-react\/.*/,
        "tw-animate-css",
        /^@floating-ui\/.*/,
      ],
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});
