import { buildSlice } from '@thecodingmachine/redux-toolkit-wrapper'
import { setLoading } from './Common'

export default buildSlice('common', [setLoading], {
  isLoading: false,
}).reducer
