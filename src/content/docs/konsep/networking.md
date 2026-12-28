---
draft: false
title: Lapisan jaringan
---

```mermaid
flowchart TD
  A["Page"] --> B["ApiService"]
  B --> C["Auth / guest headers"]
  C --> D["HTTP client"]
  D --> E["Backend"]
  E --> F["JSON response"]
  F --> G["Model parser"]
  G --> A
```

Request API memakai HTTP client terpusat, header auth/guest, timeout pada flow tertentu, normalisasi image URL, dan parser model. Client dapat di-inject pada test kontrak.

**Source:** `lib/utils/api_service.dart`, `lib/utils/api_http_client.dart`, `lib/utils/global_header_client.dart`, `lib/models/`.
