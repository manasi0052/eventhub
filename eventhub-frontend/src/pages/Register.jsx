import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FiEye, FiEyeOff, FiCalendar } from 'react-icons/fi';

const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ defaultValues: { role: 'USER' } });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await registerUser(data.fullName, data.email, data.password, data.phone, data.role);
      toast.success('Account created! Please log in.');
      navigate('/login');
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8 space-y-2">
          <div className="flex justify-center">
            <FiCalendar className="h-10 w-10 text-primary-600" />
          </div>
          <h1 className="text-2xl font-extrabold text-neutral-900">Create an account</h1>
          <p className="text-sm text-neutral-500">Join EventHub and start discovering events</p>
        </div>

        <div className="bg-white border border-neutral-100 rounded-2xl shadow-card p-8 space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {/* Full Name */}
            <div>
              <label htmlFor="reg-fullName" className="block text-sm font-medium text-neutral-700 mb-1">Full Name</label>
              <input
                id="reg-fullName"
                type="text"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 transition-colors ${errors.fullName ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500 focus:border-primary-500'}`}
                placeholder="John Doe"
                {...register('fullName', { required: 'Full name is required', minLength: { value: 3, message: 'Minimum 3 characters' } })}
              />
              {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-neutral-700 mb-1">Email Address</label>
              <input
                id="reg-email"
                type="email"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-1 transition-colors ${errors.email ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500 focus:border-primary-500'}`}
                placeholder="you@example.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                })}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="reg-phone" className="block text-sm font-medium text-neutral-700 mb-1">
                Phone <span className="text-neutral-400">(optional)</span>
              </label>
              <input
                id="reg-phone"
                type="tel"
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                placeholder="+91 98765 43210"
                {...register('phone')}
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-password" className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`w-full px-3 py-2 pr-10 border rounded-lg text-sm focus:outline-none focus:ring-1 transition-colors ${errors.password ? 'border-red-300 focus:ring-red-400' : 'border-neutral-200 focus:ring-primary-500 focus:border-primary-500'}`}
                  placeholder="Min. 6 characters"
                  {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                  {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              id="register-submit-btn"
              className="w-full py-2.5 px-4 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <div className="text-center text-sm text-neutral-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
