import { Link } from 'react-router';
import { Star, Download } from 'lucide-react';

export default function AppCard({ app }) {
  const formatDownloads = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num;
  };

  return (
    <Link
      to={`/app/${app.id}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-slate-200 hover:border-violet-400"
    >
      <div className="aspect-[5/4] overflow-hidden">
        <img
          src={app.image}
          alt={app.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-slate-900 mb-2 truncate group-hover:text-violet-600 transition-colors">
          {app.title}
        </h3>
        <p className="text-sm text-slate-600 mb-3 truncate">{app.companyName}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 text-green-500">
            <Download className="w-4 h-4" />
            <span className="text-sm">{formatDownloads(app.downloads)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium text-slate-700">{app.ratingAvg}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
