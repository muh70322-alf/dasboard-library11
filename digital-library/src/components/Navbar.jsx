import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition ${
      isActive ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-100'
    }`;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-2">
        <span className="font-bold text-indigo-600 mr-4">📚 Digital Library</span>
        <NavLink to="/" className={linkClass} end>Dashboard</NavLink>
        <NavLink to="/explore" className={linkClass}>Explore</NavLink>
        <NavLink to="/manage" className={linkClass}>Manage</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
      </div>
    </nav>
  );
}