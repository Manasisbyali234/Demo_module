import { Link } from 'react-router-dom';
import { Play, Lock, CheckCircle } from 'lucide-react';
import { formatTimeAgo } from '../../utils/formatDate';

export default function ModuleSection({ videos, completedVideos = [], isLocked = false }) {
  if (!videos || videos.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-textSecondary">No videos in this section</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {videos.map((video, index) => {
        const isCompleted = completedVideos.includes(video._id);

        return (
          <Link
            key={video._id}
            to={`/video/${video._id}`}
            className="flex items-center space-x-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition group"
          >
            <div className="flex-shrink-0 w-10 h-10 bg-primary bg-opacity-20 rounded-full flex items-center justify-center text-primary font-semibold group-hover:bg-primary group-hover:text-white transition">
              {isLocked ? (
                <Lock size={20} />
              ) : isCompleted ? (
                <CheckCircle size={20} className="text-success" />
              ) : (
                <Play size={16} />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-textPrimary group-hover:text-primary transition line-clamp-1">
                {index + 1}. {video.title}
              </h4>
              <div className="flex items-center space-x-4 text-xs text-textSecondary mt-1">
                {video.duration && <span>{video.duration}</span>}
                {video.createdAt && <span>{formatTimeAgo(video.createdAt)}</span>}
              </div>
            </div>

            {video.views && (
              <div className="text-xs text-textSecondary flex-shrink-0">
                {video.views} views
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
}
