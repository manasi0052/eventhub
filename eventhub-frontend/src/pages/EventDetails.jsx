import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FiCalendar, FiMapPin, FiUsers, FiArrowLeft, FiCheckCircle } from 'react-icons/fi';

const EventDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [myRegistration, setMyRegistration] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchEvent();
    if (user) fetchMyRegistrations();
  }, [id, user]);

  const fetchEvent = async () => {
    try {
      const res = await api.get(`/events/${id}`);
      setEvent(res.data);
    } catch (e) {
      toast.error('Event not found');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyRegistrations = async () => {
    try {
      const res = await api.get('/users/my-events');
      const active = res.data.find(r => r.event?.id === Number(id) && r.status === 'REGISTERED');
      setMyRegistration(active || null);
    } catch (e) { /* not logged in */ }
  };

  const handleRegister = async () => {
    if (!user) { navigate('/login'); return; }
    setActionLoading(true);
    try {
      await api.post(`/registrations/${id}`);
      toast.success('You have successfully registered for this event!');
      fetchEvent();
      fetchMyRegistrations();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Registration failed.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!myRegistration) return;
    setActionLoading(true);
    try {
      await api.delete(`/registrations/${myRegistration.id}`);
      toast.success('Your registration has been cancelled.');
      setMyRegistration(null);
      fetchEvent();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Cancellation failed.');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary-600" />
    </div>
  );

  if (!event) return null;

  const filledPct = event.capacity ? Math.round(((event.capacity - event.availableSeats) / event.capacity) * 100) : 0;
  const isFull = event.availableSeats <= 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6 fade-in">
      <button onClick={() => navigate('/events')} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-primary-600 transition-colors">
        <FiArrowLeft className="h-4 w-4" /> Back to Events
      </button>

      <div className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-card">
        {/* Cover Image */}
        {event.imageUrl && (
          <img src={event.imageUrl} alt={event.title} className="w-full h-64 object-cover"
            onError={e => e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'} />
        )}

        <div className="p-6 sm:p-10 space-y-8">
          {/* Title & badge */}
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 bg-primary-50 text-primary-700 text-xs font-bold rounded-full uppercase tracking-wider">
              {event.category}
            </span>
            <h1 className="text-3xl font-extrabold text-neutral-900">{event.title}</h1>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-4 bg-neutral-50 rounded-xl">
              <FiCalendar className="h-5 w-5 text-primary-600 mt-0.5" />
              <div>
                <p className="text-xs text-neutral-400 font-semibold uppercase">Date & Time</p>
                <p className="text-sm font-medium text-neutral-800">{event.eventDate}</p>
                <p className="text-xs text-neutral-500">{event.eventTime?.substring(0, 5)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-neutral-50 rounded-xl">
              <FiMapPin className="h-5 w-5 text-primary-600 mt-0.5" />
              <div>
                <p className="text-xs text-neutral-400 font-semibold uppercase">Venue</p>
                <p className="text-sm font-medium text-neutral-800">{event.venue}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-neutral-50 rounded-xl">
              <FiUsers className="h-5 w-5 text-primary-600 mt-0.5" />
              <div>
                <p className="text-xs text-neutral-400 font-semibold uppercase">Seats</p>
                <p className={`text-sm font-medium ${isFull ? 'text-red-600' : 'text-emerald-600'}`}>
                  {isFull ? 'Fully Booked' : `${event.availableSeats} / ${event.capacity} available`}
                </p>
              </div>
            </div>
          </div>

          {/* Seat Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-neutral-500">
              <span>Seat availability</span>
              <span>{filledPct}% filled</span>
            </div>
            <div className="w-full bg-neutral-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${filledPct >= 90 ? 'bg-red-400' : filledPct >= 60 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                style={{ width: `${filledPct}%` }}
              />
            </div>
          </div>

          {/* Description */}
          {event.description && (
            <div className="space-y-2">
              <h2 className="text-sm font-bold text-neutral-700 uppercase tracking-wider">About this Event</h2>
              <p className="text-neutral-600 text-sm leading-relaxed whitespace-pre-line">{event.description}</p>
            </div>
          )}

          {/* Action button */}
          <div className="pt-2">
            {myRegistration ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
                  <FiCheckCircle className="h-5 w-5" />
                  <span>You are registered for this event</span>
                </div>
                <button onClick={handleCancel} disabled={actionLoading}
                  className="px-5 py-2.5 border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors disabled:opacity-60">
                  {actionLoading ? 'Cancelling…' : 'Cancel Registration'}
                </button>
              </div>
            ) : (
              <button
                onClick={handleRegister}
                disabled={isFull || actionLoading}
                id="event-register-btn"
                className="px-6 py-3 bg-primary-600 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {actionLoading ? 'Registering…' : isFull ? 'Event Full' : 'Register for Event'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
