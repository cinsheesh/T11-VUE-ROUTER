# Tugas 11 - Front End Dasar (Vue)

## Identitas

- **Nama:** Cindy Natasya Aulia Putri
- **NIM:** F1D202310109
- **Tema Data:** Menu Kafe
- **Nama Aplikasi:** Hug in a Mug

## Cara Menjalankan

1. Buka folder `T11-VUE-ROUTER` melalui Visual Studio Code.
2. Buka terminal pada direktori proyek.
3. Install seluruh dependency dengan perintah:

   ```bash
   npm install
   ```

4. Jalankan aplikasi menggunakan perintah:

   ```bash
   npm run dev
   ```

5. Buka alamat yang muncul pada terminal, biasanya `http://localhost:5173/`.
6. Untuk memeriksa hasil build produksi, jalankan:

   ```bash
   npm run build
   ```

   Jika proses berhasil, Vite akan membuat folder `dist/`. Folder `dist/` tidak perlu diunggah ke GitHub.

## Halaman dan Rute

| Rute | Halaman | Keterangan |
|---|---|---|
| `/` | Beranda | Menampilkan sambutan dan tautan menuju daftar menu serta halaman tentang. |
| `/menu` | Daftar Menu | Menampilkan seluruh data menu menggunakan `v-for` dan `:key`. Setiap menu memiliki tautan menuju halaman detail. |
| `/menu/:id` | Detail Menu | Menampilkan seluruh field menu berdasarkan ID. Jika ID tidak ditemukan, akan ditampilkan pesan dan tautan untuk kembali. |
| `/tentang` | Tentang | Menampilkan informasi kafe, nama, NIM, dan jumlah data yang dihitung dari array. |
| `/:pathMatch(.*)*` | 404 | Menampilkan halaman ketika pengguna membuka alamat yang tidak tersedia. |

Navigasi ant halaman menggunakan `RouterLink` sehingga perpindahan halaman tidak memuat ulang seluruh aplikasi. Halaman yang sedang aktif juga memiliki tampilan berbeda menggunakan class `router-link-exact-active`.

## Pengujian

Pengujian dilakukan dengan menjalankan aplikasi menggunakan `npm run dev`. Hasil pengujian disimpan dalam folder `screenshot/`.

Pastikan halaman Tentang menampilkan nama dan NIM mahasiswa.

| No. | Screenshot | Keterangan |
|---|---|---|
| 1 | ![Beranda](screenshot/01-beranda.png) | Tampilan halaman Beranda dan menu navigasi. |
| 2 | ![Daftar Menu](screenshot/02-daftar-menu.png) | Tampilan daftar menu menggunakan `v-for` dan `:key`. |
| 3 | ![Detail Menu](screenshot/03-detail-menu.png) | Tampilan detail salah satu menu. |
| 4 | ![Tentang](screenshot/04-tentang.png) | Tampilan informasi kafe, nama, NIM, dan jumlah data. |
| 5 | ![404](screenshot/05-not-found.png) | Tampilan halaman 404 ketika alamat tidak ditemukan. |
| 6 | ![Build](screenshot/06-build.png) | Hasil proses `npm run build` yang berhasil. |

Selain itu, dilakukan pengujian pada alamat `/menu/999` untuk memastikan aplikasi menampilkan pesan bahwa menu tidak ditemukan ketika ID tidak tersedia.

## Deklarasi Penggunaan AI

Dalam pengerjaan tugas ini, saya menggunakan ChatGPT sebagai alat bantu untuk memahami konsep Vue, memperbaiki susunan kode, serta memperoleh penjelasan mengenai beberapa bagian implementasi. Saya juga memeriksa dan mencoba menjalankan kode melalui Visual Studio Code dan browser agar dapat memahami fungsi serta hasil dari setiap bagian yang digunakan.

### Rincian Penggunaan AI

| Bagian | Alat AI | Penggunaan | Cara Memeriksa Hasil |
|---|---|---|---|
| Data menu (`menu.js`) | ChatGPT | Membantu menyusun contoh data menu dalam bentuk array dan menentukan field setiap data. | Memeriksa struktur data, jumlah data, dan keunikan ID. |
| Router (`router/index.js`) | ChatGPT | Membantu memahami konfigurasi rute menggunakan Vue Router. | Mencoba membuka setiap rute melalui browser. |
| Beranda dan Daftar Menu | ChatGPT | Membantu menyusun tampilan serta memahami penggunaan `v-for` dan `:key`. | Memeriksa apakah seluruh data menu berhasil ditampilkan. |
| Detail Menu | ChatGPT | Membantu memahami penggunaan `useRoute()` dan pengambilan data berdasarkan parameter ID. | Mencoba membuka detail menu dengan ID yang tersedia maupun tidak tersedia. |
| Tentang dan 404 | ChatGPT | Membantu menyusun tampilan halaman dan menampilkan informasi yang diperlukan. | Memeriksa isi setiap halaman melalui browser. |
| Styling | ChatGPT | Memberikan saran untuk merapikan tampilan halaman menggunakan CSS sederhana. | Memeriksa hasil tampilan melalui browser. |

### Contoh Prompt yang Digunakan

1. "Jelaskan cara menampilkan daftar data menggunakan `v-for` dan `:key` pada Vue."
2. "Bagaimana cara mengambil data berdasarkan ID dari parameter URL menggunakan `useRoute()`?"
3. "Bantu periksa susunan kode Vue Router dan jelaskan jika ada bagian yang perlu diperbaiki."

## Kesimpulan dan Kendala

### 1. Apa perbedaan `RouterLink` dengan `<a href>` biasa?

`RouterLink` digunakan untuk berpindah halaman melalui Vue Router tanpa memuat ulang seluruh aplikasi. Sementara itu, `<a href>` biasa menggunakan navigasi browser yang umumnya menyebabkan halaman dimuat ulang ketika berpindah alamat.

### 2. Mengapa `route.params.id` perlu diubah menjadi angka sebelum dibandingkan dengan ID?

Nilai `route.params.id` yang diperoleh dari URL berbentuk string, sedangkan ID pada array disimpan dalam bentuk number. Oleh karena itu, parameter tersebut perlu diubah menggunakan `Number(route.params.id)` agar memiliki tipe data yang sama ketika dibandingkan dengan ID pada array.

### Kendala

Salah satu kendala dalam pengerjaan tugas ini adalah memahami penggunaan rute dinamis dan mengambil data berdasarkan ID dari URL. Hal tersebut ditangani dengan menggunakan `useRoute()` untuk memperoleh parameter URL, `computed()` untuk menentukan data menu yang sesuai, serta `Number()` untuk mengubah parameter ID menjadi angka sebelum mencari data pada array.