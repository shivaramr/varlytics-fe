import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["zstd-codec"],
  },
  assetsInclude: ["**/*.wasm"],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // Alias '@' to the 'src' directory
      "@components": path.resolve(__dirname, "./src/components"), // Alias '@components' to 'src/components'
      "@layouts": path.resolve(__dirname, "./src/layouts"), // Alias '@layouts' to 'src/layouts'
      "@contexts": path.resolve(__dirname, "./src/contexts"), // Alias '@contexts' to 'src/contexts'
      "@routes": path.resolve(__dirname, "./src/routes"), // Alias '@routes' to 'src/routes'
      "@hooks": path.resolve(__dirname, "./src/hooks"), // Alias '@hooks' to 'src/hooks'
      // Add more aliases as needed
    },
  },
});
