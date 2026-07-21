import React from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle } from 'react-icons/fi';

const Unauthorized = () => {
  return (
    <div className="text-center py-16 max-w-md mx-auto space-y-6">
      <div className="mx-auto w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-amber-550">
        <FiAlertTriangle className="w-10 h-10 text-amber-500" />
      </div>
      <h1 className="text-3xl font-extrabold text-neutral-900">Access Denied</h1>
      <p className="text-neutral-550 text-sm text-neutral-600">
        You do not have the required permissions to view this page. Please contact your administrator or log in with a different account.
      </p>
      <div className="pt-4">
        <Link
          to="/"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
