import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, BookOpen, Users, Star, ArrowRight } from 'lucide-react';
import { bookAPI } from '../services/api';
import BookCard from '../components/books/BookCard';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    bookAPI.getAll({ page: 0, size: 8 }).then(r => setFeatured(r.data.data?.content || [])).catch(() => {});
    bookAPI.getCategories().then(r => setCategories(r.data.data || [])).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/books?q=${encodeURIComponent(search)}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Your Digital Library</h1>
          <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto">
            Discover, read, and explore thousands of books from our vast digital collection.
          </p>
          <form onSubmit={handleSearch} className="flex max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search books by title, author, ISBN..."
                className="w-full pl-12 pr-4 py-4 rounded-l-xl text-gray-900 text-lg focus:outline-none" />
            </div>
            <button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-r-xl font-bold text-lg transition-colors">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-3 gap-8 text-center">
          {[
            { icon: <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />, label: 'Books Available', value: '10,000+' },
            { icon: <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />, label: 'Active Members', value: '5,000+' },
            { icon: <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />, label: 'Categories', value: categories.length || '50+' },
          ].map((s, i) => (
            <div key={i}>{s.icon}<div className="text-2xl font-bold text-gray-900">{s.value}</div><div className="text-gray-500">{s.label}</div></div>
          ))}
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse Categories</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map(cat => (
                <Link key={cat} to={`/books?category=${encodeURIComponent(cat)}`}
                  className="bg-white border border-gray-200 hover:border-blue-400 hover:text-blue-600 px-5 py-2 rounded-full font-medium text-gray-700 transition-colors shadow-sm">
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Books */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Latest Books</h2>
            <Link to="/books" className="flex items-center text-blue-600 hover:text-blue-800 font-medium">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          {featured.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <BookOpen className="h-16 w-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg">No books yet. Admin can add books from the dashboard.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featured.map(book => <BookCard key={book.id} book={book} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
