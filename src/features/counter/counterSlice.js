import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async action example
export const asyncAdd = createAsyncThunk(
  'counter/asyncAdd',
  async (amount) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(amount), 1000);
    });
  }
);

const initialState = { value: 0, status: 'idle' };

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: state => { state.value += 1 },
    decrement: state => { state.value -= 1 },
    addAmount: (state, action) => { state.value += action.payload },
    reset: state => { state.value = 0 },
  },
  extraReducers: builder => {
    builder
      .addCase(asyncAdd.pending, (state) => { state.status = 'loading'; })
      .addCase(asyncAdd.fulfilled, (state, action) => {
        state.value += action.payload;
        state.status = 'idle';
      })
      .addCase(asyncAdd.rejected, (state) => { state.status = 'failed'; });
  }
});

export const { increment, decrement, addAmount, reset } = counterSlice.actions;
export default counterSlice.reducer;
