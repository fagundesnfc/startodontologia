import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// O site é publicado em https://<usuario>.github.io/startodontologia/
// Se usar domínio próprio (ex.: www.startodontologia.com.br), troque para base: '/'
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? '/startodontologia/',
})
