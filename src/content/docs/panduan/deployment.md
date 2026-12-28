---
draft: false
title: Deployment dokumentasi dan aplikasi
---

## Dokumentasi

Build Astro Starlight menghasilkan static site yang dapat dipublish ke hosting static. Pipeline lama juga memiliki jalur GitLab Pages untuk HTML handbook.

### Publish ke Vercel

Repository sudah menyediakan `vercel.json` di root agar Vercel membangun website dari folder `docs-site/`.

1. Push repository ke GitLab.
2. Di Vercel pilih **Add New → Project**, lalu import repository `phybatik/mobile-app`.
3. Biarkan **Root Directory** di root repository karena konfigurasi build berada di `vercel.json`.
4. Pastikan Framework Preset terdeteksi sebagai **Astro**.
5. Klik **Deploy**.

Konfigurasi yang digunakan Vercel:

```text
Install command: npm install dari docs-site/
Build command: cd docs-site && npm run build
Output directory: docs-site/dist
```

Setiap push ke branch production akan membuat deployment production; branch atau merge request lain dapat digunakan sebagai preview deployment sesuai pengaturan project Vercel.

## Aplikasi

1. Build dengan environment yang disetujui.
2. Validasi smoke test pada device target.
3. Gunakan signing credential melalui secret manager/pipeline.
4. Upload ke channel distribusi yang disetujui.
5. Catat version/build number dan hasil verifikasi.

:::caution
Prosedur store, approval, dan signing final belum seluruhnya dapat diverifikasi dari source. Jangan menganggap langkah di atas sebagai SOP organisasi tanpa konfirmasi owner release.
:::

**Source:** `.gitlab-ci.yml`, `pubspec.yaml`, `android/`, `ios/`.
