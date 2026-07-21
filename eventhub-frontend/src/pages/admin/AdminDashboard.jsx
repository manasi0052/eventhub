import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { FiUsers, FiCalendar, FiCheckSquare, FiPlus, FiTrendingUp } from 'react-icons/fi';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(res => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Users', value: stats.totalUsers, icon: FiUsers, color: 'bg-blue-50 text-blue-600' },
    { label: 'Total Events', value: stats.totalEvents, icon: FiCalendar, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Active Registrations', value: stats.totalRegistrations, icon: FiCheckSquare, color: 'bg-purple-50 text-purple-600' },
  ] : [];

  const categoryLabels = stats ? Object.keys(stats.registrationsByCategory || {}) : [];
  const categoryValues = stats ? Object.values(stats.registrationsByCategory || {}) : [];

  const doughnutData = {
    labels: categoryLabels,
    datasets: [{
      data: categoryValues,
      backgroundColor: ['#2563eb', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4'],
      borderWidth: 0,
    }],
  };

  const barData = {
    labels: categoryLabels,
    datasets: [{
      label: 'Registrations by Category',
      data: categoryValues,
      backgroundColor: '#2563eb22',
      borderColor: '#2563eb',
      borderWidth: 2,
      borderRadius: 6,
    }],
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-neutral-900">Admin Dashboard</h1>
          <p className="text-neutral-500 text-sm mt-1">Overview of your EventHub platform</p>
        </div>
        <Link to="/admin/events/new" className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
          <FiPlus className="h-4 w-4" /> New Event
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {Array(3).fill(0).map((_, i) => <div key={i} className="h-28 rounded-2xl bg-neutral-100 animate-pulse" />)}
        </div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {statCards.map(s => (
              <div key={s.label} className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-card flex items-center gap-4">
                <div className={`w-12 h-12 ${s.color} rounded-xl flex items-center justify-center`}>
                  <s.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-neutral-900">{s.value}</p>
                  <p className="text-sm text-neutral-500">{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          {categoryLabels.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-card">
                <h2 className="text-sm font-bold text-neutral-700 mb-4 flex items-center gap-2">
                  <FiTrendingUp className="h-4 w-4 text-primary-600" /> Registrations by Category
                </h2>
                <div className="max-w-[260px] mx-auto">
                  <Doughnut data={doughnutData} options={{ plugins: { legend: { position: 'bottom' } } }} />
                </div>
              </div>
              <div className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-card">
                <h2 className="text-sm font-bold text-neutral-700 mb-4">Bar Chart</h2>
                <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
              </div>
            </div>
          )}

          {/* Recent Registrations */}
          <div className="bg-white border border-neutral-100 rounded-2xl shadow-card overflow-hidden">
            <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between">
              <h2 className="font-bold text-neutral-900">Recent Registrations</h2>
              <Link to="/admin/registrations" className="text-xs text-primary-600 hover:underline">View all →</Link>
            </div>
            <div className="divide-y divide-neutral-50">
              {(stats?.recentRegistrations || []).slice(0, 5).map(r => (
                <div key={r.id} className="px-6 py-3 flex items-center gap-4 hover:bg-neutral-50 transition-colors">
                  <div className="w-8 h-8 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {r.userFullName?.[0]}
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-medium text-neutral-800 truncate">{r.userFullName}</p>
                    <p className="text-xs text-neutral-500 truncate">{r.event?.title}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${r.status === 'REGISTERED' ? 'bg-emerald-50 text-emerald-700' : 'bg-neutral-100 text-neutral-500'}`}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
