import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, TrendingUp, BookMarked, ArrowRight, BarChart3 } from 'lucide-react';
import { userAPI } from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userAPI.getStats().then(r => setStats(r.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const cards = stats ? [
    { label: 'Total Books', value: stats.totalBooks, icon: <BookOpen className="h-6 w-6" />, color: 'bg-blue-500', link: '/admin/books' },
    { label: 'Available Books', value: stats.availableBooks, icon: <BookMarked className="h-6 w-6" />, color: 'bg-green-500', link: '/admin/books' },
    { label: 'Total Users', value: stats.totalUsers, icon: <Users className="h-6 w-6" />, color: 'bg-purple-500', link: '/admin/users' },
    { label: 'Active Borrows', value: stats.activeBorrows, icon: <TrendingUp className="h-6 w-6" />, color: 'bg-orange-500', link: '/admin/books' },
  ] : [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Manage your digital library</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {cards.map((card, i) => (
            <Link key={i} to={card.link} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className={`${card.color} text-white rounded-xl p-3 w-fit mb-4`}>{card.icon}</div>
              <div className="text-3xl font-bold text-gray-900">{card.value}</div>
              <div className="text-gray-500 text-sm mt-1">{card.label}</div>
            </Link>
          ))}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {[
          { title: 'Manage Books', desc: 'Add, edit, remove books and upload covers/PDFs to cloud storage', icon: <BookOpen className="h-8 w-8 text-blue-600" />, link: '/admin/books', color: 'from-blue-50 to-blue-100' },
          { title: 'Manage Users', desc: 'Create, edit and remove user accounts, manage permissions', icon: <Users className="h-8 w-8 text-purple-600" />, link: '/admin/users', color: 'from-purple-50 to-purple-100' },
        ].map((item, i) => (
          <Link key={i} to={item.link} className={`bg-gradient-to-br ${item.color} rounded-2xl p-8 hover:shadow-md transition-shadow group`}>
            <div className="flex items-start justify-between">
              <div>
                {item.icon}
                <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all mt-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
