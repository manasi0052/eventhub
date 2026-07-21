import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut, FiCalendar, FiBriefcase } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const activeClassName = "text-primary-600 font-semibold border-b-2 border-primary-600 pb-1";
  const inactiveClassName = "text-neutral-600 hover:text-primary-600 transition-colors duration-200 pb-1";

  const mobileActiveClassName = "block pl-3 pr-4 py-2 border-l-4 border-primary-600 text-base font-medium text-primary-700 bg-primary-50";
  const mobileInactiveClassName = "block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-neutral-600 hover:bg-neutral-50 hover:border-neutral-300 hover:text-neutral-800";

  return (
    <nav className="bg-white border-b border-neutral-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <FiCalendar className="h-6 w-6 text-primary-600 stroke-[2.5]" />
              <span className="text-xl font-bold tracking-tight text-neutral-900">
                Event<span className="text-primary-600">Hub</span>
              </span>
            </Link>
            
            {/* Desktop Public NavLinks */}
            <div className="hidden md:flex md:ml-10 space-x-8">
              <NavLink to="/" className={({ isActive }) => isActive ? activeClassName : inactiveClassName} end>
                Home
              </NavLink>
              <NavLink to="/events" className={({ isActive }) => isActive ? activeClassName : inactiveClassName}>
                Events
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => isActive ? activeClassName : inactiveClassName}>
                About
              </NavLink>
              <NavLink to="/contact" className={({ isActive }) => isActive ? activeClassName : inactiveClassName}>
                Contact
              </NavLink>
            </div>
          </div>

          {/* Desktop Right Side Nav (Auth status) */}
          <div className="hidden md:flex md:items-center space-x-4">
            {user ? (
              <>
                {/* Role Specific Navigation */}
                <div className="flex items-center space-x-6 mr-4">
                  {isAdmin() ? (
                    <>
                      <Link to="/admin/dashboard" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
                        Admin Dashboard
                      </Link>
                      <Link to="/admin/events" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
                        Manage Events
                      </Link>
                      <Link to="/admin/messages" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
                        User Messages
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/dashboard" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
                        My Dashboard
                      </Link>
                      <Link to="/my-events" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
                        My Bookings
                      </Link>
                    </>
                  )}
                </div>

                {/* Profile Link and Logout */}
                <div className="flex items-center space-x-4 border-l border-neutral-200 pl-4">
                  <Link to="/profile" className="flex items-center space-x-2 text-neutral-700 hover:text-primary-600 transition-colors">
                    <FiUser className="h-4 w-4" />
                    <span className="text-sm font-medium max-w-[120px] truncate">{user.fullName}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-sm font-medium text-neutral-500 hover:text-red-600 transition-colors"
                  >
                    <FiLogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-primary-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md shadow-sm transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 focus:outline-none transition-colors"
            >
              {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-neutral-100 bg-white">
          <div className="pt-2 pb-3 space-y-1">
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/events"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
            >
              Events
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
            >
              Contact
            </NavLink>
            
            {user && (
              <>
                <div className="border-t border-neutral-100 my-2 pt-2"></div>
                {isAdmin() ? (
                  <>
                    <NavLink
                      to="/admin/dashboard"
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
                    >
                      Admin Dashboard
                    </NavLink>
                    <NavLink
                      to="/admin/events"
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
                    >
                      Manage Events
                    </NavLink>
                    <NavLink
                      to="/admin/messages"
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
                    >
                      User Messages
                    </NavLink>
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
                    >
                      My Dashboard
                    </NavLink>
                    <NavLink
                      to="/my-events"
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
                    >
                      My Bookings
                    </NavLink>
                  </>
                )}
                <NavLink
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => isActive ? mobileActiveClassName : mobileInactiveClassName}
                >
                  Edit Profile
                </NavLink>
              </>
            )}
          </div>
          
          <div className="pt-4 pb-4 border-t border-neutral-100">
            {user ? (
              <div className="px-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FiUser className="h-5 w-5 text-neutral-400" />
                  <div>
                    <div className="text-sm font-semibold text-neutral-800 truncate max-w-[150px]">{user.fullName}</div>
                    <div className="text-xs text-neutral-500 truncate max-w-[150px]">{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center space-x-1 px-3 py-1.5 border border-neutral-200 rounded-md text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-red-600 transition-colors"
                >
                  <FiLogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="px-4 flex flex-col space-y-2">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-2 border border-neutral-200 rounded-md text-sm font-medium text-neutral-700 bg-white hover:bg-neutral-50 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-2 rounded-md text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors shadow-sm"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
