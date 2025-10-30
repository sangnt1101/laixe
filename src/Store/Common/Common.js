import { createAction } from '@reduxjs/toolkit'

export const setLoading = {
  initialState: {},
  action: createAction('common/setLoading'),
  reducers(state, { payload }) {
    state.isLoading = payload.isLoading
  },
}
