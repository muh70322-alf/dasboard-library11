# Digital Library

Aplikasi pencatat koleksi buku pribadi. Pengguna dapat menambah, mencari, memfilter, menandai favorit, dan melihat statistik bacaan.

## Fitur
- Dashboard: 3 statistik (total, sedang dibaca, selesai) + grafik genre (Chart.js)
- Explore: daftar buku, search judul/penulis, filter genre & status, filter favorit
- Detail buku per ID
- Manage: tambah/edit/hapus dengan validasi form
- Panel rekomendasi dari Open Library API (fetch + useEffect)
- Penyimpanan localStorage via custom hook `useLocalStorage`
- Routing React Router dengan active nav, responsif mobile/desktop
- Fitur unik: tombol ⭐ Favorit

## Tech stack
React, Vite, Tailwind CSS v4, React Router DOM, Chart.js, react-chartjs-2, native fetch, localStorage.

## Cara menjalankan
1. Clone repo.
2. `npm install`
3. `npm run dev`
4. Untuk production: `npm run build` lalu `npm run preview`.

## Screenshot dan demo
![Tampilan utama](docs/screenshot.png)

[Demo online](URL-DEPLOY)
[Slide deck](URL-SLIDE)
[Rekaman presentasi](URL-JAM)

## Dokumen
- [DESIGN.md](DESIGN.md)
- [AI-LOG.md](AI-LOG.md)

## Self-assessment
- [x] Form valid → item tampil & bisa dibuka detail
- [x] Input invalid → pesan error, data tidak tersimpan
- [x] Edit & hapus berfungsi, batal konfirmasi mempertahankan item
- [x] Search & filter sendiri/bersama berfungsi, empty state muncul
- [x] Refresh setelah CRUD → data tetap ada
- [x] API normal & gagal → loading/error tampil, CRUD lokal tetap jalan
- [x] Buka URL detail langsung & refresh
- [x] Rute tidak dikenal → halaman 404 dengan tautan kembali
- [x] Mobile & desktop diuji, `npm run build` sukses
- [ ] Deploy Vercel + URL produksi
- [ ] Slide deck + rekaman Jam.dev