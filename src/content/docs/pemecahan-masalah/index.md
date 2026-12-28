---
draft: false
title: Pemecahan masalah
description: Gejala umum saat menjalankan dan mengembangkan PhyBatik beserta pemeriksaan awal.
---

Pemeriksaan awal untuk masalah yang umum muncul saat menjalankan, menguji, atau membangun aplikasi.

## Alur diagnosis

```mermaid
flowchart TD
  Issue["Gejala muncul"] --> Repro["Reproduksi dengan langkah minimal"]
  Repro --> Logs["Baca error, log, dan stack trace"]
  Logs --> Config{"Masalah konfigurasi?"}
  Config -->|Ya| Env["Periksa .env, Firebase, permission, dan platform"]
  Config -->|Tidak| Code["Periksa route, service, model, dan state"]
  Env --> Verify["Ulangi analyze / test / run"]
  Code --> Verify
  Verify --> Fixed{"Sudah teratasi?"}
  Fixed -->|Tidak| Scope["Persempit boundary dan tambahkan test"]
  Fixed -->|Ya| Document["Dokumentasikan root cause"]
  Scope --> Logs
```

| Gejala | Pemeriksaan awal |
| --- | --- |
| `BASE_URL` tidak terbaca | urutan `--dart-define`, `.env`, dan startup dotenv |
| Firebase gagal init | file platform, project config, application/bundle ID |
| Google login gagal | OAuth client, URL scheme, SHA, redirect/backend contract |
| Kamera/map tidak berjalan | permission manifest/plist dan permission runtime |
| UI bertumpuk pada ukuran tertentu | breakpoint, orientation, panel width, dan constraints |
| Draft tidak muncul | SQLite schema/migration, draft ID, save timing, response sync |
| Notification tap salah route | payload, deep link parser, router readiness |
| Test API gagal | mock URL, method, headers, payload, parser response |

Untuk langkah verifikasi yang lebih rinci, lihat [Jalankan di perangkat](/panduan/menjalankan-perangkat/) dan [Jalankan tes dan cek](/panduan/testing/).

**Source:** konfigurasi platform, `lib/main.dart`, `lib/utils/`, `lib/db/`, dan test terkait.
