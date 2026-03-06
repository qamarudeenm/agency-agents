import { Link, useLocation, Navigate } from 'react-router-dom';
import { useAuthStore } from '../contexts/authStore';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { user, isAuthenticated, logout } = useAuthStore();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If not authenticated and trying to access protected route, redirect to login
  if (!isAuthenticated && location.pathname !== '/login' && location.pathname !== '/register') {
    return <Navigate to="/login" replace />;
  }

  // If authenticated and trying to access login/register, redirect to home
  if (isAuthenticated && (location.pathname === '/login' || location.pathname === '/register')) {
    return <Navigate to="/" replace />;
  }

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-primary-700 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary-700 font-bold text-xl">G</span>
              </div>
              <div>
                <h1 className="font-heading text-xl font-bold">GCDP</h1>
                <p className="text-xs text-primary-100">Global Curriculum Design Platform</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-primary-100 hover:text-white transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-primary-100 hover:text-white transition-colors">
                About
              </Link>
              
              {isAuthenticated ? (
                <>
                  {user?.role === 'superadmin' && (
                    <Link to="/admin" className="text-primary-100 hover:text-white transition-colors">
                      Admin
                    </Link>
                  )}
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-primary-100">
                      {user?.full_name}
                    </span>
                    <button
                      onClick={handleLogout}
                      className="bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" className="text-primary-100 hover:text-white transition-colors">
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-accent-500 hover:bg-accent-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-primary-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-primary-600 px-4 py-4 space-y-3">
            <Link to="/" className="block text-primary-100 hover:text-white py-2">
              Home
            </Link>
            <Link to="/about" className="block text-primary-100 hover:text-white py-2">
              About
            </Link>
            
            {isAuthenticated ? (
              <>
                {user?.role === 'superadmin' && (
                  <Link to="/admin" className="block text-primary-100 hover:text-white py-2">
                    Admin
                  </Link>
                )}
                <div className="pt-3 border-t border-primary-600">
                  <p className="text-sm text-primary-100 mb-3">{user?.full_name}</p>
                  <button
                    onClick={handleLogout}
                    className="w-full bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="pt-3 border-t border-primary-600 space-y-2">
                <Link to="/login" className="block text-center bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Login
                </Link>
                <Link to="/register" className="block text-center bg-accent-500 hover:bg-accent-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-neutral-800 text-neutral-300 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-heading text-lg font-bold text-white mb-3">GCDP</h3>
              <p className="text-sm text-neutral-400">
                Designing Competence for Global Learning
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Contact</h4>
              <p className="text-sm text-neutral-400">
                Global Curriculum Design Platform<br />
                Designing Competence for Global Learning
              </p>
            </div>
          </div>
          <div className="border-t border-neutral-700 mt-6 pt-6 text-center text-sm text-neutral-400">
            <p>&copy; 2024 GCDP. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
