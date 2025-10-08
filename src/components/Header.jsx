import { Link, useLocation } from 'react-router';
import { Github } from 'lucide-react';

export default function Header() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <img src="/logo.png" alt="AppStore Logo" className="h-10 w-10" />
            <span className="text-xl font-bold">AppStore</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-violet-400 ${isActive('/') ? 'text-violet-400 border-b-2 border-violet-400 pb-1' : 'text-white'
                }`}
            >
              Home
            </Link>
            <Link
              to="/apps"
              className={`text-sm font-medium transition-colors hover:text-violet-400 ${isActive('/apps') ? 'text-violet-400 border-b-2 border-violet-400 pb-1' : 'text-white'
                }`}
            >
              Apps
            </Link>
            <Link
              to="/installation"
              className={`text-sm font-medium transition-colors hover:text-violet-400 ${isActive('/installation') ? 'text-violet-400 border-b-2 border-violet-400 pb-1' : 'text-white'
                }`}
            >
              Installation
            </Link>
          </nav>

          <a
            href="https://github.com/Mohosinin"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-lg transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="text-sm font-medium">Contribution</span>
          </a>
        </div>

        <nav className="md:hidden flex items-center justify-center space-x-6 mt-4 pt-4 border-t border-slate-700">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-violet-400 ${isActive('/') ? 'text-violet-400 border-b-2 border-violet-400 pb-1' : 'text-white'
              }`}
          >
            Home
          </Link>
          <Link
            to="/apps"
            className={`text-sm font-medium transition-colors hover:text-violet-400 ${isActive('/apps') ? 'text-violet-400 border-b-2 border-violet-400 pb-1' : 'text-white'
              }`}
          >
            Apps
          </Link>
          <Link
            to="/installation"
            className={`text-sm font-medium transition-colors hover:text-violet-400 ${isActive('/installation') ? 'text-violet-400 border-b-2 border-violet-400 pb-1' : 'text-white'
              }`}
          >
            Installation
          </Link>
        </nav>
      </div>
    </header>
  );
}
