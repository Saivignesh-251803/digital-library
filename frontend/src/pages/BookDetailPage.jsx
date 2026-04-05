import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookOpen, ArrowLeft, Star, Calendar, Globe, Building2, Hash, FileText, Download } from 'lucide-react';
import { bookAPI } from '../services/api';

export default function BookDetailPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookAPI.getById(id).then(r => setBook(r.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="max-w-5xl mx-auto px-4 py-10 animate-pulse">
      <div className="h-8 w-32 bg-gray-200 rounded mb-6" />
      <div className="flex gap-8">
        <div className="w-64 h-96 bg-gray-200 rounded-xl" />
        <div className="flex-1 space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-5 bg-gray-200 rounded w-1/2" />
          <div className="h-24 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );

  if (!book) return (
    <div className="text-center py-20">
      <p className="text-gray-400 text-xl">Book not found</p>
      <Link to="/books" className="text-blue-600 mt-4 inline-block">Back to Books</Link>
    </div>
  );

  const inlinePdfUrl = book.pdfUrl ? book.pdfUrl.replace('/upload/', '/upload/fl_inline/') : null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link to="/books" className="flex items-center text-blue-600 hover:text-blue-800 mb-6 font-medium">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Books
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-72 flex-shrink-0">
            <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-indigo-200 md:h-full md:aspect-auto">
              {book.coverImageUrl ? (
                <img src={book.coverImageUrl} alt={book.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full min-h-64 flex flex-col items-center justify-center">
                  <BookOpen className="h-20 w-20 text-blue-400 mb-3" />
                  <span className="text-blue-600 font-medium px-6 text-center">{book.title}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 p-8">
            {book.category && (
              <span className="inline-block bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full mb-3">{book.category}</span>
            )}
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{book.title}</h1>
            <p className="text-xl text-gray-600 mb-4">by <span className="font-semibold text-gray-800">{book.author}</span></p>

            {book.rating && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`h-5 w-5 ${s <= Math.round(book.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <span className="text-gray-600">{book.rating.toFixed(1)} ({book.ratingCount} ratings)</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { icon: <Hash className="h-4 w-4" />, label: 'ISBN', value: book.isbn },
                { icon: <Calendar className="h-4 w-4" />, label: 'Year', value: book.publicationYear },
                { icon: <Building2 className="h-4 w-4" />, label: 'Publisher', value: book.publisher },
                { icon: <Globe className="h-4 w-4" />, label: 'Language', value: book.language },
              ].filter(f => f.value).map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-600">
                  <span className="text-blue-500">{f.icon}</span>
                  <span className="text-sm"><span className="text-gray-400">{f.label}: </span>{f.value}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium text-sm ${book.availableCopies > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {book.availableCopies > 0 ? `${book.availableCopies} copies available` : 'Currently unavailable'}
              </span>
              <span className="text-gray-400 text-sm">{book.totalCopies} total copies</span>
            </div>

            {book.pdfUrl && (
              <div className="flex gap-3 mb-6">
                <a href={inlinePdfUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                  <FileText className="h-5 w-5" /> Read Online
                </a>
                <a href={book.pdfUrl} download target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                  <Download className="h-5 w-5" /> Download PDF
                </a>
              </div>
            )}

            {book.description && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">About this book</h3>
                <p className="text-gray-600 leading-relaxed">{book.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
