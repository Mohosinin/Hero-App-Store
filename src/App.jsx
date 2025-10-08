import { createBrowserRouter, RouterProvider, Outlet } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AllApps from './pages/AllApps';
import AppDetails from './pages/AppDetails';
import Installation from './pages/Installation';
import Error404 from './pages/Error404';

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'apps',
        element: <AllApps />,
      },
      {
        path: 'app/:id',
        element: <AppDetails />,
      },
      {
        path: 'installation',
        element: <Installation />,
      },
      {
        path: '*',
        element: <Error404 />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
