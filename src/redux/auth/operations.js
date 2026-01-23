import { createAsyncThunk } from '@reduxjs/toolkit';

import { api, clearAuthHeader, setAuthHeader } from '../api';

export const register = createAsyncThunk(
  'auth/register',
  async (credentials, thunkAPI) => {
    try {
      const { data } = await api.post('/users/signup', credentials);
      // { user: {name,email}, token }
      setAuthHeader(data.token);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ?? error.message
      );
    }
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async (credentials, thunkAPI) => {
    try {
      const { data } = await api.post('/users/login', credentials);
      setAuthHeader(data.token);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ?? error.message
      );
    }
  }
);

export const logout = createAsyncThunk('auth/logout', async (_, thunkAPI) => {
  try {
    await api.post('/users/logout');
    clearAuthHeader();
  } catch (error) {
    // Even if the request fails (e.g. token expired), we still clear local state.
    clearAuthHeader();
    return thunkAPI.rejectWithValue(
      error?.response?.data?.message ?? error.message
    );
  }
});

export const refreshUser = createAsyncThunk(
  'auth/refresh',
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;
    if (!persistedToken) {
      return thunkAPI.rejectWithValue('No token');
    }

    try {
      setAuthHeader(persistedToken);
      const { data } = await api.get('/users/current');
      return data; // { name, email }
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ?? error.message
      );
    }
  }
);
