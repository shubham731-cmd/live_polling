import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentPoll: null,
  polls: [],
  results: {},
  isActive: false,
  timeRemaining: 0,
  hasAnswered: false,
  showResults: false,
  pollHistory: [],
};

const pollSlice = createSlice({
  name: 'poll',
  initialState,
  reducers: {
    setCurrentPoll: (state, action) => {
      state.currentPoll = action.payload;
      state.isActive = true;
      state.hasAnswered = false;
      state.showResults = false;
    },
    clearCurrentPoll: (state) => {
      state.currentPoll = null;
      state.isActive = false;
      state.hasAnswered = false;
      state.showResults = false;
      state.timeRemaining = 0;
    },
    updateResults: (state, action) => {
      state.results = action.payload;
    },
    setTimeRemaining: (state, action) => {
      state.timeRemaining = action.payload;
    },
    setHasAnswered: (state, action) => {
      state.hasAnswered = action.payload;
    },
    setShowResults: (state, action) => {
      state.showResults = action.payload;
    },
    addToPollHistory: (state, action) => {
      state.pollHistory.unshift(action.payload);
    },
    setPollHistory: (state, action) => {
      state.pollHistory = action.payload;
    },
    submitAnswer: (state, action) => {
      state.hasAnswered = true;
    },
  },
});

export const {
  setCurrentPoll,
  clearCurrentPoll,
  updateResults,
  setTimeRemaining,
  setHasAnswered,
  setShowResults,
  addToPollHistory,
  setPollHistory,
  submitAnswer,
} = pollSlice.actions;

export default pollSlice.reducer;