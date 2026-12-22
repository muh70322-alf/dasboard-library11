import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import BookDetail from './pages/BookDetail';
import Manage from './pages/Manage';
import About from './pages/About';
import NotFound from './pages/NotFound';
import { useLocalStorage } from './hooks/useLocalStorage';
import { initialBooks } from './data/initialBooks';

export default function App() {
  const [books, setBooks] = useLocalStorage('digital-library-books', initialBooks);

  function handleSave(book) {
    setBooks((prev) => {
      const exists = prev.find((b) => b.id === book.id);
      if (exists) {
        return prev.map((b) => (b.id === book.id ? book : b));
      }
      return [...prev, book];
    });
  }

  function handleDelete(id) {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }

  function handleToggleFavorite(id) {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, favorite: !b.favorite } : b))
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Dashboard books={books} />} />
            <Route path="/explore" element={<Explore books={books} onToggleFavorite={handleToggleFavorite} />} />
            <Route path="/explore/:id" element={<BookDetail books={books} />} />
            <Route path="/manage" element={<Manage books={books} onSave={handleSave} onDelete={handleDelete} />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}