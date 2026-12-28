---
draft: false
title: Manajemen state
---

State dikelola terutama di `StatefulWidget`, `ValueNotifier`, service singleton, dan lifecycle `RouteAware`. Tidak ditemukan framework state-management eksternal pada dependency utama.

Pola yang perlu dipertahankan:

- state UI lokal berada di page/widget;
- state lintas layar penting dipusatkan pada service/notifier;
- persistence dipisahkan ke database/repository;
- route arguments digunakan untuk konteks pembukaan layar.

**Source:** `lib/pages/`, `lib/utils/`, `lib/widgets/`, `pubspec.yaml`.
