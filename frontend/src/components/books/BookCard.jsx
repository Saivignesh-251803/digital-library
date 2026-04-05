import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Star } from 'lucide-react';

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden group">
      <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-indigo-200 relative overflow-hidden">
        {book.coverImageUrl ? (
          <img src={book.coverImageUrl} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4">
            <BookOpen className="h-12 w-12 text-blue-400 mb-2" />
            <span className="text-xs text-blue-600 text-center font-medium line-clamp-2">{book.title}</span>
          </div>
        )}
        {book.availableCopies === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">Unavailable</span>
          </div>
        )}
        {book.category && (
          <span className="absolute top-2 left-2 bg-white/90 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">{book.category}</span>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 leading-tight mb-1">{book.title}</h3>
        <p className="text-gray-500 text-xs line-clamp-1 mb-2">{book.author}</p>
        <div className="flex items-center justify-between">
          {book.rating ? (
            <div className="flex items-center space-x-1">
              <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
              <span className="text-xs text-gray-600">{book.rating.toFixed(1)}</span>
            </div>
          ) : <div />}
          <span className={`text-xs font-medium ${book.availableCopies > 0 ? 'text-green-600' : 'text-red-500'}`}>
            {book.availableCopies > 0 ? `${book.availableCopies} available` : 'Unavailable'}
          </span>
        </div>
      </div>
    </Link>
  );
}
