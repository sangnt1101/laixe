import AsyncStorage from '@react-native-async-storage/async-storage'

export const setToken = async (token) => {
  try {
    await AsyncStorage.setItem('TOKEN', token)
    // console.log('Got new token = ' + token)
  } catch (e) {
    //save error
    // console.log(e)
  }
}

export const getToken = async () => {
  try {
    const token = await AsyncStorage.getItem('TOKEN')
    if (token !== null) {
      // value previously stored
      return token
    }
  } catch (e) {
    // error reading value
    // console.log('error', e)
  }

  return ''
}
