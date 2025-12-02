import { Link } from 'react-router-dom';
import Header from '../components/common/Header';


export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-3xl font-bold text-textPrimary mb-2">
            Page Not Found
          </h2>
          <p className="text-textSecondary mb-8 max-w-md">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition font-semibold"
            >
              Go to Home
            </Link>
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-gray-200 text-textPrimary rounded-lg hover:bg-gray-300 transition font-semibold"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </main>


    </div>
  );
}
