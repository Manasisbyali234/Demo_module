import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import videoService from '../../services/videoService';

const initialState = {
  videos: [],
  featuredVideos: [],
  currentVideo: null,
  searchResults: [],
  isLoading: false,
  error: null,
  pagination: {
    total: 0,
    pages: 0,
    currentPage: 1,
  },
};

export const fetchVideos = createAsyncThunk(
  'video/fetchVideos',
  async ({ page = 1, limit = 12, moduleId, sort } = {}, { rejectWithValue }) => {
    try {
      const response = await videoService.getVideos({ page, limit, moduleId, sort });
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch videos');
    }
  }
);

export const fetchFeaturedVideos = createAsyncThunk(
  'video/fetchFeaturedVideos',
  async (_, { rejectWithValue }) => {
    try {
      const response = await videoService.getFeaturedVideos();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch featured videos');
    }
  }
);

export const fetchVideoById = createAsyncThunk(
  'video/fetchVideoById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await videoService.getVideoById(id);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch video');
    }
  }
);

export const searchVideos = createAsyncThunk(
  'video/searchVideos',
  async ({ query, page = 1, limit = 12 }, { rejectWithValue }) => {
    try {
      const response = await videoService.searchVideos({ query, page, limit });
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Search failed');
    }
  }
);

export const createVideo = createAsyncThunk(
  'video/createVideo',
  async (videoData, { rejectWithValue }) => {
    try {
      const response = await videoService.createVideo(videoData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create video');
    }
  }
);

export const updateVideo = createAsyncThunk(
  'video/updateVideo',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await videoService.updateVideo(id, data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update video');
    }
  }
);

export const deleteVideo = createAsyncThunk(
  'video/deleteVideo',
  async (id, { rejectWithValue }) => {
    try {
      await videoService.deleteVideo(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete video');
    }
  }
);

const videoSlice = createSlice({
  name: 'video',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVideos.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.videos = action.payload.videos;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchVideos.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchFeaturedVideos.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchFeaturedVideos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.featuredVideos = action.payload;
      })
      .addCase(fetchFeaturedVideos.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchVideoById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVideoById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentVideo = action.payload;
      })
      .addCase(fetchVideoById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(searchVideos.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchVideos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.searchResults = action.payload.videos;
        state.pagination = action.payload.pagination;
      })
      .addCase(searchVideos.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(createVideo.fulfilled, (state, action) => {
        state.videos.push(action.payload);
      })
      .addCase(updateVideo.fulfilled, (state, action) => {
        const index = state.videos.findIndex(v => v._id === action.payload._id);
        if (index !== -1) {
          state.videos[index] = action.payload;
        }
        if (state.currentVideo?._id === action.payload._id) {
          state.currentVideo = action.payload;
        }
      })
      .addCase(deleteVideo.fulfilled, (state, action) => {
        state.videos = state.videos.filter(v => v._id !== action.payload);
      });
  },
});

export const { clearError } = videoSlice.actions;
export default videoSlice.reducer;
