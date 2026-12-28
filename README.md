# Dokumentasi PhyBatik

Website dokumentasi development PhyBatik berbasis Astro Starlight.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:4321`.

## Build production

```bash
npm run build
npm run preview
```

Output static berada di folder `dist/`.

## Deploy ke Vercel

Project ini sudah memiliki `vercel.json` untuk Astro. Import repository ini ke Vercel dengan root directory project, lalu gunakan konfigurasi default yang terdeteksi.

## Struktur penting

- `src/content/docs/`: halaman dokumentasi dan sidebar Starlight.
- `src/pages/`: landing page dan alias route.
- `src/components/`: komponen Astro reusable.
- `src/styles/`: style dokumentasi dan landing page.
- `public/`: asset publik dan script runtime.
