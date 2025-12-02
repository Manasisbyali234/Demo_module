import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import moduleService from '../../services/moduleService';

const initialState = {
  modules: [],
  currentModule: null,
  isLoading: false,
  error: null,
  pagination: {
    total: 0,
    pages: 0,
    currentPage: 1,
  },
};

export const fetchModules = createAsyncThunk(
  'module/fetchModules',
  async ({ page = 1, limit = 12 } = {}, { rejectWithValue }) => {
    try {
      const response = await moduleService.getModules({ page, limit });
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch modules');
    }
  }
);

export const fetchModuleById = createAsyncThunk(
  'module/fetchModuleById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await moduleService.getModuleById(id);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch module');
    }
  }
);

export const createModule = createAsyncThunk(
  'module/createModule',
  async (moduleData, { rejectWithValue }) => {
    try {
      const response = await moduleService.createModule(moduleData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create module');
    }
  }
);

export const updateModule = createAsyncThunk(
  'module/updateModule',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await moduleService.updateModule(id, data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update module');
    }
  }
);

export const deleteModule = createAsyncThunk(
  'module/deleteModule',
  async (id, { rejectWithValue }) => {
    try {
      await moduleService.deleteModule(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete module');
    }
  }
);

const moduleSlice = createSlice({
  name: 'module',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchModules.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchModules.fulfilled, (state, action) => {
        state.isLoading = false;
        state.modules = action.payload.modules;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchModules.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchModuleById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchModuleById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentModule = action.payload;
      })
      .addCase(fetchModuleById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(createModule.fulfilled, (state, action) => {
        state.modules.push(action.payload);
      })
      .addCase(updateModule.fulfilled, (state, action) => {
        const index = state.modules.findIndex(m => m._id === action.payload._id);
        if (index !== -1) {
          state.modules[index] = action.payload;
        }
        if (state.currentModule?._id === action.payload._id) {
          state.currentModule = action.payload;
        }
      })
      .addCase(deleteModule.fulfilled, (state, action) => {
        state.modules = state.modules.filter(m => m._id !== action.payload);
      });
  },
});

export const { clearError } = moduleSlice.actions;
export default moduleSlice.reducer;
