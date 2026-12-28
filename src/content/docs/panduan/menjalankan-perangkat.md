---
draft: false
title: Jalankan di perangkat
---

## Tujuan

Memastikan aplikasi dapat dijalankan pada Android/iOS atau emulator yang terdeteksi Flutter.

## Prasyarat

Flutter, SDK platform, device aktif, dependency terpasang, dan environment lokal tersedia.

## Langkah

1. Jalankan `flutter pub get`.
2. Jalankan `flutter devices`.
3. Pilih Android emulator, iOS simulator, atau device fisik.
4. Jalankan `flutter run -d <device-id>`.
5. Uji startup, navigasi, dan satu flow editor.

## Verifikasi

Tidak ada error startup, shell utama muncul, dan route editor dapat dibuka.

## Error umum

- iOS: buka workspace CocoaPods dan periksa permission/plist.
- Android: periksa SDK, manifest, dan permission runtime.
- API: pastikan backend environment dapat dijangkau tanpa menulis credential ke log.

**Source:** `README.md`, `lib/main.dart`, konfigurasi Android/iOS.
