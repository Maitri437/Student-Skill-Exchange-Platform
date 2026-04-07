import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
// Removed BookOpen to prevent icon errors since we are using a custom logo
import { LogOut, User, BookMarked, Send, Home, LayoutGrid as Layout } from 'lucide-react';

export function Navbar() {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Logo and Brand Name Section */}
            <Link to={user ? "/dashboard" : "/"} className="flex items-center space-x-2">
              <div className="flex items-center">
                <img 
                  src="/logo.png" 
                  alt="SkillSwap Logo" 
                  className="h-10 w-auto mr-2 object-contain" 
                />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                SkillSwap
              </span>
            </Link>

            {/* Desktop Navigation Links (Visible only when user is logged in) */}
            {user && (
              <div className="hidden md:flex ml-10 space-x-1">
                <Link
                  to="/dashboard"
                  className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
                    isActive('/dashboard')
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Layout className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <Link
                  to="/my-skills"
                  className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
                    isActive('/my-skills')
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <BookMarked className="w-4 h-4" />
                  <span>My Skills</span>
                </Link>
                <Link
                  to="/browse"
                  className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
                    isActive('/browse')
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span>Browse</span>
                </Link>
                <Link
                  to="/requests"
                  className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
                    isActive('/requests')
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>Requests</span>
                </Link>
              </div>
            )}
          </div>

          {/* User Profile and Logout / Auth Buttons */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <span className="hidden md:block text-sm font-medium text-gray-700">
                    {profile?.full_name || 'Profile'}
                  </span>
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden md:block text-sm font-medium">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Navigation Menu (Visible only on small screens when logged in) */}
        {user && (
          <div className="md:hidden flex space-x-2 pb-3 overflow-x-auto">
            <Link
              to="/dashboard"
              className={`px-3 py-2 rounded-lg flex items-center space-x-2 whitespace-nowrap text-sm ${
                isActive('/dashboard')
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-600'
              }`}
            >
              <Layout className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/my-skills"
              className={`px-3 py-2 rounded-lg flex items-center space-x-2 whitespace-nowrap text-sm ${
                isActive('/my-skills')
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-600'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              <span>My Skills</span>
            </Link>
            <Link
              to="/browse"
              className={`px-3 py-2 rounded-lg flex items-center space-x-2 whitespace-nowrap text-sm ${
                isActive('/browse')
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-600'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Browse</span>
            </Link>
            <Link
              to="/requests"
              className={`px-3 py-2 rounded-lg flex items-center space-x-2 whitespace-nowrap text-sm ${
                isActive('/requests')
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-600'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Requests</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}