---
draft: false
title: Penanganan error
---

Error ditangani pada beberapa boundary: validasi input/UI, parsing response, HTTP status, session expired, permission native, dan empty/loading state. Dialog atau retry action digunakan pada banyak flow user-facing.

Checklist implementasi:

1. Bedakan loading, empty, unauthorized, network failure, dan server failure.
2. Hentikan loading sebelum membuka dialog error.
3. Jangan menampilkan token atau response sensitif pada log.
4. Tambahkan test untuk error yang dapat direproduksi.

**Source:** `lib/utils/api_service.dart`, `lib/widgets/`, `lib/pages/`, `test/*error*test.dart`.
