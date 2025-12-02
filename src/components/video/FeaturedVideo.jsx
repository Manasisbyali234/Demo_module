import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

export default function FeaturedVideo({ video }) {
  if (!video) return null;

  return (
    <div className="relative bg-gradient-to-br from-primary to-secondary rounded-lg overflow-hidden shadow-lg">
      <div className="relative h-96 md:h-96">
        {video.thumbnail && (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-white">
          <div className="mb-4">
            {video.tags && video.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {video.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="inline-block bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-2 line-clamp-2">
            {video.title}
          </h2>
          <p className="text-gray-200 mb-6 line-clamp-2">
            {video.description}
          </p>

          <Link
            to={`/video/${video._id}`}
            className="inline-flex items-center space-x-2 bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition w-fit"
          >
            <Play size={20} />
            <span>Watch Now</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
