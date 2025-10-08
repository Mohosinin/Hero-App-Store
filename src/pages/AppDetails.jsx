import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { Star, Download, MessageSquare, ArrowLeft } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { appsData } from '../data/appsData';

export default function AppDetails() {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const foundApp = appsData.find((a) => a.id === parseInt(id));
      setApp(foundApp);
      setLoading(false);

      if (foundApp) {
        const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
        setIsInstalled(installedApps.some((a) => a.id === foundApp.id));
      }
    }, 500);
  }, [id]);

  const handleInstall = () => {
    if (!isInstalled && app) {
      const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
      installedApps.push(app);
      localStorage.setItem('installedApps', JSON.stringify(installedApps));
      setIsInstalled(true);
      setShowToast(true);
    }
  };

  const formatDownloads = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num;
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!app) {
    return (
      <div className="min-h-screen bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-amber-100 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6">
              <div className="text-6xl">🚫</div>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-4">OPPPS! APP NOT FOUND</h1>
            <p className="text-slate-600 mb-8">The app you are looking for does not exist or has been removed.</p>
            <Link
              to="/apps"
              className="inline-flex items-center space-x-2 bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Browse All Apps</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const chartData = app.ratings.map((rating) => ({
    name: rating.name,
    count: rating.count,
  }));

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      {showToast && (
        <Toast
          message="App installed successfully!"
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}

      <div className="container mx-auto px-4">
        <Link
          to="/apps"
          className="inline-flex items-center space-x-2 text-violet-600 hover:text-violet-700 mb-6 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Apps</span>
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="md:col-span-1">
              <img
                src={app.image}
                alt={app.title}
                className="w-full rounded-xl shadow-md"
              />
            </div>

            <div className="md:col-span-2">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{app.title}</h1>
              <p className="text-lg text-slate-600 mb-6">{app.companyName}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

                <div className="bg-green-100 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Download className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{formatDownloads(app.downloads)}</div>
                  <div className="text-sm text-slate-600">Downloads</div>
                </div>
                <div className="bg-amber-100 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{app.ratingAvg}</div>
                  <div className="text-sm text-slate-600">Rating</div>
                </div>
                <div className="bg-violet-100 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <MessageSquare className="w-5 h-5 text-violet-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{formatDownloads(app.reviews)}</div>
                  <div className="text-sm text-slate-600">Reviews</div>
                </div>
              </div>

              <button
                onClick={handleInstall}
                disabled={isInstalled}
                className={`w-full md:w-auto px-8 py-3 rounded-lg font-semibold transition-colors ${isInstalled
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
              >
                {isInstalled ? 'Installed' : `Install Now (${app.size})`}
              </button>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Ratings</h2>
            <div className="bg-slate-50 rounded-lg p-4">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData} layout='vertical'>
                  <CartesianGrid stroke="#eee" horizontal={false} vertical={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#ff9800" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Description</h2>
          <p className="text-slate-700 leading-relaxed">{app.description}</p>
        </div>
      </div>
    </div>
  );
}
