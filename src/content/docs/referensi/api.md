---
draft: false
title: Endpoint API
---

API reference rinci harus dibangun dari method dan parser di `ApiService`, bukan menebak endpoint dari nama layar. Kelompok operasi yang terlihat:

- guest dan authentication
- profile dan address
- motif, draft, collection, template
- product, mockup, cart, shipping, order
- community dan upload
- notification dan device token
- Batik Lens identify, feedback, dan image upload

Untuk setiap endpoint final, dokumentasi perlu memuat method, path, auth mode, body, response, error, dan test contract.

:::note
Kontrak backend resmi belum berada di repository ini. Endpoint path final perlu dikonfirmasi dengan backend owner sebelum halaman ini dibuat lebih spesifik.
:::

**Source:** `lib/utils/api_service.dart`, `test/*api_contract_test.dart`.
