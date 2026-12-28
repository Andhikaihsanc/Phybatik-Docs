---
draft: false
title: Versi dan cabang
description: Branch kerja, aturan perubahan, dan sumber versi aplikasi PhyBatik.
---

## Repository dan branch

Repository ini adalah `phybatik/mobile-app`. Branch utama yang tersedia untuk pengembangan saat ini adalah `main`; gunakan branch kerja terpisah untuk perubahan yang akan direview.

```mermaid
gitGraph
  commit id: "main"
  branch feature/example
  checkout feature/example
  commit id: "implementasi"
  commit id: "test + docs"
  checkout main
  merge feature/example id: "review / merge"
```

## Versi

Nomor versi dan build number dibaca dari field `version` pada `pubspec.yaml` repository ini saat rilis. Lihat [Rilis](/rilis/).

## Aturan perubahan

- Perubahan fitur perlu dicek pada seluruh platform yang terdampak.
- Perubahan layout harus diuji pada Android dan iOS yang terdampak.
- Perubahan API harus memperbarui service, model, dan test kontrak pada target yang terdampak.
- Tinjau [Kontribusi](/kontribusi/) sebelum merge.

**Source:** `pubspec.yaml`, `lib/pages/`, `lib/models/`, `lib/utils/`, dan branch repository ini.
