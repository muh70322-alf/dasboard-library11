import { useState, useEffect } from 'react';

export default function BookForm({ initialBook, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: '', author: '', genre: '', status: 'wishlist', year: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialBook) {
      setForm({ ...initialBook });
    } else {
      setForm({ title: '', author: '', genre: '', status: 'wishlist', year: '' });
    }
    setErrors({});
  }, [initialBook]);

  function validate() {
    const e = {};
    if (!form.title || form.title.trim().length < 2) e.title = 'Judul wajib, min 2 karakter.';
    if (!form.author || form.author.trim().length < 2) e.author = 'Penulis wajib, min 2 karakter.';
    if (!form.genre) e.genre = 'Genre wajib dipilih.';
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    onSave({
      ...form,
      year: Number(form.year) || 0,
      id: initialBook?.id || Date.now().toString(),
      favorite: initialBook?.favorite ?? false,
    });
  }

  const inputClass = (field) =>
    `w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 ${
      errors[field] ? 'border-red-400 focus:ring-red-300' : 'focus:ring-indigo-400'
    }`;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-5 space-y-3">
      <h3 className="font-semibold text-lg">{initialBook ? 'Edit Buku' : 'Tambah Buku'}</h3>

      <div>
        <label className="text-sm text-gray-600">Judul *</label>
        <input className={inputClass('title')} value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })} />
        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="text-sm text-gray-600">Penulis *</label>
        <input className={inputClass('author')} value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })} />
        {errors.author && <p className="text-red-500 text-xs mt-1">{errors.author}</p>}
      </div>

      <div>
        <label className="text-sm text-gray-600">Genre *</label>
        <select className={inputClass('genre')} value={form.genre}
          onChange={(e) => setForm({ ...form, genre: e.target.value })}>
          <option value="">-- Pilih --</option>
          <option value="Fiksi">Fiksi</option>
          <option value="Sejarah">Sejarah</option>
          <option value="Fantasi">Fantasi</option>
          <option value="Fiksi Ilmiah">Fiksi Ilmiah</option>
          <option value="Teknologi">Teknologi</option>
          <option value="Pengembangan Diri">Pengembangan Diri</option>
          <option value="Filsafat">Filsafat</option>
        </select>
        {errors.genre && <p className="text-red-500 text-xs mt-1">{errors.genre}</p>}
      </div>

      <div>
        <label className="text-sm text-gray-600">Status</label>
        <select className="w-full border rounded-lg px-3 py-2" value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="wishlist">Ingin Dibaca</option>
          <option value="reading">Sedang Dibaca</option>
          <option value="finished">Selesai</option>
        </select>
      </div>

      <div>
        <label className="text-sm text-gray-600">Tahun Terbit</label>
        <input type="number" className="w-full border rounded-lg px-3 py-2" value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })} />
      </div>

      <div className="flex gap-2 pt-2">
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          Simpan
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300">
          Batal
        </button>
      </div>
    </form>
  );
}
