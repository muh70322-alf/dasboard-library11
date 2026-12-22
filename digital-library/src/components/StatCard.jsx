// Versi final StatCard.jsx
export default function StatCard({ label, value, colorClass = 'border-indigo-500' }) {
  return (
    <div className={`bg-white rounded-xl shadow p-5 border-l-4 ${colorClass}`}>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </div>
  );
}