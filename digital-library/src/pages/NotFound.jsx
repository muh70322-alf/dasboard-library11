import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">404</h1>
      <p className="text-gray-500 mb-4">Halaman yang kamu cari tidak ditemukan.</p>
      <Link to="/" className="text-indigo-600 hover:underline">← Kembali ke Dashboard</Link>
    </div>
  );
}