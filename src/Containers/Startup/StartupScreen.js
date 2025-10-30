import React, { useEffect } from 'react'
import { ActivityIndicator, View, Text, Image } from 'react-native'
import { useTheme } from '@/Theme'
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from '@/Store/User/User'
import { useTranslation } from 'react-i18next'
import { Brand } from '@/Components'
import { API } from '@/Services/APICommon'
import { navigateAndSimpleReset } from '@/Navigators/Root'
import DefaultTheme from '@/Store/Theme/DefaultTheme'
import i18n from '../../Translations'

const StartupScreen = () => {
  const { Layout, Gutters, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const dispatch = useDispatch()
  const typeUser = useSelector((state) => state.setting.typeUser)
  const { t } = useTranslation()

  useEffect(() => {
    checkUserInfo()
  }, [])

  const checkUserInfo = async () => {
    // console.log('typeUser', typeUser)
    if (typeUser == 1) {
      //student
      await API.studentDetail()
        .then((res) => {
          if (res && res.data) {
            if (res.data.status == true && res.data.data) {
              dispatch(setUser.action(res.data.data))
            } else {
              dispatch(setUser.action({}))
            }
          }
        })
        .catch((error) => {
          dispatch(setUser.action({}))
        })
    } else if (typeUser == 2) {
      await API.teacherDetail()
        .then((res) => {
          // console.log(res)
          if (res && res.data) {
            // console.log(res.data)
            if (res.data.status == true && res.data.data) {
              dispatch(setUser.action(res.data.data))
            } else {
              dispatch(setUser.action({}))
            }
          }
        })
        .catch((error) => {
          dispatch(setUser.action({}))
        })
    }

    await new Promise((resolve) => setTimeout(resolve, 1000))

    await dispatch(DefaultTheme.action({ theme: 'default', darkMode: null }))
    await navigateAndSimpleReset('Main')
  }

  return (
    <View
      style={[Layout.fill, Layout.colCenter, { backgroundColor: colors.white }]}
    >
      <Brand />
      <ActivityIndicator size={'large'} style={[Gutters.largeVMargin]} />
    </View>
  )
}

export default StartupScreen
