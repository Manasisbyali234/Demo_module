import VideoCard from './VideoCard';
import Loader from '../common/Loader';

export default function VideoGrid({
  videos,
  isLoading,
  bookmarkedVideos = [],
  onBookmark,
  onRemoveBookmark,
}) {
  if (isLoading) {
    return <Loader />;
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-textSecondary text-lg">No videos found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {videos.map((video) => (
        <VideoCard
          key={video._id}
          video={video}
          isBookmarked={bookmarkedVideos.includes(video._id)}
          onBookmark={onBookmark}
          onRemoveBookmark={onRemoveBookmark}
        />
      ))}
    </div>
  );
}
