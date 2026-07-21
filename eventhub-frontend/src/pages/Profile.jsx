import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FiUser } from 'react-icons/fi';

const Profile = () => {
  const { user, updateProfileState } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    api.get('/users/profile')
      .then(res => {
        reset({ fullName: res.data.fullName, phone: res.data.phone || '', password: '' });
      })
      .catch(() => toast.error('Failed to load profile'))
      .finally(() => setLoading(false));
  }, []);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const payload = { fullName: data.fullName, phone: data.phone };
      if (data.password) payload.password = data.password;
      const res = await api.put('/users/profile', payload);
      updateProfileState(res.data.fullName, res.data.phone);
      toast.success('Profile updated successfully!');
      reset({ fullName: res.data.fullName, phone: res.data.phone || '', password: '' });
    } catch (e) {
      toast.error(e.response?.data?.message || 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-[40vh]">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary-600" />
    </div>
  );

  return (
    <div className="max-w-lg mx-auto space-y-8 fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900">Edit Profile</h1>
        <p className="text-sm text-neutral-500 mt-1">Update your personal information</p>
      </div>

      <div className="bg-white border border-neutral-100 rounded-2xl shadow-card p-6 sm:p-8 space-y-6">
        {/* Avatar */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xl font-bold">
            {user?.fullName?.[0]}
          </div>
          <div>
            <p className="font-semibold text-neutral-900">{user?.fullName}</p>
            <p className="text-xs text-neutral-500">{user?.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 text-xs bg-primary-50 text-primary-700 rounded-full font-medium">
              {user?.role === 'ROLE_ADMIN' ? 'Administrator' : 'User'}
            </span>
          </div>
        </div>

        <hr className="border-neutral-100" />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Full Name</label>
            <input
              id="profile-fullName"
              type="text"
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 ${errors.fullName ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500 focus:border-primary-500'}`}
              {...register('fullName', { required: 'Name is required', minLength: { value: 3, message: 'At least 3 characters' } })}
            />
            {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Email <span className="text-neutral-400 text-xs">(read-only)</span>
            </label>
            <input
              type="email"
              value={user?.email || ''}
              readOnly
              className="w-full px-3 py-2 border border-neutral-100 bg-neutral-50 rounded-lg text-sm text-neutral-500 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Phone Number</label>
            <input
              id="profile-phone"
              type="tel"
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
              placeholder="+91 99999 00000"
              {...register('phone')}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              New Password <span className="text-neutral-400 text-xs">(leave blank to keep current)</span>
            </label>
            <input
              id="profile-password"
              type="password"
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Min. 6 characters"
              {...register('password', { minLength: { value: 6, message: 'Min. 6 characters if provided' } })}
            />
            {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={saving} id="profile-save-btn"
            className="w-full py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors disabled:opacity-60">
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
