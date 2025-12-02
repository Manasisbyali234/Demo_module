# Test Credentials

This application runs entirely on the **frontend** with mock data stored locally. All data is persisted in browser's localStorage.

## Demo Accounts

### Regular User
- **Email**: john@example.com
- **Password**: (any password)
- **Features**: Can watch videos, bookmark, track progress

### Admin User
- **Email**: admin@example.com  
- **Password**: (any password)
- **Features**: Full access to Admin Panel, create/edit modules and videos

## How It Works

1. **All Data is Local**: Videos, modules, and user data are stored in the frontend using JavaScript
2. **Persistent Storage**: User progress and bookmarks are saved in browser's localStorage
3. **Multiple Users**: Each user's progress is stored separately
4. **No Backend Required**: This is a fully functional frontend-only application

## Test Accounts Summary

| Email | Role | Password |
|-------|------|----------|
| john@example.com | User | Any password |
| jane@example.com | User | Any password |
| admin@example.com | Admin | Any password |

## Features to Test

### User Features
- ✅ Browse videos and modules
- ✅ Watch videos (YouTube embedded)
- ✅ Track learning progress
- ✅ Bookmark favorite videos
- ✅ Search videos by title, description, or tags
- ✅ View learning dashboard
- ✅ View bookmarked videos

### Admin Features (admin@example.com)
- ✅ Create new modules
- ✅ Create new videos
- ✅ View admin dashboard with statistics
- ✅ Manage content

## Adding More Videos

Edit `src/utils/mockData.js` and add videos to the `mockVideos` array:

```javascript
{
  _id: 'v13',
  title: 'Your Video Title',
  description: 'Your video description',
  videoUrl: 'https://www.youtube.com/watch?v=VIDEO_ID',
  videoType: 'youtube',
  thumbnail: 'https://image-url.com/image.jpg',
  duration: '15:30',
  moduleId: '1',
  order: 1,
  views: 100,
  tags: ['tag1', 'tag2'],
  isActive: true,
  isFeatured: false,
  createdBy: 'admin',
  createdAt: new Date(),
  updatedAt: new Date(),
}
```

## Storage Location

All data is stored in browser's localStorage:
- User authentication: `token` key
- User progress: `progress_[userId]` keys

## Notes

- Data persists across browser sessions
- Clearing browser cache/localStorage will reset user progress
- Password validation is not enforced (any password works)
- Each user's progress is independent
- Featured videos are marked with `isFeatured: true`
