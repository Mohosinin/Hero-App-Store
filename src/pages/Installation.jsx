import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Star, Download, Trash2 } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

export default function Installation() {
  const [installedApps, setInstalledApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const apps = JSON.parse(localStorage.getItem('installedApps') || '[]');
      setInstalledApps(apps);
      setLoading(false);
    }, 500);
  }, []);


  const handleUninstall = (appId) => {
    const updatedApps = installedApps.filter((app) => app.id !== appId);
    setInstalledApps(updatedApps);
    localStorage.setItem('installedApps', JSON.stringify(updatedApps));
    setToastMessage('App uninstalled successfully!');
    setShowToast(true);
  };


  const formatDownloads = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num;
  };

  const sortedApps = [...installedApps].sort((a, b) => {
    if (sortBy === 'high-low') {
      return b.downloads - a.downloads;
    } else if (sortBy === 'low-high') {
      return a.downloads - b.downloads;
    }
    return 0;
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}

      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Your Installed Apps</h1>
          <p className="text-slate-600">Manage all your installed applications</p>
        </div>


        <div className='flex justify-between items-center mb-5'>
          <h5 className='font-bold text-xl'>{installedApps.length} Apps Found</h5>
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

        {loading ? (
          <LoadingSpinner />
        ) : sortedApps.length === 0 ? (
          <div className="text-center py-16">
            <img
              src="/logo.png"
              alt="404 Error"
              className="w-64 h-64 mx-auto mb-8"
            />
            <h2 className="text-4xl font-bold mb-2">OPPS!! NO Apps Installed Yet</h2>
            <p>Please Installed Your desire Apps to see</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {sortedApps.map((app) => (
              <div
                key={app.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-slate-200"
              >
                <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-full md:w-32 h-32 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <Link
                      to={`/app/${app.id}`}
                      className="text-2xl font-bold text-slate-900 hover:text-violet-600 transition-colors"
                    >
                      {app.title}
                    </Link>
                    <p className="text-slate-600 mb-3">{app.companyName}</p>
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-medium text-slate-700">{app.ratingAvg}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-slate-600">
                        <Download className="w-4 h-4" />
                        <span className="text-sm">{formatDownloads(app.downloads)}</span>
                      </div>
                      <div className="text-sm text-slate-600">
                        {app.size}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleUninstall(app.id)}
                    className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors w-full md:w-auto justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Uninstall</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
