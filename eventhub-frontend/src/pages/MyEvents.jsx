import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'react-toastify';
import { FiCalendar, FiMapPin, FiCheckCircle, FiXCircle } from 'react-icons/fi';

const MyEvents = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  const fetchRegistrations = () => {
    setLoading(true);
    api.get('/users/my-events')
      .then(res => setRegistrations(res.data))
      .catch(() => toast.error('Failed to load registrations'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchRegistrations(); }, []);

  const handleCancel = async (regId) => {
    setCancelling(regId);
    try {
      await api.delete(`/registrations/${regId}`);
      toast.success('Registration cancelled.');
      fetchRegistrations();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to cancel.');
    } finally {
      setCancelling(null);
    }
  };

  const active = registrations.filter(r => r.status === 'REGISTERED');
  const cancelled = registrations.filter(r => r.status === 'CANCELLED');

  return (
    <div className="space-y-8 fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900">My Bookings</h1>
        <p className="text-neutral-500 text-sm mt-1">All your event registrations in one place</p>
      </div>

      {loading ? (
        <div className="space-y-4">{Array(4).fill(0).map((_, i) => <div key={i} className="h-20 rounded-2xl bg-neutral-100 animate-pulse" />)}</div>
      ) : registrations.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-neutral-200 rounded-2xl space-y-4">
          <FiCalendar className="mx-auto h-10 w-10 text-neutral-300" />
          <p className="text-neutral-500">No registrations yet.</p>
          <Link to="/events" className="inline-block px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
            Browse Events
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Active */}
          {active.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold text-neutral-700 uppercase tracking-wider">Active Registrations ({active.length})</h2>
              {active.map(r => (
                <div key={r.id} className="flex items-center gap-4 p-4 bg-white border border-neutral-100 rounded-2xl shadow-card hover:shadow-card-hover transition-shadow">
                  <FiCheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                  <div className="flex-grow min-w-0 space-y-1">
                    <p className="font-bold text-neutral-900 truncate">{r.event?.title}</p>
                    <div className="flex items-center gap-4 text-xs text-neutral-500 flex-wrap">
                      <span className="flex items-center gap-1"><FiCalendar className="h-3 w-3" />{r.event?.eventDate}</span>
                      <span className="flex items-center gap-1"><FiMapPin className="h-3 w-3" />{r.event?.venue}</span>
                      <span className="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full text-xs">{r.event?.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <Link to={`/events/${r.event?.id}`} className="text-xs text-primary-600 hover:underline">Details</Link>
                    <button
                      onClick={() => handleCancel(r.id)}
                      disabled={cancelling === r.id}
                      className="text-xs text-red-500 border border-red-100 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
                    >
                      {cancelling === r.id ? 'Cancelling…' : 'Cancel'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Cancelled */}
          {cancelled.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider">Cancelled ({cancelled.length})</h2>
              {cancelled.map(r => (
                <div key={r.id} className="flex items-center gap-4 p-4 bg-neutral-50 border border-neutral-100 rounded-2xl opacity-60">
                  <FiXCircle className="h-5 w-5 text-neutral-400 flex-shrink-0" />
                  <div className="flex-grow min-w-0">
                    <p className="font-medium text-neutral-600 truncate line-through">{r.event?.title}</p>
                    <p className="text-xs text-neutral-400">{r.event?.eventDate}</p>
                  </div>
                  <span className="text-xs text-neutral-400 bg-neutral-200 px-2 py-0.5 rounded-full flex-shrink-0">Cancelled</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MyEvents;
