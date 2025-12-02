import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProgress, fetchModuleProgress } from '../redux/slices/progressSlice';
import { fetchModules } from '../redux/slices/moduleSlice';
import Header from '../components/common/Header';

import ProgressBar from '../components/common/ProgressBar';
import Loader from '../components/common/Loader';
import { useNavigate } from 'react-router-dom';

export default function UserDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { userProgress, isLoading } = useSelector((state) => state.progress);
  const { modules } = useSelector((state) => state.module);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    dispatch(fetchUserProgress());
    dispatch(fetchModules());
  }, [dispatch, isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return <Loader />;
  }

  const moduleStats = modules.map((module) => {
    const moduleProgressList = userProgress.filter(p => p.videoId); // Simplified for demo
    const completedCount = moduleProgressList.filter(p => p.completed).length;
    const progress = moduleProgressList.length > 0 
      ? Math.round((completedCount / moduleProgressList.length) * 100)
      : 0;

    return {
      ...module,
      progress,
      completed: completedCount,
      total: moduleProgressList.length,
    };
  });

  const totalProgress = userProgress.length > 0
    ? Math.round(
        (userProgress.filter(p => p.completed).length / userProgress.length) * 100
      )
    : 0;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-8">My Learning Dashboard</h1>

        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold text-textPrimary mb-4">Overall Progress</h2>
          <ProgressBar progress={totalProgress} label={`${userProgress.filter(p => p.completed).length} of ${userProgress.length} videos completed`} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-textPrimary mb-6">Module Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {moduleStats.map((module) => (
              <div
                key={module._id}
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer"
                onClick={() => navigate(`/module/${module._id}`)}
              >
                {module.thumbnail && (
                  <img
                    src={module.thumbnail}
                    alt={module.title}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                )}
                <h3 className="text-xl font-semibold text-textPrimary mb-2">
                  {module.title}
                </h3>
                <p className="text-textSecondary text-sm mb-4">
                  {module.description}
                </p>
                <div className="space-y-3">
                  <ProgressBar
                    progress={module.progress}
                    label={`${module.completed} of ${module.total} videos`}
                  />
                  <p className="text-xs text-textSecondary">
                    {module.progress}% complete
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {moduleStats.length === 0 && (
          <div className="text-center py-12">
            <p className="text-textSecondary text-lg mb-4">No modules available yet</p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition"
            >
              Browse Videos
            </button>
          </div>
        )}
      </main>


    </div>
  );
}
