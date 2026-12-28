---
draft: false
title: Konsep
description: Keputusan teknis lintas fitur pada aplikasi PhyBatik.
---

Keputusan teknis lintas fitur yang dapat ditelusuri ke source, dependency, dan test.

## Hubungan konsep

```mermaid
flowchart TD
  UI["Pages & widgets"] --> State["State management"]
  State --> Network["Networking"]
  State --> Local["Local persistence"]
  Network --> Error["Error handling"]
  Local --> Error
  Error --> UX["Loading / empty / error UI"]
  Network --> Model["Models & parsing"]
  Model --> UI
```

Konsep di sini menjelaskan keputusan lintas fitur. Detail screen, endpoint, dan konfigurasi tetap berada di halaman Fitur, Integrasi, dan Referensi.

## Desain kode

| Halaman | Yang dibahas |
| --- | --- |
| [Manajemen state](./state-management/) | `StatefulWidget`, `ValueNotifier`, service singleton, dan `RouteAware`. |
| [Lapisan jaringan](./networking/) | `ApiService`, header auth/guest, HTTP client, dan parser model. |
| [Penanganan error](./error-handling/) | Boundary error, loading/empty state, dan checklist implementasi. |

## Perilaku aplikasi

| Halaman | Yang dibahas |
| --- | --- |
| [Platform dan responsive layout](./mobile-vs-tablet/) | Package ID, layout responsive, storage, konfigurasi Batik Lens, dan validasi platform. |
