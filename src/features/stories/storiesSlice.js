import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchTopStories,
  fetchNewStories,
  fetchBestStories,
} from "../../services/api/hackerNewsApi";

// Thunks
export const loadTopStories = createAsyncThunk(
  "stories/loadTopStories",
  fetchTopStories
);

export const loadBestStories = createAsyncThunk(
  "stories/loadBestStories",
  fetchBestStories
);

export const loadNewStories = createAsyncThunk(
  "stories/loadNewStories",
  fetchNewStories
);

const storiesSlice = createSlice({
  name: "stories",
  initialState: {
    top: { items: [], loading: false, error: null },
    new: { items: [], loading: false, error: null },
    best: { items: [], loading: false, error: null },
    currentType: "top",
  },
  reducers: {
    clearStories: (state, action) => {
      const type = action.payload || state.currentType;
      if (state[type]) {
        state[type].items = [];
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(
        (action) => action.type.endsWith("/pending"),
        (state, action) => {
          const type = getStoryType(action.type);
          if (state[type]) {
            state[type].loading = true;
            state[type].error = null;
          }
        }
      )
      .addMatcher(
        (action) => action.type.endsWith("/fulfilled"),
        (state, action) => {
          const type = getStoryType(action.type);
          if (state[type]) {
            state[type].loading = false;
            state[type].items = action.payload;
            state.currentType = type;
          }
        }
      )
      .addMatcher(
        (action) => action.type.endsWith("/rejected"),
        (state, action) => {
          const type = getStoryType(action.type);
          if (state[type]) {
            state[type].loading = false;
            state[type].error = action.error.message;
          }
        }
      );
  },
});

// Helper
function getStoryType(actionType) {
  if (actionType.includes("Top")) return "top";
  if (actionType.includes("New")) return "new";
  if (actionType.includes("Best")) return "best";
  return "top";
}

export const { clearStories } = storiesSlice.actions;
export default storiesSlice.reducer;