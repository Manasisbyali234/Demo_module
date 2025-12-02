import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserBookmarks, bookmarkVideo } from '../redux/slices/progressSlice';
import { fetchVideos } from '../redux/slices/videoSlice';
import Header from '../components/common/Header';

import VideoGrid from '../components/video/VideoGrid';
import Loader from '../components/common/Loader';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Bookmarks() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { userProgress, isLoading } = useSelector((state) => state.progress);
  const { videos } = useSelector((state) => state.video);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    dispatch(getUserBookmarks());
    dispatch(fetchVideos({ limit: 100 }));
  }, [dispatch, isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return <Loader />;
  }

  const bookmarkedVideoIds = userProgress
    .filter(p => p.bookmarked)
    .map(p => p.videoId);

  const bookmarkedVideos = videos.filter(v =>
    bookmarkedVideoIds.includes(v._id)
  );

  const handleRemoveBookmark = (videoId) => {
    dispatch(bookmarkVideo(videoId));
    toast.success('Bookmark removed');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-2">My Bookmarks</h1>
        <p className="text-textSecondary mb-8">
          {bookmarkedVideos.length} video{bookmarkedVideos.length !== 1 ? 's' : ''} bookmarked
        </p>

        {bookmarkedVideos.length > 0 ? (
          <VideoGrid
            videos={bookmarkedVideos}
            isLoading={false}
            bookmarkedVideos={bookmarkedVideoIds}
            onRemoveBookmark={handleRemoveBookmark}
          />
        ) : (
          <div className="text-center py-12">
            <p className="text-textSecondary text-lg mb-4">
              You haven't bookmarked any videos yet
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition"
            >
              Explore Videos
            </button>
          </div>
        )}
      </main>


    </div>
  );
}
