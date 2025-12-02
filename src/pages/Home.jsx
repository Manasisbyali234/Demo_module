import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVideos } from '../redux/slices/videoSlice';
import { fetchModules } from '../redux/slices/moduleSlice';
import Header from '../components/common/Header';
import VideoCard from '../components/video/VideoCard';
import Loader from '../components/common/Loader';

export default function Home() {
  const dispatch = useDispatch();
  const { modules, isLoading: modulesLoading } = useSelector((state) => state.module);
  const { videos, isLoading: videosLoading } = useSelector((state) => state.video);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const videoPlayerRef = useRef(null);

  useEffect(() => {
    dispatch(fetchModules({ limit: 100 }));
    dispatch(fetchVideos({ limit: 100 }));
  }, [dispatch]);

  if (modulesLoading || videosLoading) {
    return <Loader />;
  }

  const mainFeatured = videos.find(v => v.isFeatured) || videos[0];
  const displayVideo = selectedVideo || mainFeatured;

  const handleVideoSelect = (video) => {
    setSelectedVideo(video);
    setTimeout(() => {
      videoPlayerRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const moduleData = [
    {
      title: "Getting Started",
      description: "Basic introduction to Naukri.com recruitment features and resume search.",
      videos: videos.slice(0, 3)
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 w-full">
        {/* Page Title Section */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-3">
              Tale Global
            </h1>
            <p className="text-lg text-textSecondary max-w-3xl mx-auto">
              Master the Naukri.com platform for recruitment with comprehensive step-by-step video tutorials from industry experts
            </p>
          </div>
        </div>

        {/* Hero Section - Main Tutorial Video */}
        {displayVideo && (
          <div ref={videoPlayerRef} className="bg-gradient-to-b from-orange-50 to-white border-b border-orange-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="relative bg-gray-900 rounded-lg overflow-hidden shadow-xl border-2 border-primary/20">
                <div style={{ paddingBottom: '56.25%', height: 0, position: 'relative' }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${displayVideo.videoUrl.includes('v=') ? displayVideo.videoUrl.split('v=')[1] : displayVideo.videoUrl}`}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 'none',
                    }}
                    allowFullScreen
                    title="Main Tutorial Video"
                  />
                </div>
              </div>
              <div className="mt-6">
                <h2 className="text-3xl font-bold text-textPrimary mb-2">
                  {displayVideo.title}
                </h2>
                <p className="text-textSecondary text-lg">
                  {displayVideo.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Module-Based Video Grid Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-textPrimary mb-4">
              Training Modules
            </h2>
            <p className="text-lg text-textSecondary">
              Explore our comprehensive video tutorials organized by modules
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
          </div>
          
          {videos.length > 0 ? (
            <div className="space-y-20">
              {moduleData.map((module, index) => {
                if (module.videos.length === 0) return null;

                return (
                  <section key={index}>
                    {/* Module Header */}
                    <div className="mb-10">
                      <h2 className="text-2xl font-semibold text-textPrimary mb-3 text-left">
                        Module {index + 1} – {module.title}
                      </h2>
                      <p className="text-textSecondary text-base text-left">
                        {module.description}
                      </p>
                    </div>

                    {/* Video Cards Grid - 3 per row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {module.videos.map((video) => (
                        <VideoCard
                          key={video._id}
                          video={video}
                          onVideoSelect={handleVideoSelect}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-textSecondary text-lg">
                No modules available yet
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}