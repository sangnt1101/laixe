import { buildSlice } from '@thecodingmachine/redux-toolkit-wrapper'
import {
  setRankStore,
  setTypeUser,
  setFcmToken,
  saveLogin,
  increaseNotificationUnread,
  clearNotificationUnread,
} from './Setting'

export default buildSlice(
  'setting',
  [
    setRankStore,
    setTypeUser,
    setFcmToken,
    saveLogin,
    increaseNotificationUnread,
    clearNotificationUnread,
  ],
  {
    rank: null,
    typeUser: 1,
    fcmToken: null,
    phone: '',
    password: '',
    notificationUnread: 0,
  },
).reducer
