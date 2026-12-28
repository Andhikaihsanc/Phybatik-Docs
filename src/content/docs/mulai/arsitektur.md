---
draft: false
title: Arsitektur
---

## Gambaran umum

PhyBatik adalah aplikasi Flutter dengan `lib/main.dart` sebagai entry point. UI berada di `pages/` dan `widgets/`, sedangkan service bersama berada di `utils/`. Data dari backend dipetakan ke model di `models/`; data draft dan cache lokal dikelola melalui `db/` serta service terkait.

```mermaid
flowchart TD
  A["lib/main.dart"] --> B["Environment + Firebase"]
  B --> C["Startup services"]
  C --> D["MaterialApp + routes.dart"]
  D --> E["pages/ + widgets/"]
  E --> F["utils/ services"]
  E --> G["models/"]
  F --> H["ApiService"]
  F --> I["DatabaseHelper / local services"]
  F --> J["Firebase services"]
  H --> K["Backend API"]
  I --> L["SQLite + local files"]
  J --> M["Firebase Analytics / Messaging"]
```

## Layer dan tanggung jawab

| Layer | Lokasi | Tanggung jawab |
| --- | --- | --- |
| Bootstrap | `lib/main.dart` | Inisialisasi Flutter binding, Firebase, `.env`, service startup, theme, localization, dan `MaterialApp`. |
| Routing | `lib/routes.dart` | Menentukan nama route, parsing arguments, dan pembuatan halaman melalui `onGenerateRoute`. |
| Presentation | `lib/pages/`, `lib/widgets/` | Menampilkan state, menerima input pengguna, dan mengoordinasikan pemanggilan service. |
| Domain helper | `lib/utils/` | API client, auth, deep link, notifikasi, analytics, editor helper, export, preference, dan responsive layout. |
| Data model | `lib/models/` | Boundary data untuk response API, produk, order, draft, alamat, notifikasi, dan fitur lain. |
| Local persistence | `lib/db/` dan service cache di `lib/utils/` | Menyimpan draft, data editor, preference, token, serta file lokal menggunakan SQLite, `SharedPreferences`, dan storage platform. |
| Platform integration | `android/`, `ios/`, `lib/utils/` | Firebase configuration, permission, Google Sign-In, background removal, camera, notification, dan native bridge. |

## Alur startup

```mermaid
sequenceDiagram
  participant OS as Platform
  participant Main as main.dart
  participant Config as Environment + Firebase
  participant App as MaterialApp
  participant Services as Deferred services

  OS->>Main: WidgetsFlutterBinding.ensureInitialized()
  Main->>Main: preserve native splash
  Main->>Config: load .env and initialize Firebase
  Main->>Main: configure locale, timezone, orientation, and responsive device
  Main->>App: runApp(MyApp)
  App->>App: build theme, localization, navigator, and routes
  App->>Services: initialize guest, deep link, notification, token, and reminder services
  App->>OS: remove splash after the first frame
```

Startup inti diselesaikan sebelum `runApp`, sedangkan beberapa service lanjutan diinisialisasi setelah UI tersedia agar render awal tidak menunggu seluruh service.

## Alur request API

```mermaid
sequenceDiagram
  participant Page as Page / Widget
  participant Api as ApiService
  participant Client as ApiHttpClient
  participant Backend as Backend API
  participant Model as Model / parser

  Page->>Api: panggil method fitur
  Api->>Api: baca BASE_URL, token, dan konfigurasi request
  Api->>Client: kirim HTTP request
  Client->>Backend: request dengan header/auth/multipart
  Backend-->>Client: response JSON atau error
  Client-->>Api: response ter-normalisasi
  Api->>Model: parse response ke model
  Model-->>Page: data, empty state, atau error state
```

`ApiService` adalah pusat kontrak HTTP. Perubahan endpoint sebaiknya dilakukan di sana, lalu model/parser dan test diperbarui bersama. Page tidak seharusnya menyebarkan URL endpoint atau membaca credential langsung.

## Data lokal dan draft

Draft editor dapat melewati beberapa media penyimpanan:

1. State editor dikelola oleh page/panel dan helper editor di `lib/utils/`.
2. Data yang perlu bertahan disimpan melalui `DatabaseHelper` di `lib/db/` atau cache service yang sesuai.
3. Preference sederhana, token, dan flag aplikasi disimpan dengan `SharedPreferences`.
4. Gambar atau hasil export ditulis ke storage platform melalui helper media.
5. Jika tersedia, draft remote disinkronkan melalui `ApiService` dan tetap memiliki fallback lokal.

Jangan menganggap data lokal sebagai source of truth untuk data server. Saat mengubah schema SQLite atau format draft, periksa migration, data lama, mode offline, dan alur sinkronisasi.

## Batas integrasi eksternal

```mermaid
flowchart LR
  UI["Pages / Widgets"] --> API["ApiService"]
  API --> REST["PhyBatik Backend"]
  UI --> AUTH["Google Sign-In"]
  UI --> FB["Firebase Core / Analytics / Messaging"]
  UI --> MEDIA["Camera / Gallery / ML Kit / Vision"]
  API --> PREFS["SharedPreferences"]
  UI --> DB["SQLite / Local files"]
```

- `.env` menyediakan `BASE_URL`, OAuth client ID, API key, dan konfigurasi endpoint yang dibutuhkan runtime.
- Firebase project dipilih dari konfigurasi platform dan build mode.
- Android/iOS menangani permission, signing, URL scheme, notification, dan capability native.
- Backend API tetap menjadi pemilik data akun, koleksi remote, produk, order, pembayaran, dan notifikasi server.

## Panduan perubahan

| Kebutuhan | Mulai dari |
| --- | --- |
| Menambah halaman atau flow navigasi | `lib/pages/`, lalu daftarkan route di `lib/routes.dart` jika diperlukan. |
| Mengubah komponen visual reusable | `lib/widgets/` dan test widget yang terkait. |
| Menambah endpoint atau mengubah auth/header | `lib/utils/api_service.dart`, `api_http_client*.dart`, model, dan API test. |
| Mengubah draft atau penyimpanan offline | `lib/db/`, service cache di `lib/utils/`, lalu uji migrasi dan back/forward flow. |
| Menambah event notifikasi atau analytics | Service Firebase di `lib/utils/` dan konfigurasi platform. |
| Mengubah teks aplikasi | File `lib/l10n/*.arb`, lalu jalankan generator localization bila diperlukan. |
| Mengubah dokumentasi | `docs-site/src/content/docs/`, kemudian jalankan `npm run build` dari `docs-site/`. |

Untuk alur waktu startup yang lebih rinci, lihat [Alur awal aplikasi](/mulai/alur-startup/). Untuk pembagian folder dan entry point, lihat [Struktur proyek](/mulai/struktur-proyek/).

**Source:** `lib/main.dart`, `lib/routes.dart`, `lib/utils/api_service.dart`, `lib/utils/api_http_client.dart`, `lib/db/database_helper.dart`, `lib/models/`, konfigurasi `android/` dan `ios/`, serta `pubspec.yaml`.
