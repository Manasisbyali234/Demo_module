import { mockVideos } from '../utils/mockData';

const videoService = {
  getVideos: async (params = {}) => {
    const { page = 1, limit = 12, moduleId } = params;
    
    let videos = [...mockVideos];
    if (moduleId) {
      videos = videos.filter(v => v.moduleId === moduleId);
    }
    
    const start = (page - 1) * limit;
    const paginatedVideos = videos.slice(start, start + limit);
    
    return Promise.resolve({
      videos: paginatedVideos,
      pagination: {
        total: videos.length,
        pages: Math.ceil(videos.length / limit),
        currentPage: page,
      },
    });
  },

  getVideoById: async (id) => {
    const video = mockVideos.find(v => v._id === id);
    if (!video) {
      return Promise.reject({ response: { status: 404, data: { message: 'Video not found' } } });
    }
    return Promise.resolve(video);
  },

  getFeaturedVideos: async () => {
    const featured = mockVideos.filter(v => v.isFeatured);
    return Promise.resolve(featured);
  },

  searchVideos: async (params = {}) => {
    const { query = '', page = 1, limit = 12 } = params;
    
    const searchTerm = query.toLowerCase();
    let videos = mockVideos.filter(
      v =>
        v.title.toLowerCase().includes(searchTerm) ||
        v.description.toLowerCase().includes(searchTerm) ||
        v.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    
    const start = (page - 1) * limit;
    const paginatedVideos = videos.slice(start, start + limit);
    
    return Promise.resolve({
      videos: paginatedVideos,
      pagination: {
        total: videos.length,
        pages: Math.ceil(videos.length / limit),
        currentPage: page,
      },
    });
  },

  createVideo: async (videoData) => {
    const newVideo = {
      _id: `v${Date.now()}`,
      ...videoData,
      views: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockVideos.push(newVideo);
    return Promise.resolve(newVideo);
  },

  updateVideo: async (id, videoData) => {
    const index = mockVideos.findIndex(v => v._id === id);
    if (index === -1) {
      return Promise.reject({ response: { status: 404, data: { message: 'Video not found' } } });
    }
    const updatedVideo = { ...mockVideos[index], ...videoData, updatedAt: new Date() };
    mockVideos[index] = updatedVideo;
    return Promise.resolve(updatedVideo);
  },

  deleteVideo: async (id) => {
    const index = mockVideos.findIndex(v => v._id === id);
    if (index === -1) {
      return Promise.reject({ response: { status: 404, data: { message: 'Video not found' } } });
    }
    mockVideos.splice(index, 1);
    return Promise.resolve({ message: 'Video deleted' });
  },

  incrementViews: async (id) => {
    const video = mockVideos.find(v => v._id === id);
    if (video) {
      video.views += 1;
    }
    return Promise.resolve(video);
  },

  uploadThumbnail: async (id, file) => {
    return Promise.resolve({ message: 'Thumbnail uploaded' });
  },

  uploadVideo: async (id, file, onProgress) => {
    return Promise.resolve({ message: 'Video uploaded' });
  },
};

export default videoService;
