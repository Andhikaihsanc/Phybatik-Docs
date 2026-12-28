---
draft: false
title: File konfigurasi
description: Peta file konfigurasi aplikasi, platform, CI, dan dokumentasi tanpa nilai credential.
---

Peta file konfigurasi yang direferensikan oleh source. Hanya nama/path yang dicantumkan; nilai secret tidak ditampilkan.

| Area | Path |
| --- | --- |
| Paket & versi | `pubspec.yaml`, `pubspec.lock` |
| Analisis | `analysis_options.yaml` |
| Lokalisasi | `l10n.yaml`, `lib/l10n/app_id.arb`, `lib/l10n/app_en.arb` |
| Environment | `.env.example` (template variant/kontrak; nilai asli tidak disimpan) |
| Firebase Dart | `lib/firebase_options.dart`, `lib/firebase_options_dev.dart` |
| Firebase tool | `firebase.json` |
| Android | `android/app/build.gradle.kts`, `android/app/src/main/AndroidManifest.xml` |
| iOS | `ios/Runner/Info.plist`, `ios/Runner.xcodeproj/` |
| Icon launcher | `flutter_launcher_icons.yaml` |
| App links / AASA | `deeplink/assetlinks.json`, `deeplink/apple-app-site-association`, `deeplink/landing-karya.html` |
| CI | `.gitlab-ci.yml` (hanya deploy GitLab Pages dari `docs/development/`) |
| Dokumentasi | `docs-site/astro.config.mjs`, `docs-site/src/content.config.ts`, `docs-site/src/styles/custom.css` |

Untuk variabel environment, lihat [Lingkungan](/referensi/environment/); untuk rilis, lihat [Alur rilis](/mulai/alur-rilis/).

**Source:** root repository `Project/mobile-app` dan `docs-site/`.
