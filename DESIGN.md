# DESIGN — Digital Library

## Masalah dan pengguna
- Masalah yang ingin saya selesaikan: Mencatat dan mengelola koleksi buku pribadi dengan mudah.
- Pengguna utama: Pelajar dan pembaca yang ingin melacak buku bacaan.
- Aksi utama pengguna: Menambah buku, menandai favorit, mengubah status baca, dan melihat statistik koleksi.

## Fitur
- Fitur wajib: Dashboard statistik + grafik, Explore dengan search/filter, Detail buku, CRUD di Manage, About, Not Found, API rekomendasi, localStorage, custom hook, routing aktif, responsif.
- Fitur unik: Tombol Favorit (toggle + filter favorit) untuk menandai buku kesukaan.
- Tambahan: Panel rekomendasi dari Open Library API di Dashboard.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| / | Sambutan, 3 StatCard, grafik genre, rekomendasi API | Lihat ringkasan |
| /explore | Daftar buku, SearchBar, filter genre & status | Cari & filter |
| /explore/:id | Detail buku berdasarkan ID | Lihat detail |
| /manage | Daftar lokal + form tambah/edit | CRUD |
| /about | Tujuan aplikasi & info pembuat | Baca info |
| * | Pesan URL tidak ditemukan | Kembali ke beranda |

Alur utama: Buka Explore → cari/filter → klik buku → lihat detail → edit di Manage → refresh → data tetap ada.

## Sketsa tampilan
- Desktop: Navbar atas, grid kartu 3 kolom di Explore, form di samping daftar Manage.
- Mobile: Navbar responsif (hamburger), kartu 1 kolom, form di atas daftar.
- Gaya: Tailwind, warna utama `indigo-600`, latar `gray-50`, kartu putih `rounded-xl shadow`.
- Kondisi UI: EmptyState saat daftar kosong, pesan error API, validasi form merah.

## Model data
- Nama entitas utama: Book
- Field dan tipe data: `id` (string), `title` (string), `author` (string), `genre` (string), `status` ('reading' | 'finished' | 'wishlist'), `favorite` (boolean), `year` (number).
- Contoh satu item: `{ id: "1", title: "Bumi Manusia", author: "Pramoedya Ananta Toer", genre: "Fiksi", status: "reading", favorite: true, year: 1980 }`
- Sumber data awal: `src/data/initialBooks.js` (8 buku fiktif).
- Key localStorage: `digital-library-books`
- API baca-saja dan lokasi tampilannya: `https://openlibrary.org/search.json?q=react&limit=5` di panel "Rekomendasi Buku" pada Dashboard.

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| Navbar | Navigasi + active link | – |
| StatCard | Menampilkan satu angka statistik | `label`, `value`, `color` |
| BookCard | Kartu buku + tombol favorit | `book`, `onToggleFavorite` |
| BookForm | Form tambah/edit + validasi | `initialBook`, `onSave`, `onCancel` |
| SearchBar | Input pencarian | `value`, `onChange` |
| EmptyState | Pesan saat kosong | `message` |

- Pemilik state daftar: `App.jsx` via `useLocalStorage('digital-library-books', initialBooks)`.
- Setelah form disimpan: `handleSave` di App memperbarui array (tambah/edit) lalu localStorage ikut update.
- Hook yang dipakai: `useLocalStorage` (custom), `useState`, `useEffect`.
- Angka ringkasan dan grafik dihitung dari: `books` array (total, reading, finished, genre count).

## Kriteria selesai
- [x] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [x] Perubahan tetap ada setelah refresh.
- [x] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [x] Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
- [x] Tampilan ponsel dan desktop sudah diuji.