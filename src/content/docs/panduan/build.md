---
draft: false
title: Build Android dan iOS
---

## Android

```bash
flutter build apk --release --dart-define=BASE_URL=<environment-url>
flutter build appbundle --release --dart-define=BASE_URL=<environment-url>
```

## iOS

```bash
flutter build ios --release --no-codesign --dart-define=BASE_URL=<environment-url>
```

## Verifikasi

Periksa application/bundle ID, Firebase config, permission, OAuth scheme, signing configuration, dan endpoint environment. Nilai URL dan credential tidak dicantumkan di dokumentasi.

**Source:** `README.md`, `android/`, `ios/`, `pubspec.yaml`.
