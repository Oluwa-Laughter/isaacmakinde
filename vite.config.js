import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vite 7 raised its default browser floor. Keep supporting the same older phones as before.
  build: { target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'] },
})
