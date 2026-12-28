---
draft: false
title: Rilis
description: Minimum catatan rilis dan sumber versi aplikasi PhyBatik.
---

Ringkasan yang perlu disertakan saat menyiapkan rilis Android atau iOS.

## Alur rilis

```mermaid
flowchart LR
  Source["Source + pubspec version"] --> Check["Format + analyze + test"]
  Check --> Env["Pilih environment / BASE_URL"]
  Env --> Build["Build Android atau iOS"]
  Build --> Smoke["Smoke test pada device"]
  Smoke --> Notes["Release notes + known issues"]
  Notes --> Distribute["Distribusi oleh owner release"]
```

## Catatan rilis minimum

- Target: Android atau iOS pada repository mobile-app.
- Version/build number dari `pubspec.yaml` repository target.
- Perubahan user-facing.
- Perubahan API/data migration.
- Hasil test dan device smoke test.
- Environment yang dipakai tanpa menulis nilainya.
- Known issue dan rollback path.

:::note
Nomor versi dan build number harus diambil dari `pubspec.yaml` saat release, bukan dari dokumen lama.
:::

## Selanjutnya

Lihat [Alur rilis](/mulai/alur-rilis/) untuk quality gate dan [Versi dan cabang](/referensi/versi-dan-cabang/) untuk aturan branch dan perubahan.

**Source:** `pubspec.yaml`, `README.md`, `.gitlab-ci.yml`, `android/`, dan `ios/`.
