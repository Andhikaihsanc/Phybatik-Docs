---
draft: false
title: Penyimpanan lokal
---

SQLite dipakai untuk draft dan data lokal editor melalui `DatabaseProvider`, `DatabaseSchema`, dan `DatabaseHelper`. SharedPreferences menyimpan nilai ringan seperti token, guest ID, cache, preferensi, dan status onboarding/coachmark. File dan image path dikelola melalui path provider/helper yang relevan.

Perubahan schema harus additive atau memiliki migration yang aman terhadap database lama.

**Source:** `lib/db/database.dart`, `lib/db/database_schema.dart`, `lib/db/database_helper.dart`, `lib/utils/api_service.dart`, `lib/utils/*cache*`.
