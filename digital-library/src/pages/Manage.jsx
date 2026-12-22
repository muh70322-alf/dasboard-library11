import { useState } from 'react';
import BookForm from '../components/BookForm';

export default function Manage({ books, onSave, onDelete }) {
  const [editing, setEditing] = useState(null);

  function handleDelete(id, title) {
    if (window.confirm(`Hapus "${title}" dari koleksi?`)) {
      onDelete(id);
      if (editing?.id === id) setEditing(null);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <BookForm
          initialBook={editing}
          onSave={(data) => { onSave(data); setEditing(null); }}
          onCancel={() => setEditing(null)}
        />
      </div>

      <div className="lg:col-span-2 space-y-3">
        <h1 className="text-2xl font-bold text-gray-800">Kelola Koleksi</h1>
        {books.length === 0 && <p className="text-gray-500">Belum ada buku. Tambah lewat form.</p>}
        <ul className="space-y-2">
          {books.map((b) => (
            <li key={b.id} className="bg-white rounded-lg shadow p-3 flex flex-wrap justify-between items-center gap-2">
              <div>
                <p className="font-medium text-gray-800">{b.title}</p>
                <p className="text-sm text-gray-500">{b.author} · {b.genre}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing(b)}
                  className="text-sm bg-amber-100 text-amber-700 px-3 py-1 rounded hover:bg-amber-200">
                  Edit
                </button>
                <button onClick={() => handleDelete(b.id, b.title)}
                  className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200">
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}