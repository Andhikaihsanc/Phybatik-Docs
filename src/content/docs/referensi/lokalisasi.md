---
draft: false
title: Lokalisasi
description: Konfigurasi ARB, bahasa default, dan pemakaian Accept-Language pada PhyBatik.
---

PhyBatik memakai Flutter localizations dengan bahasa default `id` dan dukungan `en`.

| Item | Nilai / path yang terlihat di source |
| --- | --- |
| Generator | `l10n.yaml` |
| `arb-dir` | `lib/l10n` |
| `template-arb-file` | `app_id.arb` |
| File ARB | `lib/l10n/app_id.arb`, `lib/l10n/app_en.arb` |
| Output dart | `app_localizations.dart`, `app_localizations_id.dart`, `app_localizations_en.dart` |
| Class | `AppLocalizations`, `AppLocalizationsId`, `AppLocalizationsEn` |
| `preferred-supported-locales` | `id` |
| Helper lookup | `appLocalizationsOf` di `lib/l10n/localization_helpers.dart` |
| Preferensi user | `LanguagePreferences` di `lib/utils/language_preferences.dart` |

## Preferensi bahasa

- Key SharedPreferences: `app_language`.
- Default: `id`; nilai yang didukung: `{'id', 'en'}`.
- `LanguagePreferences.languageNotifier` adalah `ValueNotifier<String>` yang ikut diperbarui saat `load()` atau `save()`.
- Nilai bahasa yang tersimpan juga dipakai global API client untuk header `Accept-Language` pada setiap request melalui `ApiService`.

## Halaman terkait

`lib/pages/bahasa_page.dart` menyediakan pilihan bahasa aplikasi. Untuk keterangan layout dan target platform, lihat [Platform dan responsive layout](/konsep/mobile-vs-tablet/).

**Source:** `l10n.yaml`, `lib/l10n/`, `lib/utils/language_preferences.dart`, `lib/pages/bahasa_page.dart`, test terkait.
