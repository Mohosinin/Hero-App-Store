import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import AppCard from '../components/AppCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { appsData } from '../data/appsData';
import { Link } from 'react-router';

export default function AllApps() {
  const [apps, setApps] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setApps(appsData);
      setLoading(false);
    }, 500);
  }, []);

  const filteredApps = apps.filter((app) =>
    app.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedApps = [...filteredApps].sort((a, b) => {
    if (sortBy === 'high-low') {
      return b.downloads - a.downloads;
    } else if (sortBy === 'low-high') {
      return a.downloads - b.downloads;
    }
    return 0;
  });

  const handleClearSearch = () => {
    setSearchQuery('');
  }

  const handleSearchChange = (e) => {
    setLoading(true);
    setSearchQuery(e.target.value);
    setTimeout(() => {
      setLoading(false);
    }, 300);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Our All Applications</h1>
          <p className="text-slate-600">Explore All Apps on the Market developed by us. We code for Millions</p>
        </div>

        <div className="mb-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-slate-700 font-medium">
              Total Apps Found: <span className="text-violet-600 font-bold">{sortedApps.length}</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search apps..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-auto px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent bg-white"
              >
                <option value="">Sort by Downloads</option>
                <option value="high-low">High to Low</option>
                <option value="low-high">Low to High</option>
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : sortedApps.length === 0 ? (
          <div className="text-center py-16">
            <img
              src="/App-Error.png"
              alt="404 Error"
              className="w-64 h-64 mx-auto mb-8"
            />
            <h2 className="text-4xl font-bold mb-2">OPPS!! APP NOT FOUND</h2>
            <p>The App you are requesting is not found on our system.  please try another apps</p>
            <div className='flex justify-center mt-10'>
              <Link
                to="/apps"
                onClick={handleClearSearch}
                className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Go Back!
              </Link>
            </div>
          </div>

        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
