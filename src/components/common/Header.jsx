import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="/Teleglobal.png" 
              alt="Tale Global" 
              className="h-16 w-auto"
            />
          </Link>



          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-textSecondary hover:text-primary transition"
                >
                  Dashboard
                </Link>
                <Link
                  to="/bookmarks"
                  className="text-textSecondary hover:text-primary transition"
                >
                  Bookmarks
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="text-textSecondary hover:text-primary transition"
                  >
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-error text-white rounded-lg hover:bg-red-600 transition"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : null}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-textSecondary"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-4">


            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="block text-textSecondary hover:text-primary transition"
                >
                  Dashboard
                </Link>
                <Link
                  to="/bookmarks"
                  className="block text-textSecondary hover:text-primary transition"
                >
                  Bookmarks
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="block text-textSecondary hover:text-primary transition"
                  >
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-error text-white rounded-lg hover:bg-red-600 transition"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : null}
          </div>
        </div>
      )}
    </header>
  );
}
