import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // AÑADIR ESTA SECCIÓN PARA USAR EL PUERTO 3000
  server: {
    port: 3000, 
  }
})