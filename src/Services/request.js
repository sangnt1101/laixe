import axios from 'axios'
import handleError from '@/Services/utils/handleError'
import { getToken } from './TokenProvider'
import  Config  from '@/Config/index.prod'

const instance = axios.create({
  baseURL: Config.BASE_URL,
  headers: {
    Accept: '*/*',
    'Content-Type': 'application/json',
  },
  timeout: 1000,
})

instance.interceptors.request.use(
  async (config) => {
    const userToken = await getToken()
    // config.headers['Accept'] = 'application/json'
    // config.headers['Content-Type'] = 'application/json'
    if (userToken) {
      config.headers['Authorization'] = 'Bearer ' + userToken
    }

    return config
  },
  (error) => error,
)

instance.interceptors.response.use(
  (response) => response,
  ({ message, response: { data, status } }) => {
    return handleError({ message, data, status })
  },
)

export default instance
