import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Menu, X, User, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Digital Library</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Home</Link>
            <Link to="/books" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Books</Link>
            {isAdmin() && (
              <Link to="/admin" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Admin</Link>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <div className="relative">
                <button onClick={() => setDropOpen(!dropOpen)}
                  className="flex items-center space-x-2 bg-gray-100 rounded-full px-3 py-2 hover:bg-gray-200 transition-colors">
                  <User className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  {user.role === 'ADMIN' && <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">Admin</span>}
                </button>
                {dropOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1">
                    {isAdmin() && (
                      <>
                        <Link to="/admin" onClick={() => setDropOpen(false)} className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                          <Settings className="h-4 w-4" /><span>Dashboard</span>
                        </Link>
                        <Link to="/admin/books" onClick={() => setDropOpen(false)} className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                          <BookOpen className="h-4 w-4" /><span>Manage Books</span>
                        </Link>
                        <Link to="/admin/users" onClick={() => setDropOpen(false)} className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                          <User className="h-4 w-4" /><span>Manage Users</span>
                        </Link>
                        <hr className="my-1" />
                      </>
                    )}
                    <button onClick={handleLogout} className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                      <LogOut className="h-4 w-4" /><span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium">Login</Link>
                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors">Register</Link>
              </>
            )}
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-3">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium">Home</Link>
          <Link to="/books" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium">Books</Link>
          {isAdmin() && <Link to="/admin" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium">Admin</Link>}
          {user ? (
            <button onClick={handleLogout} className="block w-full text-left text-red-600 font-medium">Logout</button>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="block text-blue-600 font-medium">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
