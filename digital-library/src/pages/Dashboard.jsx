import { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard({ books }) {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const total = books.length;
  const reading = books.filter((b) => b.status === 'reading').length;
  const finished = books.filter((b) => b.status === 'finished').length;

  const genreCount = books.reduce((acc, b) => {
    acc[b.genre] = (acc[b.genre] || 0) + 1;
    return acc;
  }, {});

  const chartData = {
    labels: Object.keys(genreCount),
    datasets: [{
      label: 'Jumlah Buku',
      data: Object.values(genreCount),
      backgroundColor: 'rgba(99, 102, 241, 0.6)',
    }],
  };

  useEffect(() => {
    let ignore = false;
    async function fetchRecs() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('https://openlibrary.org/search.json?q=react&limit=5');
        if (!res.ok) throw new Error('Gagal mengambil data');
        const data = await res.json();
        if (!ignore) {
          setRecs((data.docs || []).slice(0, 5).map((d, i) => ({
            key: d.key || i,
            title: d.title || 'Tanpa judul',
            author: d.author_name?.[0] || 'Anonim',
          })));
        }
      } catch (e) {
        if (!ignore) setError(e.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchRecs();
    return () => { ignore = true; };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500">Selamat datang di Digital Library pribadimu.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Buku" value={total} colorClass="border-indigo-500" />
        <StatCard label="Sedang Dibaca" value={reading} colorClass="border-amber-500" />
        <StatCard label="Selesai" value={finished} colorClass="border-emerald-500" />
      </div>

      <div className="bg-white rounded-xl shadow p-5">
        <h2 className="font-semibold mb-3">Buku per Genre</h2>
        <div className="max-h-72">
          <Bar data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-5">
        <h2 className="font-semibold mb-3">Rekomendasi Buku (Open Library API)</h2>
        {loading && <p className="text-gray-500">Memuat rekomendasi…</p>}
        {error && <p className="text-red-500">Gagal memuat: {error}. Kamu masih bisa mengelola koleksi.</p>}
        {!loading && !error && (
          <ul className="space-y-2">
            {recs.map((r) => (
              <li key={r.key} className="border-b pb-2 last:border-0">
                <p className="font-medium text-gray-700">{r.title}</p>
                <p className="text-sm text-gray-500">{r.author}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}