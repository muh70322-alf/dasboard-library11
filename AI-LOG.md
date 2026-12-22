# Catatan penggunaan AI

| Tahap | Prompt yang saya pakai | Hasil / masalah | Perubahan saya | Cara saya menguji |
|---|---|---|---|---|
| 1. Setup | "Buatkan struktur project React Vite + Tailwind + React Router untuk Digital Library" | Struktur folder diberikan | Sesuaikan nama file | `npm run dev` jalan |
| 2. CRUD | "Buatkan custom hook useLocalStorage dan form CRUD buku dengan validasi" | Hook dan form jadi | Tambah validasi min 2 karakter | Isi form kosong → error muncul |
| 3. API | "Buat fetch Open Library di Dashboard dengan loading dan error state" | Komponen rekomendasi jadi | Ganti query ke `react` | Matikan network → error tampil |