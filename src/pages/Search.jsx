import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { searchVideos } from '../redux/slices/videoSlice';
import { bookmarkVideo } from '../redux/slices/progressSlice';
import Header from '../components/common/Header';

import VideoGrid from '../components/video/VideoGrid';
import Loader from '../components/common/Loader';
import useDebounce from '../hooks/useDebounce';
import { toast } from 'react-toastify';

export default function Search() {
  const [searchParams] = useSearchParams();
  const [localSearch, setLocalSearch] = useState(searchParams.get('q') || '');
  const debouncedSearch = useDebounce(localSearch, 500);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { searchResults, isLoading, pagination } = useSelector(
    (state) => state.video
  );
  const { userProgress } = useSelector((state) => state.progress);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (debouncedSearch.trim()) {
      dispatch(searchVideos({ query: debouncedSearch, page: 1 }));
    }
  }, [debouncedSearch, dispatch]);

  const bookmarkedVideoIds = userProgress
    .filter(p => p.bookmarked)
    .map(p => p.videoId);

  const handleBookmark = (videoId) => {
    if (!isAuthenticated) {
      toast.error('Please login to bookmark videos');
      navigate('/login');
      return;
    }
    dispatch(bookmarkVideo(videoId));
    toast.success('Video bookmarked');
  };

  const handleRemoveBookmark = (videoId) => {
    dispatch(bookmarkVideo(videoId));
    toast.success('Bookmark removed');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-textPrimary mb-4">Search Videos</h1>
          <div className="relative">
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search videos, tutorials, topics..."
              className="w-full px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {localSearch.trim() && (
          <div className="mb-6">
            <p className="text-textSecondary">
              {isLoading
                ? 'Searching...'
                : `Found ${pagination?.total || 0} result${
                    (pagination?.total || 0) !== 1 ? 's' : ''
                  } for "${localSearch}"`}
            </p>
          </div>
        )}

        {isLoading && <Loader />}

        {!isLoading && searchResults.length > 0 && (
          <VideoGrid
            videos={searchResults}
            isLoading={false}
            bookmarkedVideos={bookmarkedVideoIds}
            onBookmark={handleBookmark}
            onRemoveBookmark={handleRemoveBookmark}
          />
        )}

        {!isLoading && localSearch.trim() && searchResults.length === 0 && (
          <div className="text-center py-12">
            <p className="text-textSecondary text-lg mb-4">
              No videos found for "{localSearch}"
            </p>
            <p className="text-textSecondary mb-6">
              Try searching for different keywords or topics
            </p>
            <button
              onClick={() => {
                setLocalSearch('');
                navigate('/');
              }}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition"
            >
              Browse All Videos
            </button>
          </div>
        )}

        {!isLoading && !localSearch.trim() && (
          <div className="text-center py-12">
            <p className="text-textSecondary text-lg">
              Enter a search term to find videos
            </p>
          </div>
        )}
      </main>


    </div>
  );
}
