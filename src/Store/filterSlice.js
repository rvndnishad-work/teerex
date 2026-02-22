import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  originalData: [],
  filteredData: [],
  searchQuery: "",
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setOriginalData: (state, action) => {
      state.originalData = action.payload;
      state.filteredData = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.filteredData = state.originalData.filter((item) =>
        item.name.toLowerCase().includes(action.payload.toLowerCase())
      );
    },
  },
});

export const { setOriginalData, setSearchQuery } = filterSlice.actions;
export default filterSlice.reducer;
