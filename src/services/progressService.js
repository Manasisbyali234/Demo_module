import { mockProgress } from '../utils/mockData';

const getStorageKey = (userId) => `progress_${userId}`;

const getUserIdFromToken = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  try {
    const decoded = JSON.parse(atob(token));
    return decoded.id;
  } catch {
    return null;
  }
};

const loadProgressFromStorage = (userId) => {
  const stored = localStorage.getItem(getStorageKey(userId));
  if (stored) {
    return JSON.parse(stored);
  }
  return mockProgress.filter(p => p.userId === userId);
};

const saveProgressToStorage = (userId, progress) => {
  localStorage.setItem(getStorageKey(userId), JSON.stringify(progress));
};

const progressService = {
  getUserProgress: async () => {
    const userId = getUserIdFromToken();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } },
      });
    }

    const userProgress = loadProgressFromStorage(userId);
    return Promise.resolve(userProgress);
  },

  getModuleProgress: async (moduleId) => {
    const userId = getUserIdFromToken();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } },
      });
    }

    const userProgress = loadProgressFromStorage(userId);
    const moduleProgress = userProgress.filter(p => p.moduleId === moduleId);
    return Promise.resolve(moduleProgress);
  },

  updateProgress: async (videoId, progressData) => {
    const userId = getUserIdFromToken();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } },
      });
    }

    let userProgress = loadProgressFromStorage(userId);
    const existingIndex = userProgress.findIndex(
      p => p.videoId === videoId && p.userId === userId
    );

    if (existingIndex >= 0) {
      userProgress[existingIndex] = {
        ...userProgress[existingIndex],
        ...progressData,
      };
    } else {
      userProgress.push({
        _id: `p${Date.now()}`,
        userId,
        videoId,
        ...progressData,
      });
    }

    saveProgressToStorage(userId, userProgress);
    const updated = userProgress.find(
      p => p.videoId === videoId && p.userId === userId
    );
    return Promise.resolve(updated);
  },

  toggleBookmark: async (videoId) => {
    const userId = getUserIdFromToken();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } },
      });
    }

    let userProgress = loadProgressFromStorage(userId);
    const existing = userProgress.find(
      p => p.videoId === videoId && p.userId === userId
    );

    if (existing) {
      existing.bookmarked = !existing.bookmarked;
    } else {
      userProgress.push({
        _id: `p${Date.now()}`,
        userId,
        videoId,
        completed: false,
        bookmarked: true,
      });
    }

    saveProgressToStorage(userId, userProgress);
    const updated = userProgress.find(
      p => p.videoId === videoId && p.userId === userId
    );
    return Promise.resolve(updated);
  },

  getUserBookmarks: async (params = {}) => {
    const userId = getUserIdFromToken();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } },
      });
    }

    const userProgress = loadProgressFromStorage(userId);
    const bookmarks = userProgress.filter(p => p.bookmarked);
    return Promise.resolve(bookmarks);
  },

  getVideoProgress: async (videoId) => {
    const userId = getUserIdFromToken();
    if (!userId) {
      return Promise.reject({
        response: { status: 401, data: { message: 'Not authenticated' } },
      });
    }

    const userProgress = loadProgressFromStorage(userId);
    const progress = userProgress.find(
      p => p.videoId === videoId && p.userId === userId
    );
    return Promise.resolve(progress || { videoId, completed: false, bookmarked: false });
  },

  markVideoComplete: async (videoId) => {
    return progressService.updateProgress(videoId, { completed: true });
  },

  markVideoIncomplete: async (videoId) => {
    return progressService.updateProgress(videoId, { completed: false });
  },
};

export default progressService;
