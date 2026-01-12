import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Search, Bell, User, LogOut, Settings, Briefcase, Lock, Menu, X } from 'lucide-react';

export function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowMobileMenu(false);
  };

  const getDashboardLink = () => {
    switch (user?.role) {
      case 'super_admin':
        return '/admin';
      case 'employer':
        return '/employer';
      case 'job_seeker':
        return '/dashboard';
      default:
        return '/';
    }
  };

  const closeMobileMenu = () => setShowMobileMenu(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="flex items-center space-x-1 sm:space-x-2">
              <div className="relative">
                <Search className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                <User className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 absolute -top-1 -right-1" />
              </div>
              <div>
                <span className="text-lg sm:text-2xl font-bold text-blue-600">BAHATH</span>
                <span className="text-lg sm:text-2xl font-bold text-blue-800 ml-0.5 sm:ml-1">JOBZ</span>
              </div>
            </div>
          </Link>
    
          {/* Desktop Navigation */}
          {/* Public nav (only when NOT logged in) */}
          {!user && (
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                Home
              </Link>
              <Link to="/jobs" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                Find Jobs
              </Link>
              <Link to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                Blog
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                About
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                Contact
              </Link>
            </nav>
          )}

          {/* Job Seeker nav (when logged in as job seeker) */}
          {user?.role === 'job_seeker' && (
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                Home
              </Link>
              <Link to="/jobs" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                Find Jobs
              </Link>
              <Link to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                Blog
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                About
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors text-sm xl:text-base">
                Contact
              </Link>
            </nav>
          )}

          {/* Employer nav - empty but kept for structure */}
          {user?.role === 'employer' && (
            <nav className="hidden lg:flex items-center space-x-8">
            </nav>
          )}

          {/* Super Admin nav - empty but kept for structure */}
          {user?.role === 'super_admin' && (
            <nav className="hidden lg:flex items-center space-x-8">
            </nav>
          )}

          {/* Right side - Desktop */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {user ? (
              <>
                {/* Profile Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center space-x-1 sm:space-x-3 p-1.5 sm:p-2 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="h-7 w-7 sm:h-8 sm:w-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    <span className="hidden sm:inline text-gray-700 font-medium text-sm lg:text-base truncate max-w-[120px] lg:max-w-none">
                      {user.firstName} {user.lastName}
                    </span>
                  </button>

                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                      <Link
                        to={getDashboardLink()}
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50"
                        onClick={() => setShowProfileMenu(false)}
                      >
                        <Briefcase className="h-4 w-4 mr-3" />
                        Dashboard
                      </Link>
                      {user?.role !== 'super_admin' && (
                        <Link
                          to={
                            user?.role === 'employer'
                              ? '/employer/profile'
                              : '/profile'
                          }
                          className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <Settings className="h-4 w-4 mr-3" />
                          Profile
                        </Link>
                      )}
                      <Link
                        to="/auth/change-password"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50"
                        onClick={() => setShowProfileMenu(false)}
                      >
                        <Lock className="h-4 w-4 mr-3" />
                        Change Password
                      </Link>
                      <hr className="my-1" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-50"
                      >
                        <LogOut className="h-4 w-4 mr-3" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {/* Desktop Auth Buttons */}
                <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
                  <Link
                    to="/auth/login"
                    className="text-gray-700 hover:text-blue-600 transition-colors text-sm lg:text-base"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/auth/register?role=job_seeker"
                    className="bg-blue-600 text-white px-2 lg:px-4 py-1.5 lg:py-2 rounded-lg hover:bg-blue-700 transition-colors text-xs lg:text-sm whitespace-nowrap"
                  >
                    Job Seeker
                  </Link>
                  <Link
                    to="/auth/register?role=employer"
                    className="bg-blue-600 text-white px-2 lg:px-4 py-1.5 lg:py-2 rounded-lg hover:bg-blue-700 transition-colors text-xs lg:text-sm whitespace-nowrap"
                  >
                    Employer
                  </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setShowMobileMenu(!showMobileMenu)}
                  className="md:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors"
                >
                  {showMobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </>
            )}

            {/* Mobile Menu Button for logged in users (for nav links) */}
            {user && (user.role === 'job_seeker' || !user) && (
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="lg:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                {showMobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="lg:hidden border-t border-gray-200 py-4 bg-white">
            <nav className="flex flex-col space-y-3">
              {!user && (
                <>
                  <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    Home
                  </Link>
                  <Link to="/jobs" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    Find Jobs
                  </Link>
                  <Link to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    Blog
                  </Link>
                  <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    About
                  </Link>
                  <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    Contact
                  </Link>
                  <hr className="my-2" />
                  <Link
                    to="/auth/login"
                    className="text-gray-700 hover:text-blue-600 transition-colors py-2"
                    onClick={closeMobileMenu}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/auth/register?role=job_seeker"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
                    onClick={closeMobileMenu}
                  >
                    Sign Up - Job Seeker
                  </Link>
                  <Link
                    to="/auth/register?role=employer"
                    className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors text-center"
                    onClick={closeMobileMenu}
                  >
                    Sign Up - Employer
                  </Link>
                </>
              )}
              {user?.role === 'job_seeker' && (
                <>
                  <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    Home
                  </Link>
                  <Link to="/jobs" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    Find Jobs
                  </Link>
                  <Link to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    Blog
                  </Link>
                  <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    About
                  </Link>
                  <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors py-2" onClick={closeMobileMenu}>
                    Contact
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}