import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Async thunk to fetch Tesla news from NewsAPI
export const addArray = createAsyncThunk(
  "news/addArray",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://newsapi.org/v2/everything?q=tesla&from=2025-06-12&sortBy=publishedAt&apiKey=a82467e200d84ab2adcb1dba35ef0d73"
      );

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || "Failed to fetch news");
      }

      return data.articles; // Return only the articles array
    } catch (error) {
      return rejectWithValue(error.message || "Network error");
    }
  }
);

// Initial state
const initialState = {
  count: 0,
  array: [],       // This will hold fetched articles
  isLoading: false,
  error: null,
};

// Slice
const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 55;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    // update: (state, action) => {
    //   state.count = action.payload;
    // },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addArray.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addArray.fulfilled, (state, action) => {
        state.isLoading = false;
        state.array = action.payload; // The fetched articles
      })
      .addCase(addArray.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to load news";
      });
  },
});

export const { increment, decrement, update } = newsSlice.actions;
export default newsSlice.reducer;
