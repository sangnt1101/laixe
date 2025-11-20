import {createAction} from '@reduxjs/toolkit';

export const setRankStore = {
  initialState: {},
  action: createAction('setting/setRank'),
  reducers(state, {payload}) {
    state.rank = payload.rank;
  },
};

export const setTypeUser = {
  initialState: {},
  action: createAction('setting/typeUser'),
  reducers(state, {payload}) {
    state.typeUser = payload.typeUser;
  },
};

export const setFcmToken = {
  initialState: {},
  action: createAction('setting/fcmToken'),
  reducers(state, {payload}) {
    state.fcmToken = payload.fcmToken;
  },
};

export const saveLogin = {
  initialState: {},
  action: createAction('setting/saveLogin'),
  reducers(state, {payload}) {
    state.phone = payload.phone;
    state.password = payload.password;
  },
};

export const increaseNotificationUnread = {
  initialState: {},
  action: createAction('setting/increaseNotificationUnread'),
  reducers(state) {
    state.notificationUnread = (state.notificationUnread || 0) + 1;
  },
};

export const clearNotificationUnread = {
  initialState: {},
  action: createAction('setting/clearNotificationUnread'),
  reducers(state) {
    state.notificationUnread = 0;
  },
};
