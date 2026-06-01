import { resolve } from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
export default defineConfig({
    base: "./",
    plugins: [react()],
    build: {
        rollupOptions: {
            input: {
                index: resolve(process.cwd(), "index.html"),
                dashboard: resolve(process.cwd(), "dashboard.html")
            }
        }
    },
    resolve: {
        alias: {
            "@": "/src"
        }
    }
});
