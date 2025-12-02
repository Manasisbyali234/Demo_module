import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchModuleById } from '../redux/slices/moduleSlice';
import { fetchVideoById } from '../redux/slices/videoSlice';
import Header from '../components/common/Header';

import ModuleHeader from '../components/module/ModuleHeader';
import ModuleSection from '../components/module/ModuleSection';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

export default function ModuleDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentModule, isLoading } = useSelector((state) => state.module);
  const { userProgress } = useSelector((state) => state.progress);

  useEffect(() => {
    if (id) {
      dispatch(fetchModuleById(id));
    }
  }, [id, dispatch]);

  if (isLoading) {
    return <Loader />;
  }

  if (!currentModule) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
          <ErrorMessage message="Module not found" />
        </main>

      </div>
    );
  }

  const completedVideos = userProgress
    .filter(p => p.completed)
    .map(p => p.videoId);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <ModuleHeader
          module={currentModule}
          completedVideos={completedVideos.length}
          totalVideos={currentModule.videos?.length || 0}
        />

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-textPrimary mb-6">Videos</h2>
          {currentModule.videos && currentModule.videos.length > 0 ? (
            <ModuleSection
              videos={currentModule.videos}
              completedVideos={completedVideos}
            />
          ) : (
            <p className="text-textSecondary text-center py-8">
              No videos in this module yet
            </p>
          )}
        </div>
      </main>


    </div>
  );
}
