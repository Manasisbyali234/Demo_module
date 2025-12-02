import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchModules } from '../redux/slices/moduleSlice';
import { fetchVideos } from '../redux/slices/videoSlice';
import Header from '../components/common/Header';

import Dashboard from '../components/admin/Dashboard';
import VideoForm from '../components/admin/VideoForm';
import ModuleForm from '../components/admin/ModuleForm';
import Loader from '../components/common/Loader';

export default function AdminPanel() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { modules, isLoading: modulesLoading } = useSelector((state) => state.module);
  const { videos, isLoading: videosLoading } = useSelector((state) => state.video);
  const [editingModule, setEditingModule] = useState(null);
  const [editingVideo, setEditingVideo] = useState(null);
  const [showModuleForm, setShowModuleForm] = useState(false);
  const [showVideoForm, setShowVideoForm] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/');
      return;
    }

    dispatch(fetchModules({ limit: 100 }));
    dispatch(fetchVideos({ limit: 100 }));
  }, [dispatch, isAuthenticated, user, navigate]);

  if (!isAuthenticated || user?.role !== 'admin') {
    return null;
  }

  if (modulesLoading || videosLoading) {
    return <Loader />;
  }

  const handleCreateModule = (data) => {
    console.log('Creating module:', data);
    setShowModuleForm(false);
  };

  const handleCreateVideo = (data) => {
    console.log('Creating video:', data);
    setShowVideoForm(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-8">Admin Panel</h1>

        <Dashboard
          totalUsers={0}
          totalVideos={videos.length}
          totalModules={modules.length}
          totalViews={0}
        />

        <div className="mt-8">
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => {
                setShowModuleForm(true);
                setEditingModule(null);
              }}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition"
            >
              Create Module
            </button>
            <button
              onClick={() => {
                setShowVideoForm(true);
                setEditingVideo(null);
              }}
              className="px-6 py-2 bg-secondary text-white rounded-lg hover:bg-blue-500 transition"
            >
              Create Video
            </button>
          </div>

          {showModuleForm && (
            <ModuleForm
              onSubmit={handleCreateModule}
              onCancel={() => setShowModuleForm(false)}
            />
          )}

          {showVideoForm && (
            <VideoForm
              modules={modules}
              onSubmit={handleCreateVideo}
              onCancel={() => setShowVideoForm(false)}
            />
          )}

          {!showModuleForm && !showVideoForm && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-textPrimary mb-6">
                Content Management
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <p className="text-textSecondary text-sm">Total Modules</p>
                  <p className="text-3xl font-bold text-primary">{modules.length}</p>
                </div>
                <div className="bg-purple-50 p-6 rounded-lg">
                  <p className="text-textSecondary text-sm">Total Videos</p>
                  <p className="text-3xl font-bold text-secondary">{videos.length}</p>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold text-textPrimary mb-4">
                  Recent Modules
                </h3>
                <div className="space-y-2">
                  {modules.slice(0, 5).map((module) => (
                    <div
                      key={module._id}
                      className="p-4 bg-gray-50 rounded-lg flex justify-between items-center"
                    >
                      <div>
                        <p className="font-semibold text-textPrimary">
                          {module.title}
                        </p>
                        <p className="text-sm text-textSecondary">
                          {module.videoCount || 0} videos
                        </p>
                      </div>
                      <button className="px-4 py-2 text-primary hover:underline">
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>


    </div>
  );
}
