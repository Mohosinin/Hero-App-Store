import { Link } from 'react-router';
import { Home } from 'lucide-react';

export default function Error404() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <img
            src="/error-404.png"
            alt="404 Error"
            className="w-64 h-64 mx-auto mb-8"
          />
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Oops, page not found!</h1>
          <p className="text-lg text-slate-600 mb-8">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link
            to="/"
            className="inline-flex items-center space-x-2 bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>Go to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
