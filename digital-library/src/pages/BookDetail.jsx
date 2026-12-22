import { useParams, Link } from 'react-router-dom';

export default function BookDetail({ books }) {
  const { id } = useParams();
  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Buku tidak ditemukan</h1>
        <p className="text-gray-500 mb-4">ID "{id}" tidak ada dalam koleksi.</p>
        <Link to="/explore" className="text-indigo-600 hover:underline">← Kembali ke Explore</Link>
      </div>
    );
  }

  const statusLabel = { reading: 'Sedang Dibaca', finished: 'Selesai', wishlist: 'Ingin Dibaca' };

  return (
    <div className="bg-white rounded-xl shadow p-6 max-w-2xl mx-auto space-y-3">
      <h1 className="text-2xl font-bold text-gray-800">{book.title}</h1>
      <p className="text-gray-600">oleh {book.author}</p>
      <div className="flex flex-wrap gap-2 text-sm">
        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded">{book.genre}</span>
        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded">{statusLabel[book.status]}</span>
        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded">Tahun {book.year || '-'}</span>
        {book.favorite && <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded">⭐ Favorit</span>}
      </div>
      <Link to="/explore" className="inline-block text-indigo-600 hover:underline pt-2">← Kembali</Link>
    </div>
  );
}