---
draft: false
title: REST API backend
---

`ApiService` memusatkan request HTTP untuk auth, guest, profile, motif, koleksi, produk, cart, alamat, ongkir, order, notifikasi, dan Batik Lens. `api_http_client.dart` menjadi boundary HTTP client yang dapat diganti pada test.

Base URL dibaca dari `BASE_URL` atau `--dart-define`. Endpoint yang dikonfigurasi melalui environment tidak ditulis beserta nilainya di dokumentasi.

**Source:** `lib/utils/api_service.dart`, `lib/utils/api_http_client.dart`, `test/*api_contract_test.dart`.
