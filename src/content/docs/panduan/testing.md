---
draft: false
title: Jalankan tes dan cek
---

## Langkah

1. Jalankan test unit/helper yang berubah.
2. Jalankan test API contract untuk endpoint yang berubah.
3. Jalankan widget/flow test untuk interaksi user.
4. Jalankan seluruh `flutter test` sebelum merge.
5. Jalankan `dart analyze` dan `git diff --check`.

## Hasil yang diharapkan

Test terkait lulus, analyzer bersih dari issue baru, dan tidak ada secret dalam diff.

**Source:** `test/`, `functions/src/*.test.ts`, `analysis_options.yaml`.
