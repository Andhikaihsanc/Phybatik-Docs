---
draft: false
title: Kontribusi
description: Aturan perubahan, pemeriksaan sebelum merge, dan penulisan dokumentasi PhyBatik.
---

Cara menyiapkan perubahan pada repository PhyBatik mobile-app dan menjaga dokumentasi tetap dapat diverifikasi.

## Alur kontribusi

```mermaid
flowchart LR
  Branch["Buat branch kerja"] --> Scope["Tentukan scope + platform"]
  Scope --> Implement["Implementasi source"]
  Implement --> Docs["Perbarui docs + Source"]
  Docs --> Checks["Format, analyze, test"]
  Checks --> Diff["Review diff dan secret"]
  Diff --> Merge["Review / merge"]
```

## Sebelum membuat perubahan

- Tentukan target platform dan scope perubahan di repository `mobile-app`.
- Cari implementasi yang sudah ada sebelum menambah service atau helper baru.
- Pastikan tidak mengubah `.env`, token, signing key, atau generated credential.

## Sebelum merge

1. Format source dengan `dart format .`.
2. Jalankan `flutter analyze` dan `flutter test` untuk perubahan terkait.
3. Uji flow pada target Android/iOS yang terdampak.
4. Perbarui dokumentasi dan path `Source` pada halaman yang terdampak.
5. Tinjau diff untuk secret dan file generated.

## Menulis dokumentasi

- Setiap klaim teknis ditelusuri ke path source dan ditulis pada bagian `Source`.
- Screenshot diambil dari aplikasi yang benar-benar dijalankan; bila belum tersedia, tandai sebagai placeholder.
- Perbedaan Android dan iOS hanya ditulis jika terlihat dari source, dependency, atau test.
- Detail backend tanpa kontrak source ditandai sebagai pertanyaan, bukan diasumsikan.

**Source:** `README.md`, `analysis_options.yaml`, `pubspec.yaml`, `.gitignore`, dan konfigurasi CI repository ini.
