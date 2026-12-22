import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import BookCard from '../components/BookCard';
import EmptyState from '../components/EmptyState';

export default function Explore({ books, onToggleFavorite }) {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('all');
  const [status, setStatus] = useState('all');
  const [onlyFav, setOnlyFav] = useState(false);

  const genres = ['all', ...new Set(books.map((b) => b.genre))];

  const filtered = books.filter((b) => {
    const matchQuery =
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase());
    const matchGenre = genre === 'all' || b.genre === genre;
    const matchStatus = status === 'all' || b.status === status;
    const matchFav = !onlyFav || b.favorite;
    return matchQuery && matchGenre && matchStatus && matchFav;
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-800">Explore Buku</h1>

      <SearchBar value={query} onChange={setQuery} />

      <div className="flex flex-wrap gap-2 items-center">
        <select value={genre} onChange={(e) => setGenre(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm">
          {genres.map((g) => (
            <option key={g} value={g}>{g === 'all' ? 'Semua Genre' : g}</option>
          ))}
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm">
          <option value="all">Semua Status</option>
          <option value="reading">Sedang Dibaca</option>
          <option value="finished">Selesai</option>
          <option value="wishlist">Ingin Dibaca</option>
        </select>

        <label className="flex items-center gap-1 text-sm text-gray-700">
          <input type="checkbox" checked={onlyFav} onChange={(e) => setOnlyFav(e.target.checked)} />
          Hanya Favorit
        </label>
      </div>

      {filtered.length === 0 ? (
        <EmptyState message="Tidak ada buku yang cocok dengan pencarian/filter." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      )}
    </div>
  );
}