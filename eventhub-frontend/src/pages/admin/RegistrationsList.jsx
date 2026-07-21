import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { FiSearch } from 'react-icons/fi';

const RegistrationsList = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/admin/registrations')
      .then(res => setRegistrations(res.data))
      .catch(() => toast.error('Failed to load registrations'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = registrations.filter(r =>
    r.userFullName?.toLowerCase().includes(search.toLowerCase()) ||
    r.event?.title?.toLowerCase().includes(search.toLowerCase())
  );

  const activeCount = registrations.filter(r => r.status === 'REGISTERED').length;

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-neutral-900">All Registrations</h1>
          <p className="text-neutral-500 text-sm mt-1">{registrations.length} total · {activeCount} active</p>
        </div>
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            id="registrations-search"
            type="text"
            placeholder="Search user or event..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 pr-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 w-64"
          />
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">{Array(5).fill(0).map((_, i) => <div key={i} className="h-16 rounded-2xl bg-neutral-100 animate-pulse" />)}</div>
      ) : (
        <div className="bg-white border border-neutral-100 rounded-2xl shadow-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 border-b border-neutral-100">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">User</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Event</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider hidden md:table-cell">Date</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {filtered.map(r => (
                <tr key={r.id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-neutral-900">{r.userFullName}</p>
                    <p className="text-xs text-neutral-500">{r.userEmail}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-neutral-800 truncate max-w-[160px]">{r.event?.title}</p>
                    <p className="text-xs text-neutral-400">{r.event?.category}</p>
                  </td>
                  <td className="px-5 py-4 text-neutral-500 text-xs hidden md:table-cell">
                    {r.registrationDate ? new Date(r.registrationDate).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      r.status === 'REGISTERED' ? 'bg-emerald-50 text-emerald-700' : 'bg-neutral-100 text-neutral-500'
                    }`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={4} className="text-center py-8 text-neutral-400">No registrations match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RegistrationsList;
