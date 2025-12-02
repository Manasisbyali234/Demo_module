import { mockModules, mockVideos } from '../utils/mockData';

const moduleService = {
  getModules: async (params = {}) => {
    const { page = 1, limit = 12 } = params;
    
    const start = (page - 1) * limit;
    const paginatedModules = mockModules.slice(start, start + limit);
    
    return Promise.resolve({
      modules: paginatedModules,
      pagination: {
        total: mockModules.length,
        pages: Math.ceil(mockModules.length / limit),
        currentPage: page,
      },
    });
  },

  getModuleById: async (id) => {
    const module = mockModules.find(m => m._id === id);
    if (!module) {
      return Promise.reject({ response: { status: 404, data: { message: 'Module not found' } } });
    }
    
    const videos = mockVideos.filter(v => v.moduleId === id);
    return Promise.resolve({
      ...module,
      videos,
    });
  },

  createModule: async (moduleData) => {
    const newModule = {
      _id: `m${Date.now()}`,
      ...moduleData,
      videoCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockModules.push(newModule);
    return Promise.resolve(newModule);
  },

  updateModule: async (id, moduleData) => {
    const index = mockModules.findIndex(m => m._id === id);
    if (index === -1) {
      return Promise.reject({ response: { status: 404, data: { message: 'Module not found' } } });
    }
    const updatedModule = { ...mockModules[index], ...moduleData, updatedAt: new Date() };
    mockModules[index] = updatedModule;
    return Promise.resolve(updatedModule);
  },

  deleteModule: async (id) => {
    const index = mockModules.findIndex(m => m._id === id);
    if (index === -1) {
      return Promise.reject({ response: { status: 404, data: { message: 'Module not found' } } });
    }
    mockModules.splice(index, 1);
    return Promise.resolve({ message: 'Module deleted' });
  },

  getModuleVideos: async (id, params = {}) => {
    const { page = 1, limit = 12 } = params;
    
    let videos = mockVideos.filter(v => v.moduleId === id);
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

  uploadThumbnail: async (id, file) => {
    return Promise.resolve({ message: 'Thumbnail uploaded' });
  },
};

export default moduleService;
