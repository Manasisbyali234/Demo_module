import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVideoById } from '../redux/slices/videoSlice';
import { bookmarkVideo, updateVideoProgress } from '../redux/slices/progressSlice';
import Header from '../components/common/Header';

import VideoPlayer from '../components/video/VideoPlayer';
import ModuleSection from '../components/module/ModuleSection';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { Share2, Bookmark, BookmarkCheck, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';

export default function VideoDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentVideo, isLoading } = useSelector((state) => state.video);
  const { userProgress } = useSelector((state) => state.progress);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      dispatch(fetchVideoById(id)).catch(() => {
        setError('Failed to load video');
      });
    }
  }, [id, dispatch]);

  if (isLoading) {
    return <Loader />;
  }

  if (error || !currentVideo) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
          <ErrorMessage message={error || 'Video not found'} />
        </main>

      </div>
    );
  }

  const isBookmarked = userProgress.some(
    (p) => p.videoId === currentVideo._id && p.bookmarked
  );
  const isCompleted = userProgress.some(
    (p) => p.videoId === currentVideo._id && p.completed
  );

  const handleBookmark = () => {
    if (!isAuthenticated) {
      toast.error('Please login to bookmark videos');
      return;
    }
    dispatch(bookmarkVideo(currentVideo._id));
    toast.success(isBookmarked ? 'Bookmark removed' : 'Video bookmarked');
  };

  const handleMarkComplete = () => {
    if (!isAuthenticated) {
      toast.error('Please login to track progress');
      return;
    }
    dispatch(updateVideoProgress({ videoId: currentVideo._id, completed: !isCompleted }));
    toast.success(isCompleted ? 'Marked as incomplete' : 'Video marked as complete');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentVideo.title,
        text: currentVideo.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <VideoPlayer
              videoUrl={currentVideo.videoUrl}
              videoType={currentVideo.videoType}
              title={currentVideo.title}
            />

            <div className="mt-6 bg-white rounded-lg shadow p-6">
              <h1 className="text-3xl font-bold text-textPrimary mb-4">
                {currentVideo.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center space-x-4">
                  {isAuthenticated && (
                    <>
                      <button
                        onClick={handleBookmark}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                          isBookmarked
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
                        }`}
                      >
                        {isBookmarked ? (
                          <>
                            <BookmarkCheck size={18} />
                            <span>Bookmarked</span>
                          </>
                        ) : (
                          <>
                            <Bookmark size={18} />
                            <span>Bookmark</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={handleMarkComplete}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                          isCompleted
                            ? 'bg-success text-white'
                            : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
                        }`}
                      >
                        <CheckCircle size={18} />
                        <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                      </button>
                    </>
                  )}
                  <button
                    onClick={handleShare}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-textSecondary rounded-lg hover:bg-gray-200 transition"
                  >
                    <Share2 size={18} />
                    <span>Share</span>
                  </button>
                </div>
              </div>

              <div className="border-t pt-6">
                <p className="text-textSecondary">{currentVideo.description}</p>
                {currentVideo.tags && currentVideo.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {currentVideo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-20">
              <h2 className="text-xl font-bold text-textPrimary mb-4">
                Video Info
              </h2>
              <div className="space-y-4 text-sm">
                {currentVideo.duration && (
                  <div>
                    <p className="text-textSecondary">Duration</p>
                    <p className="font-semibold text-textPrimary">
                      {currentVideo.duration}
                    </p>
                  </div>
                )}
                {currentVideo.views !== undefined && (
                  <div>
                    <p className="text-textSecondary">Views</p>
                    <p className="font-semibold text-textPrimary">
                      {currentVideo.views.toLocaleString()}
                    </p>
                  </div>
                )}
                {currentVideo.createdAt && (
                  <div>
                    <p className="text-textSecondary">Published</p>
                    <p className="font-semibold text-textPrimary">
                      {new Date(currentVideo.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>


    </div>
  );
}
