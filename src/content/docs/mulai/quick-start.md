---
draft: false
title: Mulai cepat
---

## Tujuan

Menjalankan aplikasi PhyBatik secara lokal tanpa memasukkan credential ke dokumentasi atau repository.

## Prasyarat

- Flutter stable yang kompatibel dengan Dart SDK `^3.7.2`.
- Android Studio/SDK untuk Android atau Xcode untuk iOS.
- Device/emulator yang terdeteksi Flutter.
- File `.env` lokal yang disediakan secara aman oleh pemilik environment.

## Langkah

### 1. Dapatkan source code

Clone repository, lalu masuk ke direktori project. Gunakan branch kerja yang ditentukan oleh tim; `main` adalah branch utama repository ini.

```bash
git clone https://gitlab.com/phybatik/mobile-app.git
cd mobile-app
git checkout main
```

Yang harus terlihat: `git branch` menandai branch aktif dengan `* main`.

### 2. Install dependencies

Jalankan perintah berikut dari root repository:

```bash
flutter pub get
```

Yang harus terlihat: `Got dependencies!` dan proses selesai dengan exit code `0`.

### 3. Buat file environment

Project memuat konfigurasi runtime dari `.env`. Salin template lokal, lalu isi nilainya menggunakan credential yang diberikan pemilik environment.

```bash
cp .env.example .env
```

File `.env` harus berada di root repository. Jangan commit file tersebut karena dapat berisi credential atau endpoint environment.

### 4. Periksa device atau emulator

Pastikan Android emulator, iOS simulator, atau device fisik sudah aktif, kemudian periksa apakah Flutter dapat menemukannya:

```bash
flutter devices
```

Yang harus terlihat: setidaknya satu device dengan status yang dapat digunakan.

### 5. Jalankan aplikasi

Ganti `<device-id>` dengan ID dari langkah sebelumnya:

```bash
flutter run -d <device-id>
```

Untuk memilih backend secara eksplisit, gunakan `--dart-define=BASE_URL=...` tanpa menuliskan nilainya ke source code:

```bash
flutter run -d <device-id> --dart-define=BASE_URL=<backend-url>
```

## Hasil yang diharapkan

Aplikasi terbuka pada shell utama dan tidak menampilkan error konfigurasi environment. Login, data remote, dan fitur yang memerlukan API akan bekerja jika nilai `.env` serta backend yang dipilih valid.

## Verifikasi

```bash
flutter analyze
flutter test
```

Jika kedua perintah selesai tanpa error, setup lokal siap digunakan untuk pengembangan.

## Penanganan error

- `BASE_URL is not set`: pastikan `.env` sudah dibuat di root repository dan berisi `BASE_URL`, atau berikan nilai melalui `--dart-define`.
- `Got dependencies!` tidak muncul: pastikan perintah dijalankan dari root repository, lalu ulangi `flutter pub get`.
- Device tidak terdeteksi: buka emulator/device lalu ulangi `flutter devices`.
- Firebase gagal init: cocokkan file konfigurasi platform dengan application/bundle ID target.

## Langkah berikutnya

- Pelajari [struktur proyek](/mulai/struktur-proyek/) untuk menemukan lokasi fitur dan service.
- Ikuti [panduan menjalankan di perangkat](/panduan/menjalankan-perangkat/) untuk detail target platform.
- Baca [panduan testing](/panduan/testing/) sebelum mengirim perubahan.

## Cheat sheet

```bash
git clone https://gitlab.com/phybatik/mobile-app.git
cd mobile-app
git checkout main
flutter pub get
cp .env.example .env
flutter devices
flutter run -d <device-id>
```

**Source:** `pubspec.yaml`, `lib/main.dart`, `lib/utils/api_service.dart`, `lib/firebase_options*.dart`.
