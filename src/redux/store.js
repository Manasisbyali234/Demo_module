import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import videoReducer from './slices/videoSlice';
import moduleReducer from './slices/moduleSlice';
import progressReducer from './slices/progressSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    video: videoReducer,
    module: moduleReducer,
    progress: progressReducer,
  },
});

export default store;
