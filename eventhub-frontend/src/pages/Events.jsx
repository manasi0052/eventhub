import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { FiSearch, FiCalendar, FiMapPin, FiUsers } from 'react-icons/fi';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    startDate: '',
    endDate: '',
    page: 0,
    size: 9,
    sortBy: 'eventDate',
    sortDir: 'asc',
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [filters]);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/events/categories');
      setCategories(res.data);
    } catch (e) { console.error(e); }
  };

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.category) params.category = filters.category;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;
      params.page = filters.page;
      params.size = filters.size;
      params.sortBy = filters.sortBy;
      params.sortDir = filters.sortDir;

      const res = await api.get('/events', { params });
      setEvents(res.data.content || []);
      setTotalPages(res.data.totalPages || 0);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters(f => ({ ...f, page: 0 }));
  };

  const handleFilterChange = (key, value) => {
    setFilters(f => ({ ...f, [key]: value, page: 0 }));
  };

  const seatPercent = (event) => {
    if (!event.capacity) return 0;
    return Math.round(((event.capacity - event.availableSeats) / event.capacity) * 100);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-neutral-900">Browse Events</h1>
        <p className="mt-1 text-neutral-500 text-sm">Find and register for upcoming events near you</p>
      </div>

      {/* Filters Row */}
      <div className="bg-neutral-50 border border-neutral-100 rounded-2xl p-4 space-y-3 md:space-y-0 md:flex md:items-center md:gap-3 flex-wrap">
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 flex-1 min-w-[200px]">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 h-4 w-4" />
            <input
              id="events-search"
              type="text"
              placeholder="Search events..."
              value={filters.search}
              onChange={e => handleFilterChange('search', e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-neutral-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <button type="submit" className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
            Search
          </button>
        </form>

        <select
          id="events-category-filter"
          value={filters.category}
          onChange={e => handleFilterChange('category', e.target.value)}
          className="px-3 py-2 border border-neutral-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary-500 min-w-[140px]"
        >
          <option value="">All Categories</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>

        <input
          id="events-start-date"
          type="date"
          value={filters.startDate}
          onChange={e => handleFilterChange('startDate', e.target.value)}
          className="px-3 py-2 border border-neutral-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
        <input
          id="events-end-date"
          type="date"
          value={filters.endDate}
          onChange={e => handleFilterChange('endDate', e.target.value)}
          className="px-3 py-2 border border-neutral-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
        />

        <select
          id="events-sort"
          value={`${filters.sortBy}-${filters.sortDir}`}
          onChange={e => {
            const [sortBy, sortDir] = e.target.value.split('-');
            setFilters(f => ({ ...f, sortBy, sortDir, page: 0 }));
          }}
          className="px-3 py-2 border border-neutral-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
        >
          <option value="eventDate-asc">Date: Earliest</option>
          <option value="eventDate-desc">Date: Latest</option>
          <option value="createdAt-desc">Newest Added</option>
          <option value="title-asc">Title: A–Z</option>
        </select>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="h-80 rounded-2xl bg-neutral-100 animate-pulse" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-neutral-200 rounded-2xl">
          <p className="text-neutral-400 font-medium">No events found for your filters.</p>
          <button onClick={() => setFilters(f => ({ ...f, search: '', category: '', startDate: '', endDate: '', page: 0 }))}
            className="mt-4 text-sm text-primary-600 hover:underline">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => (
            <div key={event.id} className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col group">
              {event.imageUrl ? (
                <img src={event.imageUrl} alt={event.title} className="h-44 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={e => e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80'} />
              ) : (
                <div className="h-44 bg-primary-50 flex items-center justify-center text-primary-200 text-5xl font-black select-none">
                  {event.title?.[0] || 'E'}
                </div>
              )}
              <div className="p-5 flex flex-col flex-grow space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-block px-2.5 py-0.5 text-xs font-semibold bg-primary-50 text-primary-700 rounded-full">{event.category}</span>
                  <span className={`text-xs font-medium ${event.availableSeats === 0 ? 'text-red-500' : 'text-emerald-600'}`}>
                    {event.availableSeats === 0 ? 'Full' : `${event.availableSeats} seats left`}
                  </span>
                </div>
                <h3 className="font-bold text-neutral-900 leading-snug line-clamp-1">{event.title}</h3>
                <p className="text-xs text-neutral-500 line-clamp-2">{event.description}</p>

                {/* Seat capacity bar */}
                <div className="space-y-1">
                  <div className="w-full bg-neutral-100 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all ${seatPercent(event) >= 90 ? 'bg-red-400' : seatPercent(event) >= 60 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                      style={{ width: `${seatPercent(event)}%` }}
                    />
                  </div>
                  <p className="text-xs text-neutral-400">{seatPercent(event)}% filled</p>
                </div>

                <div className="pt-2 space-y-1.5 text-xs text-neutral-500">
                  <div className="flex items-center gap-2"><FiCalendar className="h-3.5 w-3.5" /><span>{event.eventDate} at {event.eventTime?.substring(0, 5)}</span></div>
                  <div className="flex items-center gap-2"><FiMapPin className="h-3.5 w-3.5" /><span className="truncate">{event.venue}</span></div>
                  <div className="flex items-center gap-2"><FiUsers className="h-3.5 w-3.5" /><span>Capacity: {event.capacity}</span></div>
                </div>

                <div className="pt-3 mt-auto">
                  <button
                    onClick={() => navigate(`/events/${event.id}`)}
                    className="w-full py-2 border border-neutral-200 text-sm font-medium text-neutral-700 rounded-lg hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all duration-200"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 pt-4">
          <button disabled={filters.page === 0} onClick={() => setFilters(f => ({ ...f, page: f.page - 1 }))}
            className="px-4 py-2 text-sm border border-neutral-200 rounded-lg disabled:opacity-40 hover:bg-neutral-50 transition-colors">
            Previous
          </button>
          <span className="px-4 py-2 text-sm text-neutral-600">Page {filters.page + 1} of {totalPages}</span>
          <button disabled={filters.page + 1 >= totalPages} onClick={() => setFilters(f => ({ ...f, page: f.page + 1 }))}
            className="px-4 py-2 text-sm border border-neutral-200 rounded-lg disabled:opacity-40 hover:bg-neutral-50 transition-colors">
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Events;
