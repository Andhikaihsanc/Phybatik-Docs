---
draft: false
title: Native bridge dan background removal
---

```mermaid
flowchart TD
  A["Flutter image bytes"] --> B["MethodChannel"]
  B --> C{"Platform"}
  C --> D["Android ML Kit"]
  C --> E["iOS Core ML / Vision"]
  D --> F["RGBA result"]
  E --> F
  F --> G["Flutter image processing"]
```

Android mendaftarkan `MethodChannel` pada `MainActivity.kt`; iOS mengonfigurasi channel dan `BackgroundRemover.swift`. Fitur ini memerlukan permission dan model native yang sesuai platform.

**Source:** `android/app/src/main/kotlin/.../MainActivity.kt`, `ios/Runner/AppDelegate.swift`, `ios/Runner/Backgroundremover.swift`, `ios/Runner/DeepLabV3.mlmodel`.
