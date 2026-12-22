import { Link } from 'react-router-dom';

export default function BookCard({ book, onToggleFavorite }) {
  const statusLabel = {
    reading: 'Sedang Dibaca',
    finished: 'Selesai',
    wishlist: 'Ingin Dibaca',
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col gap-2 hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-gray-800">{book.title}</h3>
          <p className="text-sm text-gray-500">{book.author}</p>
        </div>
        <button
          onClick={() => onToggleFavorite(book.id)}
          className="text-xl"
          aria-label="Toggle favorit"
        >
          {book.favorite ? '⭐' : '☆'}
        </button>
      </div>
      <div className="flex gap-2 text-xs">
        <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded">{book.genre}</span>
        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded">{statusLabel[book.status]}</span>
      </div>
      <Link
        to={`/explore/${book.id}`}
        className="text-indigo-600 text-sm font-medium hover:underline mt-1"
      >
        Lihat Detail →
      </Link>
    </div>
  );
}