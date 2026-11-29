# Point of Sale (POS)

Aplikasi kasir berbasis web untuk toko dan restoran, dibuat dengan Laravel 12, Inertia.js 2, dan React 18.

## Tech Stack

- Backend: Laravel 12 (PHP 8.2+)
- Frontend: React 18, Inertia.js 2
- Styling: Tailwind CSS 4
- Build tool: Vite 7
- Pustaka: Lucide React, Recharts

## Fitur

### Terminal Kasir
- Katalog produk dengan filter kategori dan pencarian teks langsung.
- Keranjang pesanan dengan pembatasan jumlah sesuai stok tersedia.
- Pembayaran tunai dan QRIS, perhitungan kembalian otomatis, serta PPN 11%.
- Cetak struk thermal 58mm lewat dialog cetak browser.

### Pengelolaan Stok
- Pemotongan stok otomatis saat transaksi selesai.
- Pengembalian stok otomatis saat admin membatalkan transaksi.
- Peringatan stok menipis ketika sisa produk 10 unit atau kurang.

### Dashboard Admin
- Metrik omzet harian, jumlah transaksi harian, dan penjualan bulanan.
- Grafik tren penjualan 7 hari terakhir.
- Daftar lima produk terlaris hari ini.
- Tabel pemantauan stok menipis.

### Manajemen Produk dan Staf
- Manajemen produk: tambah, edit, dan hapus produk dengan kategori, harga jual, harga modal (HPP), serta upload foto.
- Manajemen staf: tambah dan kelola akun kasir.
- Riwayat transaksi: filter data berdasarkan rentang tanggal, metode bayar, status pesanan, dan nomor invoice.

## Akun Bawaan

Seeder database membuat dua akun default:

- Admin: `admin@example.com` / `password123`
- Kasir: `cashier@example.com` / `password123`

Akun admin memiliki akses penuh ke `/admin/dashboard`, katalog produk, riwayat transaksi, dan manajemen staf. Akun kasir langsung diarahkan ke terminal kasir di `/cashier`.

## Instalasi

1. Clone repositori:

   ```bash
   git clone https://github.com/knardd/point-of-sale.git
   cd point-of-sale
   ```

2. Pasang dependensi:

   ```bash
   composer install
   npm install
   ```

3. Siapkan environment:

   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

   Sesuaikan pengaturan koneksi database di file `.env`.

4. Jalankan migrasi dan seeder:

   ```bash
   php artisan migrate --seed
   ```

5. Buat tautan storage untuk foto produk:

   ```bash
   php artisan storage:link
   ```

## Menjalankan Aplikasi

Jalankan server backend, queue worker, logs, dan Vite secara bersamaan:

```bash
composer run dev
```

Atau jalankan server dan compiler frontend di terminal terpisah:

```bash
php artisan serve
npm run dev
```

Build aset frontend untuk kebutuhan produksi:

```bash
npm run build
```

## Struktur Direktori

- `app/Http/Controllers`: Controller backend untuk transaksi kasir, produk, dan manajemen akun kasir.
- `app/Models`: Model Eloquent (`Product`, `Category`, `Transaction`, `TransactionDetail`, `User`).
- `resources/js/Pages/POS`: Tampilan antarmuka terminal kasir.
- `resources/js/Pages/Admin`: Halaman dashboard, katalog produk, data kasir, dan riwayat transaksi.
- `resources/js/Components/POS`: Komponen kasir (sidebar keranjang, modal pembayaran, template struk).
- `resources/js/Hooks/useCart.js`: State keranjang dan validasi jumlah stok di sisi client.
- `database/migrations`: Definisi skema tabel database.
