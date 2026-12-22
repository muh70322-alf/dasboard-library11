export default function EmptyState({ message = 'Tidak ada data.' }) {
  return (
    <div className="text-center py-10 text-gray-500">
      <p className="text-4xl mb-2">📭</p>
      <p>{message}</p>
    </div>
  );
}