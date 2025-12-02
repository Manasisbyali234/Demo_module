import { Users, Video, BookOpen, Eye } from 'lucide-react';

export default function Dashboard({
  totalUsers = 0,
  totalVideos = 0,
  totalModules = 0,
  totalViews = 0,
}) {
  const stats = [
    {
      label: 'Total Users',
      value: totalUsers,
      icon: Users,
      color: 'bg-blue-100',
      textColor: 'text-primary',
    },
    {
      label: 'Total Videos',
      value: totalVideos,
      icon: Video,
      color: 'bg-purple-100',
      textColor: 'text-secondary',
    },
    {
      label: 'Total Modules',
      value: totalModules,
      icon: BookOpen,
      color: 'bg-green-100',
      textColor: 'text-success',
    },
    {
      label: 'Total Views',
      value: totalViews,
      icon: Eye,
      color: 'bg-orange-100',
      textColor: 'text-warning',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-textSecondary text-sm font-medium">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold text-textPrimary mt-2">
                  {stat.value.toLocaleString()}
                </p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <Icon className={`${stat.textColor}`} size={24} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
