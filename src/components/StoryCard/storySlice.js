import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchTopStories,
  fetchNewStories,
  fetchBestStories,
} from "../../services/api/hackerNewsApi";

export const loadTopStories = createAsyncThunk(
  "stories/loadTopStories",
  async () => {
    const stories = await fetchTopStories();
    return stories;
  }
);

export const loadBestStories = createAsyncThunk(
  "stories/loadBestStories",
  async () => {
    const stories = await fetchBestStories();
    return stories;
  }
);

export const loadNewStories = createAsyncThunk(
  "stories/loadNewStories",
  async () => {
    const stories = await fetchNewStories();
    return stories;
  }
);

const storiesSlice = createSlice({
  name: "stories",
  initialState: {
    // Separate storage for each type
    top: { items: [], loading: false, error: null },
    best: { items: [], loading: false, error: null },
    new: { items: [], loading: false, error: null },
    // currentType inside initialState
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
      // Handle all 3 thunks
      .addMatcher(
        (action) => action.type.endsWith("/pending"),
        (state, action) => {
          const type = getStoryType(action.type);
          state[type].loading = true;
          state[type].error = null;
        }
      )
      .addMatcher(
        (action) => action.type.endsWith("/fulfilled"),
        (state, action) => {
          const type = getStoryType(action.type); // Define type here!
          state[type].loading = false;
          state[type].items = action.payload; // Fixed: store items, not error
          state.currentType = type;
        }
      )
      .addMatcher(
        (action) => action.type.endsWith("/rejected"),
        (state, action) => {
          const type = getStoryType(action.type);
          state[type].loading = false;
          state[type].error = action.error.message;
        }
      );
  },
});

// Helper function to extract story type
function getStoryType(actionType) {
  if (actionType.includes("Top")) return "top";
  if (actionType.includes("New")) return "new";
  if (actionType.includes("Best")) return "best";
  return "top"; // default
}

export const { clearStories } = storiesSlice.actions;
export default storiesSlice.reducer;