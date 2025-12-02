import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import progressService from '../../services/progressService';

const initialState = {
  userProgress: [],
  moduleProgress: [],
  isLoading: false,
  error: null,
};

export const fetchUserProgress = createAsyncThunk(
  'progress/fetchUserProgress',
  async (_, { rejectWithValue }) => {
    try {
      const response = await progressService.getUserProgress();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch progress');
    }
  }
);

export const fetchModuleProgress = createAsyncThunk(
  'progress/fetchModuleProgress',
  async (moduleId, { rejectWithValue }) => {
    try {
      const response = await progressService.getModuleProgress(moduleId);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch module progress');
    }
  }
);

export const updateVideoProgress = createAsyncThunk(
  'progress/updateVideoProgress',
  async ({ videoId, completed }, { rejectWithValue }) => {
    try {
      const response = await progressService.updateProgress(videoId, { completed });
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update progress');
    }
  }
);

export const bookmarkVideo = createAsyncThunk(
  'progress/bookmarkVideo',
  async (videoId, { rejectWithValue }) => {
    try {
      const response = await progressService.toggleBookmark(videoId);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to bookmark video');
    }
  }
);

export const getUserBookmarks = createAsyncThunk(
  'progress/getUserBookmarks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await progressService.getUserBookmarks();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch bookmarks');
    }
  }
);

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProgress.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserProgress.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userProgress = action.payload;
      })
      .addCase(fetchUserProgress.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchModuleProgress.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchModuleProgress.fulfilled, (state, action) => {
        state.isLoading = false;
        state.moduleProgress = action.payload;
      })
      .addCase(fetchModuleProgress.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(updateVideoProgress.fulfilled, (state, action) => {
        const index = state.userProgress.findIndex(p => p.videoId === action.payload.videoId);
        if (index !== -1) {
          state.userProgress[index] = action.payload;
        } else {
          state.userProgress.push(action.payload);
        }
      })
      .addCase(bookmarkVideo.fulfilled, (state, action) => {
        const index = state.userProgress.findIndex(p => p.videoId === action.payload.videoId);
        if (index !== -1) {
          state.userProgress[index] = action.payload;
        } else {
          state.userProgress.push(action.payload);
        }
      })
      .addCase(getUserBookmarks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userProgress = action.payload;
      });
  },
});

export const { clearError } = progressSlice.actions;
export default progressSlice.reducer;
