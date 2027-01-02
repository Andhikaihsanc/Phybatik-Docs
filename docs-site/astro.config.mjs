import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.phybatik.co.id',
  integrations: [
    starlight({
      title: 'Dokumentasi PhyBatik',
      description:
        'Cara kerja aplikasi PhyBatik, cara menjalankannya, dan cara merilisnya.',
      locales: { root: { label: 'Indonesia', lang: 'id' } },
      defaultLocale: 'root',
      customCss: ['./src/styles/custom.css'],
      expressiveCode: false,
      head: [
        {
          tag: 'script',
          attrs: { type: 'module', src: '/mermaid-init.js' },
        },
      ],
      logo: {
        src: './src/assets/phybatik.png',
        alt: 'PhyBatik',
        replacesTitle: true,
      },
      sidebar: [
        {
          label: 'Mulai',
          items: [
            { label: 'Gambaran umum', link: '/mulai/' },
            { label: 'Mulai cepat', link: '/mulai/quick-start/' },
            { label: 'Struktur proyek', link: '/mulai/struktur-proyek/' },
            { label: 'Arsitektur', link: '/mulai/arsitektur/' },
            { label: 'Alur awal aplikasi', link: '/mulai/alur-startup/' },
          ],
        },
        {
          label: 'Fitur',
          items: [
            { label: 'Fitur', link: '/fitur/' },
            {
              label: 'Mulai awal & akun',
              items: [
                { label: 'Autentikasi', link: '/fitur/autentikasi/' },
                {
                  label: 'Profil dan pengaturan',
                  link: '/fitur/profil-dan-pengaturan/',
                },
                { label: 'Alamat dan peta', link: '/fitur/alamat-dan-peta/' },
                { label: 'Notifikasi', link: '/fitur/notifikasi/' },
              ],
            },
            {
              label: 'Beranda & eksplorasi',
              items: [
                {
                  label: 'Beranda dan navigasi',
                  link: '/fitur/home-dan-navigasi/',
                },
                { label: 'Batik Hari Ini', link: '/fitur/batik-hari-ini/' },
                { label: 'Batik Lens', link: '/fitur/batik-lens/' },
                { label: 'Filobatik', link: '/fitur/filobatik/' },
                { label: 'UMKM dan lokasi', link: '/fitur/umkm/' },
                { label: 'Panduan dan video', link: '/fitur/panduan-dan-video/' },
              ],
            },
            {
              label: 'Kreasi & editor',
              items: [
                { label: 'Kreasi dan draft', link: '/fitur/kreasi-dan-draft/' },
                { label: 'Editor Nithik', link: '/fitur/nithik/' },
                { label: 'Template Nithik', link: '/fitur/nithik-template/' },
                { label: 'Editor Klowong', link: '/fitur/klowong/' },
                { label: 'Editor Isen', link: '/fitur/isen/' },
                { label: 'Mockup produk', link: '/fitur/mockup/' },
                { label: 'Upload kreasi', link: '/fitur/upload-kreasi/' },
              ],
            },
            {
              label: 'Belanja & komunitas',
              items: [
                { label: 'Keranjang', link: '/fitur/keranjang/' },
                { label: 'Checkout dan pembayaran', link: '/fitur/checkout/' },
                { label: 'Pesanan', link: '/fitur/pesanan/' },
                { label: 'Komunitas', link: '/fitur/komunitas/' },
              ],
            },
          ],
        },
        {
          label: 'Integrasi',
          items: [
            { label: 'Ringkasan', link: '/integrasi/' },
            {
              label: 'Firebase & akun',
              items: [
                { label: 'Firebase', link: '/integrasi/firebase/' },
                { label: 'Google Sign-In', link: '/integrasi/google-sign-in/' },
                {
                  label: 'Notifikasi dan deep link',
                  link: '/integrasi/notifikasi-dan-deeplink/',
                },
              ],
            },
            {
              label: 'API & platform',
              items: [
                { label: 'REST API backend', link: '/integrasi/api-backend/' },
                { label: 'Media dan lokasi', link: '/integrasi/media-lokasi/' },
                {
                  label: 'Native bridge dan background removal',
                  link: '/integrasi/native-bridge/',
                },
                {
                  label: 'Web, YouTube, URL, dan sharing',
                  link: '/integrasi/web-sharing/',
                },
              ],
            },
          ],
        },
        {
          label: 'Panduan',
          items: [
            { label: 'Panduan', link: '/panduan/' },
            {
              label: 'Jalankan di perangkat',
              link: '/panduan/menjalankan-perangkat/',
            },
            { label: 'Buat fitur', link: '/panduan/menambah-fitur/' },
            { label: 'Jalankan tes dan cek', link: '/panduan/testing/' },
            { label: 'Build Android dan iOS', link: '/panduan/build/' },
            {
              label: 'Deployment dokumentasi dan aplikasi',
              link: '/panduan/deployment/',
            },
          ],
        },
        { label: 'Kontribusi', link: '/kontribusi/' },
        {
          label: 'Referensi',
          items: [
            { label: 'Referensi', link: '/referensi/' },
            {
              label: 'Aplikasi',
              items: [
                { label: 'Endpoint API', link: '/referensi/api/' },
                { label: 'Lingkungan', link: '/referensi/environment/' },
                { label: 'Tumpukan teknologi', link: '/referensi/tech-stack/' },
                {
                  label: 'Penyimpanan lokal',
                  link: '/referensi/penyimpanan-lokal/',
                },
                { label: 'Lokalisasi', link: '/referensi/lokalisasi/' },
                { label: 'Glosarium produk', link: '/referensi/glosarium/' },
              ],
            },
            {
              label: 'Repositori & rilis',
              items: [
                {
                  label: 'Versi dan cabang',
                  link: '/referensi/versi-dan-cabang/',
                },
                { label: 'Skrip', link: '/referensi/skrip/' },
                {
                  label: 'File konfigurasi',
                  link: '/referensi/file-konfigurasi/',
                },
              ],
            },
          ],
        },
        {
          label: 'Konsep',
          items: [
            { label: 'Konsep', link: '/konsep/' },
            {
              label: 'Desain kode',
              items: [
                { label: 'Manajemen state', link: '/konsep/state-management/' },
                { label: 'Lapisan jaringan', link: '/konsep/networking/' },
                { label: 'Penanganan error', link: '/konsep/error-handling/' },
              ],
            },
            {
              label: 'Perilaku aplikasi',
              items: [
                {
                  label: 'Platform dan responsive layout',
                  link: '/konsep/mobile-vs-tablet/',
                },
              ],
            },
          ],
        },
        { label: 'Pemecahan masalah', link: '/pemecahan-masalah/' },
        {
          label: 'Rilis',
          items: [
            { label: 'Ringkasan rilis', link: '/rilis/' },
            { label: 'Alur rilis', link: '/mulai/alur-rilis/' },
          ],
        },
      ],
    }),
  ],
});
