---
draft: false
title: Integrasi
description: Dependency, API, dan integrasi native yang benar-benar direferensikan oleh source PhyBatik.
---

Daftar integrasi yang direferensikan oleh dependency, Dart source, atau native source pada repository mobile-app.

## Peta integrasi

```mermaid
flowchart TD
  App["Flutter app"] --> Config[".env + Firebase options"]
  App --> Api["ApiService"]
  App --> Auth["Google Sign-In"]
  App --> Push["Firebase Messaging"]
  App --> Media["Camera / Gallery / ML Kit"]
  App --> Location["Map / Geolocator / Geocoding"]
  App --> Web["WebView / YouTube / URL launcher"]
  Api --> Backend["PhyBatik REST API"]
  Push --> Functions["Firebase Functions"]
  Media --> Native["Android / iOS native APIs"]
```

Setiap integrasi memiliki boundary di `lib/utils/` atau konfigurasi platform. Page memanggil service tersebut dan tidak seharusnya mengakses SDK native atau endpoint backend secara langsung.

## Firebase & akun

| Halaman | Yang dibahas |
| --- | --- |
| [Firebase](./firebase/) | Firebase Core saat startup, Analytics navigator observer, dan Messaging. |
| [Google Sign-In](./google-sign-in/) | OAuth Google dan penerusan hasil ke endpoint login Google. |
| [Notifikasi dan deep link](./notifikasi-dan-deeplink/) | `app_links`, `DeepLinkService`, push notification, dan local reminder. |

## API & platform

| Halaman | Yang dibahas |
| --- | --- |
| [REST API backend](./api-backend/) | `ApiService`, `api_http_client.dart`, dan boundary test kontrak. |
| [Media dan lokasi](./media-lokasi/) | Kamera, image picker/cropper, peta, geolocator, geocoding, dan permission. |
| [Native bridge dan background removal](./native-bridge/) | `MethodChannel` ke ML Kit Android dan Core ML/Vision iOS. |
| [Web, YouTube, URL, dan sharing](./web-sharing/) | WebView in-app, YouTube iframe, URL launcher, dan Share Plus. |
