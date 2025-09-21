import { configureStore } from '@reduxjs/toolkit';
import pollReducer from '../slices/pollSlice';
import userReducer from '../slices/userSlice';
import chatReducer from '../slices/chatSlice';

export const store = configureStore({
  reducer: {
    poll: pollReducer,
    user: userReducer,
    chat: chatReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['socket/connected', 'socket/disconnected'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;