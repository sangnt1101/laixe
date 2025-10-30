import { buildSlice } from '@thecodingmachine/redux-toolkit-wrapper'
import { setUser, setToken } from './User'

export default buildSlice('user', [setUser, setToken], {
  token: '',
  info: null,
}).reducer
