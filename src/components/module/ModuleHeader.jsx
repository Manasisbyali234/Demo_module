import { ChevronRight } from 'lucide-react';

export default function ModuleHeader({ module, completedVideos = 0, totalVideos = 0 }) {
  const progress = totalVideos > 0 ? Math.round((completedVideos / totalVideos) * 100) : 0;

  return (
    <div className="bg-gradient-to-r from-primary to-secondary rounded-lg p-6 md:p-8 text-white mb-8">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{module.title}</h1>
          <p className="text-blue-100">{module.description}</p>
        </div>
        {module.thumbnail && (
          <img
            src={module.thumbnail}
            alt={module.title}
            className="w-32 h-32 rounded-lg object-cover opacity-80"
          />
        )}
      </div>

      <div className="mt-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">Progress</span>
          <span className="text-sm font-semibold">{progress}%</span>
        </div>
        <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
          <div
            className="bg-white h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm text-blue-100 mt-2">
          {completedVideos} of {totalVideos} videos completed
        </p>
      </div>
    </div>
  );
}
