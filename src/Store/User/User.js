import { createAction } from '@reduxjs/toolkit'

export const setUser = {
  initialState: {},
  action: createAction('user/setUserInfo'),
  reducers(state, { payload }) {
    state.info = payload
  },
}

export const setToken = {
  initialState: {},
  action: createAction('user/setToken'),
  reducers(state, { payload }) {
    state.token = payload.token
  },
}
