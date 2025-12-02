import { Trash2, Shield } from 'lucide-react';
import { formatVideoDate } from '../../utils/formatDate';

export default function UserList({
  users = [],
  isLoading = false,
  onDeleteUser,
}) {
  if (isLoading) {
    return (
      <div className="text-center py-8">
        <p className="text-textSecondary">Loading users...</p>
      </div>
    );
  }

  if (!users || users.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-textSecondary">No users found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">
              Name
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">
              Email
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">
              Role
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">
              Joined
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">
              Status
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-textPrimary">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user._id}
              className="border-b border-gray-200 hover:bg-gray-50 transition"
            >
              <td className="px-4 py-3 text-sm">{user.name}</td>
              <td className="px-4 py-3 text-sm text-textSecondary">{user.email}</td>
              <td className="px-4 py-3 text-sm">
                <div className="flex items-center space-x-1">
                  {user.role === 'admin' && (
                    <Shield size={16} className="text-primary" />
                  )}
                  <span className="capitalize">{user.role}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-sm">
                {formatVideoDate(user.createdAt)}
              </td>
              <td className="px-4 py-3 text-sm">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.isActive
                      ? 'bg-success bg-opacity-20 text-success'
                      : 'bg-error bg-opacity-20 text-error'
                  }`}
                >
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-4 py-3 text-sm">
                <button
                  onClick={() => onDeleteUser?.(user._id)}
                  className="text-error hover:text-red-700 transition"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
