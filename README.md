#  - Frontend (Standalone)

A modern, YouTube-like video learning platform frontend built with React.js, Redux Toolkit, and Tailwind CSS.

**✨ Fully Functional Standalone App** - No backend required! All data is stored locally on the frontend.

## Features

- 🎬 **Video Streaming**: Watch videos with React Player supporting YouTube, Vimeo, and uploaded videos
- 📚 **Module Organization**: Browse and learn through structured modules
- 📊 **Progress Tracking**: Track your learning progress across videos and modules
- 🔖 **Bookmarking**: Save videos for later viewing
- 🔍 **Search Functionality**: Search and filter videos by keywords and tags
- 👤 **User Authentication**: Login and registration with JWT-based authentication
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 👨‍💼 **Admin Panel**: Complete content management system for administrators
- 🎨 **Modern UI**: Clean, professional design with Tailwind CSS

## Tech Stack

- **React**: 18.2+ (UI library)
- **Redux Toolkit**: State management
- **React Router**: Client-side routing
- **Tailwind CSS**: Styling
- **Axios**: HTTP client
- **React Player**: Video player
- **React Hook Form**: Form handling
- **Yup**: Data validation
- **Lucide React**: Icons
- **date-fns**: Date formatting
- **React Toastify**: Notifications

## Project Structure

```
src/
├── components/
│   ├── common/           # Reusable components (Header, Footer, Loader, etc.)
│   ├── video/           # Video-related components (VideoCard, VideoGrid, VideoPlayer)
│   ├── module/          # Module components (ModuleSection, ModuleHeader)
│   └── admin/           # Admin components (VideoForm, ModuleForm, Dashboard)
├── pages/               # Page components (Home, Login, VideoDetail, etc.)
├── redux/              # Redux store, slices, and actions
├── services/           # API services
├── hooks/              # Custom React hooks
├── utils/              # Utility functions and constants
└── App.jsx             # Main App component with routing
```

## Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Start the development server**:
```bash
npm start
```

The application will open at `http://localhost:3000`

**No backend setup required!** The application uses mock data stored locally in the browser.

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from create-react-app (irreversible)

## Key Pages

- **Home** (`/`) - Landing page with featured videos and modules
- **Login** (`/login`) - User login
- **Register** (`/register`) - User registration
- **Video Detail** (`/video/:id`) - Watch video with progress tracking
- **Module Detail** (`/module/:id`) - View videos in a module
- **Dashboard** (`/dashboard`) - User learning dashboard
- **Bookmarks** (`/bookmarks`) - View bookmarked videos
- **Search** (`/search`) - Search videos
- **Admin Panel** (`/admin`) - Admin content management

## Features Details

### Authentication
- JWT-based authentication
- Automatic token refresh
- Protected routes for authenticated users
- Admin-only routes

### Video Management
- Play videos from YouTube, Vimeo, or uploaded sources
- Track viewing progress
- Mark videos as complete
- View video statistics

### Bookmarking
- Save videos for later
- Quick access to bookmarked content
- Manage bookmarks

### Search
- Real-time search with debouncing
- Filter by keywords and tags
- Pagination support

### Admin Features
- Create and manage modules
- Create and manage videos
- View platform statistics
- Manage users

## API Integration

The frontend communicates with the backend API through the Axios service layer:

- `services/api.js` - Axios instance with interceptors
- `services/authService.js` - Authentication endpoints
- `services/videoService.js` - Video endpoints
- `services/moduleService.js` - Module endpoints
- `services/progressService.js` - Progress tracking endpoints

### Authentication Flow

1. User logs in/registers
2. Backend returns JWT token
3. Token stored in localStorage
4. Token automatically added to all API requests via interceptor
5. Automatic redirect on token expiration

## State Management

Redux Toolkit is used for state management with the following slices:

- **authSlice**: User authentication state
- **videoSlice**: Videos and search results
- **moduleSlice**: Modules and module data
- **progressSlice**: User progress and bookmarks

## Responsive Design

The application is fully responsive with breakpoints:

- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px - 1279px
- Large Desktop: 1280px+

## Styling

Tailwind CSS is used for styling with a custom color palette:

- Primary: #3B82F6 (Blue)
- Secondary: #667EEA (Purple-Blue)
- Accent: #764BA2 (Purple)
- Success: #10B981 (Green)
- Warning: #F59E0B (Amber)
- Error: #EF4444 (Red)

## Error Handling

- Global error handling through Redux
- Toast notifications for user feedback
- Error message display in components
- API error interceptors

## Performance

- Code splitting with React Router
- Lazy loading of components
- Debounced search
- Optimized re-renders with Redux selectors
- Image optimization

## Test Credentials

See `TEST_CREDENTIALS.md` for demo accounts and instructions.

### Quick Start
1. Login with `john@example.com` (any password)
2. Browse videos and modules
3. Bookmark videos and track progress
4. Use `admin@example.com` to access admin panel

## Data Storage

All data is stored **locally in the browser**:

- **Mock Data**: Sample videos and modules (in `src/utils/mockData.js`)
- **User Progress**: Stored in browser's localStorage per user
- **Authentication**: JWT-like tokens stored in localStorage
- **Persistence**: Data persists across browser sessions until cache is cleared

### Adding More Videos

Edit `src/utils/mockData.js`:

```javascript
mockVideos.push({
  _id: 'v13',
  title: 'New Video',
  description: 'Video description',
  videoUrl: 'https://www.youtube.com/watch?v=VIDEO_ID',
  videoType: 'youtube',
  thumbnail: 'https://image-url.jpg',
  duration: '15:30',
  moduleId: '1',
  // ... other fields
});
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

Build for production:
```bash
npm build
```

Deploy the `build/` folder to:
- **Vercel** (recommended - instant deployment)
- **Netlify**
- **GitHub Pages**
- **Any static hosting**

All users will see the same videos and modules. Each user's progress is tracked locally.

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

This project is part of the  platform.

## Support

For issues and questions, please contact the development team.
