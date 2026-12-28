---
draft: false
title: Struktur proyek
---

```text
mobile-app/
├── lib/                       # source code utama Flutter
│   ├── main.dart              # bootstrap aplikasi dan startup service
│   ├── routes.dart            # definisi route dan route arguments
│   ├── pages/                 # halaman aplikasi dan editor
│   ├── widgets/               # widget reusable dan komponen UI
│   ├── models/                # model API, draft, produk, order, dan user
│   ├── utils/                 # API, auth, deep link, notifikasi, dan helper
│   ├── db/                    # SQLite database dan database helper
│   ├── features/              # algoritme Filomemetika dan Batik Lens
│   └── l10n/                  # file localization Indonesia dan Inggris
├── assets/                    # image, icon, motif, bank, dan courier
├── android/                   # project native Android
├── ios/                       # project native iOS dan konfigurasi CocoaPods
├── functions/                 # Firebase Functions TypeScript
├── test/                      # unit test, widget test, dan flow test
├── docs-site/                 # source website dokumentasi ini
├── docs/                      # handbook development dan catatan teknis
├── pubspec.yaml               # dependency dan konfigurasi asset Flutter
├── .env.example               # template konfigurasi environment
└── README.md                 # ringkasan project dan quick start
```

## Isi tiap bagian

| Folder/file | Isi |
| --- | --- |
| `lib/pages/` | Halaman utama, autentikasi, komunitas, checkout, editor Nithik/Klowong, dan fitur aplikasi lainnya. |
| `lib/widgets/` | Komponen UI lintas halaman, seperti card, dialog, bottom sheet, panel editor, dan navigation bar. |
| `lib/utils/` | Service dan helper bersama, termasuk `ApiService`, Google OAuth, Firebase messaging, deep link, export gambar, dan responsive layout. |
| `lib/models/` | Model response API, produk, order, draft, alamat, notifikasi, dan data fitur. |
| `lib/db/` | Akses database lokal SQLite dan helper untuk draft atau data offline. |
| `lib/features/` | Implementasi algoritme Filomemetika dan analisis Batik Lens. |
| `lib/l10n/` | Resource dan kode localization Flutter untuk Bahasa Indonesia dan Inggris. |
| `assets/` | Asset aplikasi, termasuk gambar panduan, icon, motif batik, metode pembayaran, dan courier. |
| `android/`, `ios/` | Konfigurasi build platform, permission, Firebase, signing, dan native bridge. Folder `linux/`, `macos/`, `web/`, dan `windows/` berisi scaffold platform Flutter lainnya. |
| `functions/` | Firebase Cloud Functions dan test TypeScript untuk proses backend terkait notifikasi. |
| `test/` | Test Dart untuk unit, widget, API contract, navigasi, editor, dan flow aplikasi. Jalankan dengan `flutter test`. |
| `docs-site/` | Website dokumentasi berbasis Astro Starlight. Jalankan `npm run dev` dari folder ini. |
| `pubspec.yaml` | Constraint Dart/Flutter, dependency, daftar asset, dan konfigurasi code generation. |

## Cara membaca struktur source

Alur umum aplikasi dimulai dari `lib/main.dart`, memuat environment dan service startup, lalu membangun `MaterialApp` menggunakan `lib/routes.dart`. Halaman di `lib/pages/` memakai widget bersama dari `lib/widgets/`, memanggil service di `lib/utils/`, dan menggunakan model di `lib/models/` sebagai boundary data.

Untuk memahami hubungan antar lapisan, lihat [Arsitektur](/mulai/arsitektur/). Untuk menambahkan perubahan, tambahkan test yang sesuai di `test/` dan jangan memasukkan `.env` berisi credential ke repository.

**Source:** direktori `lib/`, `assets/`, `android/`, `ios/`, `functions/`, `test/`, `docs-site/`, serta `pubspec.yaml` pada repository ini.
