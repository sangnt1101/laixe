import { useTheme } from '@/Theme'
import { useDispatch, useSelector } from 'react-redux'
import React, { useEffect, useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Text,
  View,
  SafeAreaView,
  Linking,
  Image,
  TouchableOpacity,
} from 'react-native'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import StudentManagementStyle from './styles/StudentManagementStyle'
import SelectCourseModal from './SelectCourseModal'
import { fnAlert, formatMoney } from '@/Utils/common-utils'
import { setLoading } from '@/Store/Common/Common'
import HeaderScreen from '../../Components/HeaderScreen'
import { API } from '@/Services/APICommon'
import { FlatList } from 'react-native-gesture-handler'
import i18n from '../../Translations'
import Config from '../../Config/index.prod';
const StudentManagement = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { Layout, Fonts, Images, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const userInfo = useSelector((state) => state.user.info)
  const styles = StudentManagementStyle({ Layout, Fonts, colors })
  const [listStudent, setListStudent] = useState([])
  const [listCourse, setListCourse] = useState([])
  const [currentCourse, setCurrentCourse] = useState(0)
  const [isShowSelectModal, setIsShowSelectModal] = useState(false)

  useEffect(() => {
    getListStudent()
  }, [currentCourse])

  useEffect(() => {
    getListCourse()
  }, [])

  async function getListStudent() {
    dispatch(setLoading.action({ isLoading: true }))

    var param = {}
    if (listCourse && listCourse.length > 0) {
      param = { course_id: listCourse[currentCourse]._id }
    }

    await API.getListStudent(currentCourse == 0 ? null : param)
      .then((res) => {
        dispatch(setLoading.action({ isLoading: false }))
        if (res && res.data) {
          if (res.data.data) {
            console.log(res.data.data)
            setListStudent(res.data.data)
          } else {
            fnAlert(res.data.message)
          }
        } else {
          fnAlert(t('unknownError'))
        }
      })
      .catch((error) => {
        // console.log(error)
        dispatch(setLoading.action({ isLoading: false }))
        fnAlert(t('unknownError'))
      })
  }

  async function getListCourse() {
    var listCourseData = []
    listCourseData.push(
      ...[
        { _id: -1, code: 'Tất cả' },
        { _id: 0, code: 'Không khóa học' },
      ],
    )

    await API.getListCourse()
      .then((res) => {
        if (res && res.data) {
          if (res.data.data) {
            listCourseData.push(...res.data.data)
            setListCourse(listCourseData)
          } else {
            fnAlert(res.data.message)
          }
        } else {
          fnAlert(t('unknownError'))
        }
      })
      .catch((error) => {
        // console.log(error)
        fnAlert(t('unknownError'))
      })
  }

  const renderItem = (item) => {
    return (
      <View style={styles.itemContainer}>
        <View style={styles.itemContentView}>
          <Image
            style={styles.ImageAccount}
            defaultSource={Images.userDefault}
            source={
              item.avatar
                ? {
                    uri: Config.BASE_URL + item.avatar,
                  }
                : Images.userDefault
            }
          />
          <Text style={[styles.itemContentText, { ...Fonts.textBold }]}>
            {item.fullname}
          </Text>
        </View>
        <View style={styles.itemContentView}>
          <Icons
            name={'phone-outline'}
            size={32}
            color={colors.primary}
            style={styles.iconItem}
          />
          <Text style={styles.itemTitleText}>
            {i18n.t('studentManagement.phone')}
          </Text>
          <Text
            style={[
              styles.itemContentText,
              {
                color: colors.darkGreen,
                ...Fonts.textBold,
                textDecorationLine: 'underline',
              },
            ]}
            onPress={() => {
              item.phone && Linking.openURL('tel:' + item.phone)
            }}
          >
            {item.phone}
          </Text>
        </View>
        <View style={styles.itemContentView}>
          <Icons
            name={'walk'}
            size={32}
            color={colors.primary}
            style={styles.iconItem}
          />
          <Text style={styles.itemTitleText}>
            {i18n.t('studentManagement.learn')}
          </Text>
          <Text style={styles.itemContentText}>
            {item.booking_done + ' ' + i18n.t('studentManagement.lession')}
          </Text>
        </View>
        <View style={styles.itemContentView}>
          <Icons
            name={'calendar-check-outline'}
            size={32}
            color={colors.primary}
            style={styles.iconItem}
          />
          <Text style={styles.itemTitleText}>
            {i18n.t('studentManagement.class')}{' '}
          </Text>
          <Text style={styles.itemContentText}>{item.course}</Text>
        </View>
        <View style={styles.itemContentView}>
          <Icons
            name={'currency-usd'}
            size={32}
            color={colors.primary}
            style={styles.iconItem}
          />
          <Text style={styles.itemTitleText}>
            {i18n.t('studentManagement.money')}
          </Text>
          <Text
            style={[
              styles.itemContentText,
              { color: colors.orange, ...Fonts.textBold },
            ]}
          >
            {formatMoney(
              item.money_rest - (item.promotion ? item.promotion : 0),
            ) + ' đ'}
          </Text>
        </View>
      </View>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <HeaderScreen
        isShowBack={true}
        textContent={t('studentManagement.title')}
      ></HeaderScreen>
      <SafeAreaView style={styles.safeAreaView}>
        {listCourse && listCourse.length > 0 && (
          <View
            style={{
              borderWidth: 1,
              height: 40,
              borderRadius: 20,
              margin: 20,
            }}
          >
            <TouchableOpacity
              style={{
                ...Layout.center,
                flex: 1,
              }}
              onPress={() => {
                setIsShowSelectModal(true)
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
                {'Khóa học: ' + listCourse[currentCourse].code}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <FlatList
          data={listStudent}
          keyExtractor={(item, index) => index.toString()}
          horizontal={false}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => renderItem(item)}
        />

        {isShowSelectModal && (
          <SelectCourseModal
            listData={listCourse}
            callbackClosedModal={(index) => {
              setIsShowSelectModal(false)
              if (index != null) {
                setCurrentCourse(index)
              }
            }}
          />
        )}
      </SafeAreaView>
    </View>
  )
}

export default StudentManagement
