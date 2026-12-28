---
draft: false
title: Alur rilis
---

```mermaid
flowchart TD
  A["Perubahan source"] --> B["Format dan analyze"]
  B --> C["Test terkait"]
  C --> D["Review Android + iOS"]
  D --> E["Build target"]
  E --> F["Validasi environment"]
  F --> G["Signing / archive"]
  G --> H["Distribusi release"]
```

Diagram ini menjelaskan quality gate yang dapat diverifikasi dari tooling dan konfigurasi repository. Tahap distribusi store, approval, dan signing owner belum sepenuhnya tercatat di source.

:::note
Apakah alur resmi release menggunakan GitLab CI, proses manual, atau keduanya? Detail ini perlu dikonfirmasi agar halaman Releases tidak mengarang prosedur.
:::

**Source:** `pubspec.yaml`, `.gitlab-ci.yml`, `android/`, `ios/`, `README.md`.
