---
draft: false
title: Firebase
---

Firebase Core diinisialisasi pada startup. Firebase Analytics dipasang sebagai navigator observer. Firebase Messaging dipakai oleh service notifikasi dan device token.

Build mode memilih konfigurasi Firebase production atau development melalui dua file generated options. Nilai project ID dan credential tidak ditampilkan di sini.

**Source:** `lib/main.dart`, `lib/firebase_options.dart`, `lib/firebase_options_dev.dart`, `lib/utils/analytics_service.dart`, `lib/utils/batik_notification_service.dart`.
