import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API } from "../api";

export const searchSuggestions = createAsyncThunk(
  "tags/searchSuggestions",
  async (q) => {
    const res = await API.get(`/search?q=${q}`);
    return res.data.data;
  }
);

export const addSuggestion = createAsyncThunk(
  "tags/addSuggestion",
  async (name) => {
    const res = await API.post("/add", { name });
    return res.data.data;
  }
);

const tagsSlice = createSlice({
  name: "tags",
  initialState: {
    suggestions: [],
    selectedTags: [],
    loading: false,
    error: null,
  },

  reducers: {
    addSelectedTag: (state, action) => {
      state.selectedTags.push(action.payload);
    },
    removeTag: (state, action) => {
      state.selectedTags = state.selectedTags.filter(
        (tag) => tag._id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(searchSuggestions.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchSuggestions.fulfilled, (state, action) => {
        state.suggestions = action.payload;
        state.loading = false;
      })
      .addCase(searchSuggestions.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })
      .addCase(addSuggestion.pending, (state) => {
        state.loading = true;
      })
      .addCase(addSuggestion.fulfilled, (state, action) => {
        state.suggestions.push(action.payload);
        state.loading = false;
      })
      .addCase(addSuggestion.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      });
  },
});

export const { addSelectedTag, removeTag } = tagsSlice.actions;
export default tagsSlice.reducer;
