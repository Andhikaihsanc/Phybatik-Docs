---
draft: false
title: Buat fitur
---

## Langkah

1. Tentukan domain dan route.
2. Tambahkan model bila ada data baru.
3. Tambahkan service/repository, bukan request tersebar di widget.
4. Buat layar dan state loading/error/empty.
5. Tambahkan localization.
6. Uji pada target Android/iOS yang terdampak.
7. Tambahkan unit/widget/API contract test.
8. Perbarui halaman dokumentasi fitur dan `Source`.

## Verifikasi

```bash
dart format lib test
dart analyze
flutter test
```

## Penanganan error

Jika kontrak backend belum pasti, hentikan klaim final dan tandai sebagai pertanyaan sampai response server atau owner contract tersedia.
