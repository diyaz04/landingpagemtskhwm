import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Gambar WhatsApp butuh alamat lengkap.
// Di Vercel alamatnya terisi sendiri. Di tempat lain: isi ALAMAT_WEB.
const alamat = process.env.ALAMAT_WEB ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');

export default defineConfig({
  plugins: [react(), { name: 'alamat-web', transformIndexHtml: (html: string) => html.replaceAll('%ALAMAT_WEB%', alamat) }],
});
