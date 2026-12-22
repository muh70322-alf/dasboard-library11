export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Cari judul atau penulis..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
    />
  );
}