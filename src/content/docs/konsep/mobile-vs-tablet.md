---
draft: false
title: Platform dan responsive layout
---

| Area | Implementasi pada project |
| --- | --- |
| Target | Android dan iOS dengan application/bundle ID `com.bfi.phybatik` |
| Layout | Responsive melalui `responsive_layout.dart`, `flutter_screenutil`, orientation, dan breakpoint yang dipakai halaman/editor |
| Storage | SQLite melalui `sqflite`, file lokal melalui `path_provider`, dan preference melalui `shared_preferences` |
| Batik Lens | `API_KEY_BATIK_LENS` dikirim melalui konfigurasi environment; pemrosesan gambar memakai service dan native bridge platform |
| Validasi | Android emulator/device dan iOS simulator/device, termasuk portrait/landscape bila flow terdampak |

Layout harus diverifikasi melalui responsive code dan test, bukan asumsi ukuran device. Perubahan native tetap perlu diperiksa pada konfigurasi Android dan iOS masing-masing.

**Source:** `pubspec.yaml`, `lib/utils/responsive_layout.dart`, `lib/pages/home_page.dart`, `lib/pages/isen_page.dart`, `lib/pages/nithik_page.dart`, `lib/pages/klowong_page.dart`.
