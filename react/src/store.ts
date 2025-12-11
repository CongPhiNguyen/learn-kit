
import { configureStore } from '@reduxjs/toolkit';
import { pokemonApi } from './services/pokemon';
import { userApi } from './services/userApi';

export const store = configureStore({
  reducer: {
    [pokemonApi.reducerPath]: pokemonApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(pokemonApi.middleware, userApi.middleware),
});
