import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

export default function VideoCard({
  video,
  onVideoSelect,
}) {
  const handleVideoClick = () => {
    if (onVideoSelect) {
      onVideoSelect(video);
    }
  };

  const WrapperComponent = onVideoSelect ? 'div' : Link;
  const wrapperProps = onVideoSelect
    ? { onClick: handleVideoClick }
    : { to: `/video/${video._id}` };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group cursor-pointer h-full flex flex-col hover:border-primary hover:border">
      <WrapperComponent {...wrapperProps} className="flex flex-col h-full">
        <div className="relative overflow-hidden bg-gray-300 h-48 flex-shrink-0">
          {video.thumbnail ? (
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-400">
              <Play size={48} className="text-white opacity-50" />
            </div>
          )}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
            <Play size={48} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 fill-white" />
          </div>
          {video.duration && (
            <div className="absolute bottom-2 right-2 bg-black bg-opacity-90 px-2 py-1 rounded text-xs text-white font-semibold">
              {video.duration}
            </div>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-bold text-textPrimary line-clamp-2 mb-2 group-hover:text-primary transition text-sm leading-tight">
            {video.title}
          </h3>
          
          <p className="text-xs text-textSecondary line-clamp-2 mb-4 flex-grow">
            {video.description}
          </p>
        </div>
      </WrapperComponent>
    </div>
  );
}
