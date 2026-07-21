import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FiCalendar, FiCheckCircle, FiUser, FiArrowRight } from 'react-icons/fi';

const UserDashboard = () => {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/my-events')
      .then(res => setRegistrations(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const active = registrations.filter(r => r.status === 'REGISTERED');
  const upcoming = active.filter(r => new Date(r.event?.eventDate) >= new Date());
  const past = active.filter(r => new Date(r.event?.eventDate) < new Date());

  const stats = [
    { label: 'Total Registrations', value: registrations.length, color: 'bg-primary-50 text-primary-700' },
    { label: 'Upcoming Events', value: upcoming.length, color: 'bg-emerald-50 text-emerald-700' },
    { label: 'Past Events Attended', value: past.length, color: 'bg-neutral-100 text-neutral-700' },
  ];

  return (
    <div className="space-y-8 fade-in">
      {/* Welcome header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-neutral-900">Welcome, {user?.fullName?.split(' ')[0]}!</h1>
          <p className="text-neutral-500 text-sm mt-1">Here's an overview of your event activity</p>
        </div>
        <Link to="/events" className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
          Browse Events <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(s => (
          <div key={s.label} className={`${s.color} border border-neutral-100 rounded-2xl p-5 space-y-1`}>
            <p className="text-3xl font-extrabold">{loading ? '—' : s.value}</p>
            <p className="text-sm font-medium opacity-80">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Profile Summary */}
      <div className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-card space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">
            {user?.fullName?.[0]}
          </div>
          <div>
            <p className="font-semibold text-neutral-900">{user?.fullName}</p>
            <p className="text-xs text-neutral-500">{user?.email}</p>
          </div>
          <Link to="/profile" className="ml-auto text-xs text-primary-600 hover:underline">Edit Profile</Link>
        </div>
      </div>

      {/* Recent Registrations */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-neutral-900">My Registered Events</h2>
          <Link to="/my-events" className="text-xs text-primary-600 hover:underline flex items-center gap-1">
            View all <FiArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">{Array(3).fill(0).map((_, i) => <div key={i} className="h-16 rounded-xl bg-neutral-100 animate-pulse" />)}</div>
        ) : upcoming.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-neutral-200 rounded-2xl space-y-3">
            <FiCalendar className="mx-auto h-8 w-8 text-neutral-300" />
            <p className="text-neutral-400 text-sm">You haven't registered for any upcoming events yet.</p>
            <Link to="/events" className="inline-block text-sm text-primary-600 font-semibold hover:underline">Find Events →</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.slice(0, 4).map(r => (
              <div key={r.id} className="flex items-center gap-4 p-4 bg-white border border-neutral-100 rounded-xl shadow-card hover:shadow-card-hover transition-shadow">
                <FiCheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <div className="flex-grow min-w-0">
                  <p className="font-semibold text-neutral-800 truncate">{r.event?.title}</p>
                  <p className="text-xs text-neutral-500">{r.event?.eventDate} · {r.event?.venue}</p>
                </div>
                <Link to={`/events/${r.event?.id}`} className="text-xs text-primary-600 hover:underline flex-shrink-0">Details</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
