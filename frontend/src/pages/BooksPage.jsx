import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { bookAPI } from '../services/api';
import BookCard from '../components/books/BookCard';

export default function BooksPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const page = parseInt(searchParams.get('page') || '0');

  useEffect(() => {
    bookAPI.getCategories().then(r => setCategories(r.data.data || [])).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const fetch = query
      ? bookAPI.search(query, { page, size: 12 })
      : category
      ? bookAPI.getByCategory(category, { page, size: 12 })
      : bookAPI.getAll({ page, size: 12 });

    fetch.then(r => {
      const data = r.data.data;
      setBooks(data?.content || []);
      setTotalPages(data?.totalPages || 0);
      setTotalElements(data?.totalElements || 0);
    }).catch(() => setBooks([])).finally(() => setLoading(false));
  }, [query, category, page]);

  const [searchInput, setSearchInput] = useState(query);

  const handleSearch = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (searchInput.trim()) p.set('q', searchInput);
    setSearchParams(p);
  };

  const handleCategory = (cat) => {
    const p = new URLSearchParams();
    if (cat) p.set('category', cat);
    setSearchParams(p);
    setSearchInput('');
  };

  const handlePage = (newPage) => {
    const p = new URLSearchParams(searchParams);
    p.set('page', newPage);
    setSearchParams(p);
    window.scrollTo(0, 0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input value={searchInput} onChange={e => setSearchInput(e.target.value)}
            placeholder="Search by title, author, ISBN..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">Search</button>
        {(query || category) && (
          <button type="button" onClick={() => { setSearchInput(''); setSearchParams({}); }}
            className="border border-gray-300 text-gray-600 px-4 py-3 rounded-xl hover:bg-gray-50">Clear</button>
        )}
      </form>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => handleCategory('')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!category ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
          All
        </button>
        {categories.map(cat => (
          <button key={cat} onClick={() => handleCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${category === cat ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Results header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-600 text-sm">
          {loading ? 'Loading...' : `${totalElements} book${totalElements !== 1 ? 's' : ''} found`}
          {query && <span className="font-medium"> for "{query}"</span>}
          {category && <span className="font-medium"> in {category}</span>}
        </p>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-xl animate-pulse">
              <div className="aspect-[3/4] bg-gray-200 rounded-t-xl" />
              <div className="p-3 space-y-2">
                <div className="h-4 bg-gray-200 rounded" />
                <div className="h-3 bg-gray-200 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      ) : books.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <Filter className="h-16 w-16 mx-auto mb-4 opacity-30" />
          <p className="text-xl font-medium">No books found</p>
          <p className="mt-2">Try a different search or browse all books</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map(book => <BookCard key={book.id} book={book} />)}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10">
          <button onClick={() => handlePage(page - 1)} disabled={page === 0}
            className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50 transition-colors">← Prev</button>
          {[...Array(Math.min(5, totalPages))].map((_, i) => {
            const p = Math.max(0, Math.min(page - 2, totalPages - 5)) + i;
            return (
              <button key={p} onClick={() => handlePage(p)}
                className={`w-10 h-10 rounded-lg font-medium transition-colors ${p === page ? 'bg-blue-600 text-white' : 'border border-gray-300 hover:bg-gray-50'}`}>
                {p + 1}
              </button>
            );
          })}
          <button onClick={() => handlePage(page + 1)} disabled={page >= totalPages - 1}
            className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50 transition-colors">Next →</button>
        </div>
      )}
    </div>
  );
}
