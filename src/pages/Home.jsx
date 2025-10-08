import { Link } from 'react-router';
import { Apple, Smartphone, Users, Download, Star } from 'lucide-react';
import AppCard from '../components/AppCard';
import { appsData } from '../data/appsData';
import LoadingSpinner from '../components/LoadingSpinner';
import { useEffect, useState } from 'react';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const topApps = appsData.slice(0, 8);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }
  return (
    <div>
      <section className="relative pt-20">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              We Build <br /> <span className="bg-gradient-to-r from-violet-600 to-violet-400 text-transparent bg-clip-text">Productive</span> Apps
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-8">
              At AppStore, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">

              <a
                href="https://play.google.com/"
                className="flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold w-full sm:w-auto justify-center border-2 hover:bg-gray-200 transition-colors"
              >
                <img src='playstore.png' className="w-5 h-5" />
                <span>Play Store</span>
              </a>
              <a
                href="https://www.apple.com/app-store/"
                className="flex items-center space-x-2  text-slate-900 px-6 py-3 rounded-lg font-semibold w-full sm:w-auto justify-center border-2 hover:bg-gray-200 transition-colors"
              >
                <img src='/apple.png' className="w-5 h-5" />
                <span>App Store</span>
              </a>
            </div>
          </div>
          <div className="mt-12">
            <img src="/hero.png" alt="Hero Background" className="mx-auto" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-violet-600 to-violet-400 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Trusted By Millions, Built For You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className=" text-white text-center p-2 ">
              <p>Total Downloads</p>
              <h3 className="text-5xl font-bold mb-2">29.6M</h3>
              <p>21% more than last month</p>
            </div>
            <div className="text-white text-center p-2 ">
              <p>Total Reviews</p>
              <h3 className="text-5xl font-bold mb-2">906K</h3>
              <p>46% more than last month</p>
            </div>
            <div className="text-white text-center p-2 ">
              <p>Active Apps</p>
              <h3 className="text-5xl font-bold mb-2">132+</h3>
              <p>31 more will Launch</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Trending Apps</h2>
              <p className="text-gray-400">Explore All Trending Apps on the Market developed by us</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
          <div className='flex justify-center mt-10'>
            <Link
              to="/apps"
              className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Show All
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
