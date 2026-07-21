import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { FiArrowLeft } from 'react-icons/fi';

const EventForm = () => {
  const { id } = useParams(); // id present = edit mode
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (isEdit) {
      api.get(`/events/${id}`)
        .then(res => {
          const e = res.data;
          reset({
            title: e.title,
            description: e.description || '',
            category: e.category,
            venue: e.venue,
            eventDate: e.eventDate,
            eventTime: e.eventTime,
            capacity: e.capacity,
            imageUrl: e.imageUrl || '',
          });
        })
        .catch(() => { toast.error('Event not found'); navigate('/admin/events'); })
        .finally(() => setFetching(false));
    }
  }, [id]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/admin/events/${id}`, data);
        toast.success('Event updated successfully!');
      } else {
        await api.post('/admin/events', data);
        toast.success('Event created successfully!');
      }
      navigate('/admin/events');
    } catch (e) {
      const err = e.response?.data;
      if (err?.errors) {
        Object.values(err.errors).forEach(msg => toast.error(msg));
      } else {
        toast.error(err?.message || 'Operation failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const categories = ['Conference', 'Workshop', 'Seminar', 'Meetup', 'Concert', 'Exhibition', 'Sports', 'Other'];

  if (fetching) return (
    <div className="flex justify-center items-center min-h-[40vh]">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary-600" />
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6 fade-in">
      <button onClick={() => navigate('/admin/events')} className="flex items-center gap-2 text-sm text-neutral-500 hover:text-primary-600 transition-colors">
        <FiArrowLeft className="h-4 w-4" /> Back to Events
      </button>

      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900">{isEdit ? 'Edit Event' : 'Create New Event'}</h1>
        <p className="text-neutral-500 text-sm mt-1">{isEdit ? 'Update the event details below' : 'Fill in the details to create a new event'}</p>
      </div>

      <div className="bg-white border border-neutral-100 rounded-2xl shadow-card p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Event Title <span className="text-red-500">*</span></label>
            <input id="event-title" type="text"
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 ${errors.title ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500'}`}
              placeholder="Annual Tech Conference 2025"
              {...register('title', { required: 'Title is required' })} />
            {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Category <span className="text-red-500">*</span></label>
            <select id="event-category"
              className={`w-full px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-1 ${errors.category ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500'}`}
              {...register('category', { required: 'Category is required' })}>
              <option value="">Select a category</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="mt-1 text-xs text-red-600">{errors.category.message}</p>}
          </div>

          {/* Venue */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Venue <span className="text-red-500">*</span></label>
            <input id="event-venue" type="text"
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 ${errors.venue ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500'}`}
              placeholder="Main Auditorium, Block A"
              {...register('venue', { required: 'Venue is required' })} />
            {errors.venue && <p className="mt-1 text-xs text-red-600">{errors.venue.message}</p>}
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Date <span className="text-red-500">*</span></label>
              <input id="event-date" type="date"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 ${errors.eventDate ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500'}`}
                {...register('eventDate', { required: 'Date is required' })} />
              {errors.eventDate && <p className="mt-1 text-xs text-red-600">{errors.eventDate.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Time <span className="text-red-500">*</span></label>
              <input id="event-time" type="time"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 ${errors.eventTime ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500'}`}
                {...register('eventTime', { required: 'Time is required' })} />
              {errors.eventTime && <p className="mt-1 text-xs text-red-600">{errors.eventTime.message}</p>}
            </div>
          </div>

          {/* Capacity */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Capacity <span className="text-red-500">*</span></label>
            <input id="event-capacity" type="number" min={1}
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 ${errors.capacity ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500'}`}
              placeholder="100"
              {...register('capacity', { required: 'Capacity is required', min: { value: 1, message: 'At least 1 seat' }, valueAsNumber: true })} />
            {errors.capacity && <p className="mt-1 text-xs text-red-600">{errors.capacity.message}</p>}
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Cover Image URL <span className="text-neutral-400 text-xs">(optional)</span></label>
            <input id="event-imageUrl" type="url"
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
              placeholder="https://example.com/image.jpg"
              {...register('imageUrl')} />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Description</label>
            <textarea id="event-description" rows={4}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 resize-none"
              placeholder="Describe the event, agenda, speakers, etc."
              {...register('description')} />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} id="event-submit-btn"
              className="flex-1 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors disabled:opacity-60">
              {loading ? (isEdit ? 'Saving…' : 'Creating…') : (isEdit ? 'Save Changes' : 'Create Event')}
            </button>
            <button type="button" onClick={() => navigate('/admin/events')}
              className="px-5 py-2.5 border border-neutral-200 text-neutral-600 text-sm font-medium rounded-lg hover:bg-neutral-50 transition-colors">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventForm;
