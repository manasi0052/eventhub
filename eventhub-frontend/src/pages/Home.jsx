import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { FiArrowRight, FiCalendar, FiMapPin, FiTrendingUp } from 'react-icons/fi';

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await api.get('/events?size=3&sortBy=eventDate&sortDir=asc');
        setFeaturedEvents(response.data.content || []);
      } catch (error) {
        console.error('Error fetching featured events', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const categories = [
    { name: 'Conference', color: 'bg-blue-50 text-blue-600 border-blue-100' },
    { name: 'Workshop', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
    { name: 'Seminar', color: 'bg-purple-50 text-purple-600 border-purple-100' },
    { name: 'Meetup', color: 'bg-orange-50 text-orange-600 border-orange-100' },
    { name: 'Concert', color: 'bg-rose-50 text-rose-600 border-rose-100' },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="relative text-center py-20 bg-neutral-50 rounded-3xl border border-neutral-100 px-6 sm:px-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-neutral-900 tracking-tight leading-tight max-w-3xl mx-auto">
          Manage & Discover the Best <span className="text-primary-600">Local Events</span> Easily
        </h1>
        <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto">
          Explore upcoming seminars, corporate workshops, concerts, and tech meetups. Seamless registration, ticket tracking, and direct check-ins all in one place.
        </p>
        <div className="mt-10 flex justify-center space-x-4">
          <Link
            to="/events"
            className="px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 md:text-lg shadow-sm transition-colors"
          >
            Explore Events
          </Link>
          <Link
            to="/about"
            className="px-6 py-3 border border-neutral-200 text-base font-medium rounded-lg text-neutral-700 bg-white hover:bg-neutral-50 md:text-lg transition-colors"
          >
            Learn More
          </Link>
        </div>
      </div>

      {/* Categories Section */}
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <FiTrendingUp className="h-5 w-5 text-primary-600 animate-pulse" />
          <h2 className="text-2xl font-bold text-neutral-900">Explore by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/events?category=${cat.name}`}
              className={`border p-4 rounded-xl text-center font-medium ${cat.color} hover:shadow-card-hover transition-all duration-200`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Section */}
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-bold text-neutral-900">Featured Events</h2>
          <Link to="/events" className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center space-x-1">
            <span>View all events</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="border border-neutral-100 rounded-2xl h-80 bg-neutral-50 animate-pulse"></div>
            ))}
          </div>
        ) : featuredEvents.length === 0 ? (
          <div className="text-center py-12 border border-dashed rounded-2xl border-neutral-200">
            <p className="text-neutral-500">No events found. Check back later or create one as Admin!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
              >
                {event.imageUrl ? (
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="h-48 w-full object-cover"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=600&q=80' }}
                  />
                ) : (
                  <div className="h-48 bg-primary-50 flex items-center justify-center text-primary-300 font-bold text-lg">
                    EventHub
                  </div>
                )}
                
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div className="space-y-3">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-50 text-primary-700">
                      {event.category}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-900 leading-snug line-clamp-1">
                      {event.title}
                    </h3>
                    <p className="text-neutral-500 text-sm line-clamp-2">
                      {event.description}
                    </p>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-neutral-100 flex flex-col space-y-2 text-xs text-neutral-600">
                    <div className="flex items-center space-x-2">
                      <FiCalendar className="h-4 w-4 text-neutral-400" />
                      <span>{event.eventDate} @ {event.eventTime.substring(0, 5)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FiMapPin className="h-4 w-4 text-neutral-400" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <Link
                      to={`/events/${event.id}`}
                      className="w-full inline-flex justify-center items-center px-4 py-2 border border-neutral-200 text-sm font-medium rounded-lg text-neutral-700 bg-white hover:bg-neutral-50 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
