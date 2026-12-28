---
draft: false
title: Panduan
description: Panduan operasional menjalankan, mengubah, menguji, dan merilis PhyBatik.
---

Panduan operasional mengikuti pola tujuan, prasyarat, langkah, hasil, verifikasi, dan penanganan error.

## Jalur kerja contributor

```mermaid
flowchart LR
  Clone["Clone repository"] --> Setup["Setup Flutter + .env"]
  Setup --> Run["Run on device"]
  Run --> Change["Ubah source + docs"]
  Change --> Test["Analyze + test"]
  Test --> Build["Build target platform"]
  Build --> Review["Review diff + secret"]
```

Gunakan halaman di bawah sesuai tahap pekerjaan. Mulai dari **Jalankan di perangkat**, ikuti **Buat fitur**, lalu jalankan **Jalankan tes dan cek** sebelum build atau deployment.

| Halaman | Yang dibahas |
| --- | --- |
| [Jalankan di perangkat](./menjalankan-perangkat/) | `flutter pub get`, `flutter devices`, `flutter run`, dan error umum platform. |
| [Buat fitur](./menambah-fitur/) | Route, model, service/repository, state UI, localization, dan test. |
| [Jalankan tes dan cek](./testing/) | Unit, API contract, widget/flow test, `dart analyze`, dan `git diff --check`. |
| [Build Android dan iOS](./build/) | `flutter build apk/appbundle/ios` dengan `--dart-define=BASE_URL`. |
| [Deployment dokumentasi dan aplikasi](./deployment/) | Publish Astro Starlight, GitLab Pages lama, dan distribusi aplikasi. |
