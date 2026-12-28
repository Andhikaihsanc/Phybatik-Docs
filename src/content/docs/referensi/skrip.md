---
draft: false
title: Skrip
description: Perintah pengembangan dan quality gate dari README serta docs-site.
---

Perintah yang tercatat di README aplikasi dan konfigurasi dokumentasi.

## Aplikasi Flutter

| Tujuan | Perintah |
| --- | --- |
| Install dependency | `flutter pub get` |
| Analisis kode | `flutter analyze` |
| Format kode | `dart format .` |
| Jalankan test | `flutter test` |
| Validasi dependency | `dart run dependency_validator` |
| Build Android APK | `flutter build apk --release` |
| Build Android App Bundle | `flutter build appbundle --release` |
| Build iOS | `flutter build ios --release` |
| Jalankan di perangkat | lihat [Jalankan di perangkat](/panduan/menjalankan-perangkat/) |

Build release membutuhkan `--dart-define=BASE_URL` sesuai environment target; nilainya tidak disimpan di dokumentasi.

## Dokumentasi Astro Starlight

Dijalankan dari `docs-site/`:

| Tujuan | Perintah |
| --- | --- |
| Development server | `npm run dev` |
| Build statis | `npm run build` |
| Preview hasil build | `npm run preview` |

Lihat juga [Jalankan tes dan cek](/panduan/testing/) dan [Build Android dan iOS](/panduan/build/).

**Source:** `README.md`, `docs-site/package.json`, `pubspec.yaml`.
