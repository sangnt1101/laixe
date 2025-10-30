import { useTheme } from '@/Theme'
import { useDispatch, useSelector } from 'react-redux'
import React, { useEffect, useState, useCallback, useMemo } from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native'
import i18n from '@/Translations'
import HeaderScreen from './../../Components/HeaderScreen'
import NotificationManagerStyle from './styles/NotificationManagerStyle'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import { navigate } from '@/Navigators/Root'
import { setLoading } from '@/Store/Common/Common'
import { API } from '@/Services/APICommon'
import { formatDate } from '@/Utils/common-utils'

const NotificationManager = () => {
  const dispatch = useDispatch()
  const { Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = NotificationManagerStyle({ Fonts, Layout, colors })
  const [listNotification, setListNotification] = useState([])
  const { width, height } = Dimensions.get('window')
  const typeUser = useSelector((state) => state.setting.typeUser)

  useEffect(() => {
    getNotification()
  }, [])

  async function getNotification() {
    dispatch(setLoading.action({ isLoading: true }))

    if (typeUser == 1) {
      await API.getListStudentNotification()
        .then((res) => {
          if (res && res.data && res.data.data) {
            // console.log(res.data.data)
            setListNotification(res.data.data)
          }
        })
        .catch((error) => {
          // console.log(error)
        })
    } else {
      await API.getListTeacherNotification()
        .then((res) => {
          if (res && res.data && res.data.data) {
            // console.log(res.data.data)
            setListNotification(res.data.data)
          }
        })
        .catch((error) => {
          // console.log(error)
        })
    }

    dispatch(setLoading.action({ isLoading: false }))
  }

  const NotificationItem = ({ data }) => {
    return (
      <View style={[styles.containerItem]}>
        <View style={styles.touchableItem}>
          {data.created_at && (
            <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>
              {formatDate(data.created_at, 'DD/MM/YYYY HH:mm')}
            </Text>
          )}
          <Text style={{ fontWeight: 'bold' }}>{data.title}</Text>
          <Text style={{ marginTop: 5 }}>{data.data}</Text>
        </View>
      </View>
    )
  }

  const renderItem = ({ item, index }) => {
    return <NotificationItem data={item} />
  }

  const renderMemo = useMemo(() => renderItem)

  return (
    <View style={styles.container}>
      <HeaderScreen
        isShowBack={true}
        textContent={i18n.t('home.label_notifcation')}
      />
      <SafeAreaView style={styles.safeAreaView}>
        <FlatList
          keyExtractor={(item, index) => index.toString()}
          data={listNotification}
          horizontal={false}
          numColumns={1}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          renderItem={renderMemo}
        ></FlatList>
      </SafeAreaView>
    </View>
  )
}

export default NotificationManager
