---
draft: false
title: Referensi
description: Kontrak API, environment, tumpukan teknologi, penyimpanan, dan konfigurasi PhyBatik.
---

Kontrak, nama konfigurasi, dan inventaris teknis yang ditelusuri dari source dan file konfigurasi. Nilai credential sengaja tidak ditulis.

## Peta referensi

```mermaid
flowchart TD
  Repo["Repository mobile-app"] --> Runtime["Runtime"]
  Repo --> Source["Source code"]
  Repo --> Platform["Platform config"]
  Repo --> Tooling["Tooling & release"]
  Runtime --> Env["Environment"]
  Runtime --> Storage["Local storage"]
  Runtime --> Api["Endpoint API"]
  Source --> Tech["Tech stack"]
  Source --> Locale["Localization"]
  Source --> Glossary["Product glossary"]
  Platform --> Config["Configuration files"]
  Tooling --> Scripts["Scripts"]
  Tooling --> Version["Version & branch"]
```

Halaman referensi menjawab “nama dan kontraknya apa”; halaman [Arsitektur](/mulai/arsitektur/) menjawab “bagaimana bagian-bagian itu berinteraksi”.

## Aplikasi

| Halaman | Yang dibahas |
| --- | --- |
| [Endpoint API](./api/) | Kelompok operasi `ApiService` dan batas kontrak backend. |
| [Lingkungan](./environment/) | Nama variabel environment yang terdeteksi dari source. |
| [Tumpukan teknologi](./tech-stack/) | Paket Flutter, native, dan docs-site. |
| [Penyimpanan lokal](./penyimpanan-lokal/) | SQLite, `DatabaseHelper`, SharedPreferences, dan file path. |
| [Lokalisasi](./lokalisasi/) | `l10n.yaml`, ARB `id`/`en`, dan pemilihan bahasa. |
| [Glosarium produk](./glosarium/) | Istilah Nithik, Klowong, Isen, Draft, Mockup, dan PhyBatik Pro. |

## Repository & rilis

| Halaman | Yang dibahas |
| --- | --- |
| [Versi dan cabang](./versi-dan-cabang/) | Branch kerja, aturan perubahan, dan versi `pubspec.yaml`. |
| [Skrip](./skrip/) | Perintah pengembangan dan quality gate dari README/tooling. |
| [File konfigurasi](./file-konfigurasi/) | File konfigurasi platform, Firebase, CI, dan dokumentasi. |
