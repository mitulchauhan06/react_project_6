import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import jsconfigPaths from "vite-jsconfig-paths"
import js from '@eslint/js'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react() , jsconfigPaths() ],
})
