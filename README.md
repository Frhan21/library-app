# 📚 Sistem Informasi Perpustakaan (Library Management Dashboard)

Aplikasi frontend modern untuk **Sistem Informasi Perpustakaan**, difokuskan pada Dashboard Admin untuk mengelola keseluruhan operasional perpustakaan. Dibangun dengan memprioritaskan arsitektur yang _scalable_, _maintainable_, dan _type-safe_.

## ✨ Fitur Utama

- **📊 Dashboard Analytics**: Tinjauan ringkas mengenai statistik perpustakaan.
- **📚 Kelola Buku**: CRUD data buku beserta ketersediaan stok.
- **📑 Kelola Kategori**: CRUD kategori dan klasifikasi buku.
- **✍️ Kelola Penulis (Author)**: Manajemen data penulis buku.
- **🏢 Kelola Penerbit (Publisher)**: Manajemen data penerbit buku.
- **🤝 Peminjaman (Loans)**: Pencatatan dan pelacakan transaksi peminjaman buku.
- **💰 Denda (Fines)**: Manajemen denda keterlambatan pengembalian buku.

## 🛠 Tech Stack

Aplikasi ini menggunakan teknologi ekosistem React modern yang sesuai dengan *best practices*:

- **Framework**: Next.js 15 (App Router)
- **Library UI**: React 19
- **Bahasa Pemrograman**: TypeScript
- **Styling**: Tailwind CSS & Shadcn UI
- **Ikon**: Lucide React Icons
- **State Management (Data Fetching)**: TanStack Query (React Query)
- **Manajemen Form**: React Hook Form
- **Validasi Skema**: Zod
- **HTTP Client**: Axios

## 📂 Struktur Proyek

Aplikasi dirancang dengan pendekatan *Feature-based architecture*:
- `/app` - Konfigurasi rute Next.js App Router (Halaman Dashboard, Login, dll).
- `/components` - Komponen React yang dapat digunakan ulang (Reusables seperti `DataTable`, `ConfirmDialog`, `Sidebar`, form, dll).
- `/service` - Layanan API tersentralisasi, dipisahkan per-entitas (*book*, *author*, *category*, dll).
- `/types` - Definisi antarmuka (*Interface*) TypeScript untuk memastikan integritas data dari *request* maupun *response*.
- `/lib` - Utilitas pendukung, termasuk konfigurasi _instance_ Axios.

## 🚀 Cara Menjalankan Aplikasi di Local

1. **Pastikan prasyarat terinstal**
   - Node.js versi 18 atau lebih baru.
   - Package manager (`npm`, `yarn`, atau `pnpm`).

2. **Instal seluruh depedensi**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment Variable**
   Salin file `.env.example` ke `.env` (atau buat file `.env` baru).
   Pastikan variabel berikut ada:
   ```env
   NEXT_PUBLIC_API_URL="/api"
   ```

4. **Konfigurasi Proxy Backend**
   Aplikasi menggunakan konfigurasi *proxy/rewrites* pada `next.config.ts` untuk mem-bypass kendala CORS antara frontend dan backend.
   Pastikan port backend diatur dengan benar pada file `next.config.ts` (secara default menunjuk ke `http://localhost:8001/api/v1`).

5. **Jalankan Development Server**
   ```bash
   npm run dev
   ```
   Aplikasi sekarang berjalan di [http://localhost:3000](http://localhost:3000).

## 📝 Aturan Kode (Code Rules)

- **Strict TypeScript**: Semua kode menggunakan TS, tidak diperkenankan menggunakan `any`.
- **Client & Server Components**: Bijak dalam menggunakan Server Component (untuk halaman statis) dan Client Component (hanya ketika butuh interaktivitas / _hooks_ React).
- **Service Layer Pattern**: Akses menuju HTTP/API tidak dilakukan secara langsung melalui komponen, melainkan dilewatkan melalui layer _service_.
- **Composition Pattern**: Komponen dibuat menggunakan pola _composition_ dibandingkan dengan *prop drilling*.
