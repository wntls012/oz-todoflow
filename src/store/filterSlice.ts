import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Filter } from '../types/todo';

const initialState: { value: Filter } = { value: 'all' };
const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<Filter>) {
      // TODO 3-1: 선택한 필터(action.payload)를 state.value에 저장하세요.
    },
  },
});
export const { setFilter } = filterSlice.actions;
export default filterSlice.reducer;
