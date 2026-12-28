---
draft: false
title: Alur awal aplikasi
---

```mermaid
sequenceDiagram
  participant OS as Platform
  participant Main as main.dart / Env
  participant Services as Deferred services
  participant App as MaterialApp
  OS->>Main: ensureInitialized
  Main->>Main: preserve native splash
  Main->>Main: load dotenv + Firebase
  Main->>Services: deep link / date / orientation
  Main->>App: runApp
  App->>Services: notifications / token / guest / analytics
  App->>App: remove splash after first frame
```

Startup inti menyiapkan Firebase, `.env`, deep link, localization date, orientation, dan responsive device type. Sebagian service diinisialisasi setelah `runApp` agar render awal tidak menunggu seluruh service.

**Source:** `lib/main.dart`, `lib/utils/deep_link_service.dart`, `lib/utils/batik_notification_service.dart`, `lib/utils/device_token_registration_service.dart`, `lib/utils/draft_reminder_service.dart`.
