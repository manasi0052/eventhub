import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center py-16 space-y-6">
      <div className="text-8xl font-extrabold text-neutral-100 select-none">404</div>
      <div className="-mt-10 space-y-3">
        <h1 className="text-2xl font-bold text-neutral-900">Page Not Found</h1>
        <p className="text-neutral-500 text-sm max-w-xs mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
      </div>
      <Link
        to="/"
        className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
      >
        Go back home
      </Link>
    </div>
  );
};

export default NotFound;
