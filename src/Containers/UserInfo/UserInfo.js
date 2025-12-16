import { useTheme } from '@/Theme'
import React, { useEffect, useState } from 'react'
import {
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Image,
  ImageBackground,
  ScrollView,
  Linking,
  KeyboardAvoidingView,
  SafeAreaView,
  Keyboard,
} from 'react-native'
import i18n from '../../Translations'
import HeaderScreen from '../../Components/HeaderScreen'
import { navigateAndSimpleReset, navigate } from '@/Navigators/Root'
import { useDispatch, useSelector } from 'react-redux'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import UserInfoStyle from './styles/UserInfoStyle'
import Config from '../../Config/index.prod';
import ChangePassword from './ChangePassword'
import { setToken } from '@/Services/TokenProvider'
import { setLoading } from '@/Store/Common/Common'
import { setFcmToken } from '@/Store/Setting/Setting'
import { setUser } from '../../Store/User/User'
import { API } from '../../Services/APICommon'
import {
  fnAlert,
  formatMoney,
  mobilevalidate,
  fnAlertYesNo,
  isAndroid,
  dateAddMonth,
  compareTimeCurrent,
  formatDate,
} from '../../Utils/common-utils'

const UserInfo = () => {
  const dispatch = useDispatch()
  const { Common, Fonts, Gutters, Layout, Images, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = UserInfoStyle({ Fonts, Gutters, Layout, colors })
  const userInfo = useSelector((state) => state.user.info)
  const typeUser = useSelector((state) => state.setting.typeUser)
  const fcmToken = useSelector((state) => state.setting.fcmToken)
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [coupon, setCoupon] = useState('')

  useEffect(() => {
    if (userInfo && userInfo.ref && userInfo.ref.phone) {
      setCoupon(userInfo.ref.phone)
    }
  }, [])

  useEffect(() => {
    // console.log(userInfo)
  }, [userInfo])

  const MyView = ({ title, name }) => (
    <View style={styles.keyValueView}>
      <Text style={styles.keyInfoText}>{title}</Text>
      <Text style={styles.valueInfoText}>{name}</Text>
    </View>
  )
  const PhoneNumberView = ({ title, number }) => (
    <View style={styles.keyValueView}>
      <Text style={styles.keyInfoText}>{title}</Text>
      <Text
        style={styles.valueInfoText}
        onPress={() => {
          Linking.openURL('tel:' + number)
        }}
      >
        {number}
      </Text>
    </View>
  )

  const getUserFee = () => {
    var promotion = 0
    if (userInfo && userInfo.finance && userInfo.finance.promotion) {
      promotion = userInfo.finance.promotion
    }
    if (userInfo.driver && userInfo.driver.fee && userInfo.total_fee != null) {
      return (
        formatMoney(userInfo.driver.fee - userInfo.total_fee - promotion) + 'đ'
      )
    } else {
      return 'N/A'
    }
  }

  function getTimeExpireHealth(date) {
    var expiredTime = dateAddMonth(date, 6)
    if (compareTimeCurrent(expiredTime)) {
      return 'Đã hết hạn'
    } else {
      return formatDate(expiredTime, 'DD-MM-YYYY')
    }
  }

  async function updateCoupon() {
    dispatch(setLoading.action({ isLoading: true }))
    let params = {
      coupon: coupon,
    }
    await API.updateCoupon(params)
      .then((res) => {
        dispatch(setLoading.action({ isLoading: false }))
        // console.log(res.data)
        if (res && res.data.status) {
          var userInfoNew = { ...userInfo }
          userInfoNew.ref = { phone: coupon }
          dispatch(setUser.action(userInfoNew))
        } else {
          fnAlert(res.data.message)
          dispatch(setLoading.action({ isLoading: false }))
        }
      })
      .catch((error) => {
        // console.log(error)
        fnAlert(i18n.t('unknownError'))
        dispatch(setLoading.action({ isLoading: false }))
      })
  }

  async function validateInput() {
    Keyboard.dismiss()
    if (coupon.trim() === '') {
      fnAlert('Số điện thoại không được để trống')
      return
    }

    if (!mobilevalidate(coupon)) {
      fnAlert('Số điện thoại không đúng định dạng')
      return
    }

    updateCoupon()
  }

  function removeAccount() {
    fnAlertYesNo(i18n.t('userInfo.remove_des'), async () => {
      dispatch(setLoading.action({ isLoading: true }))
      const params = new FormData()
      params.append('token', fcmToken ? fcmToken : '123')

      if (typeUser == 1) {
        await API.deleteStudent(params)
          .then((res) => {
            dispatch(setLoading.action({ isLoading: false }))
            // console.log(res.data)
            if (res && res.data && res.status) {
              setToken('')
              dispatch(setFcmToken.action({ fcmToken: null }))
              dispatch(setUser.action({}))
              navigateAndSimpleReset('Main')
            } else {
              fnAlert(i18n.t('unknownError'))
              dispatch(setLoading.action({ isLoading: false }))
            }
          })
          .catch((error) => {
            // console.log(error)
            fnAlert(i18n.t('unknownError'))
            dispatch(setLoading.action({ isLoading: false }))
          })
      } else {
        await API.deleteTeacher(params)
          .then((res) => {
            dispatch(setLoading.action({ isLoading: false }))
            if (res && res.data && res.status) {
              setToken('')
              dispatch(setFcmToken.action({ fcmToken: null }))
              dispatch(setUser.action({}))
              navigateAndSimpleReset('Main')
            } else {
              fnAlert(i18n.t('unknownError'))
            }
          })
          .catch((error) => {
            fnAlert(i18n.t('unknownError'))
          })
      }
    })
  }

  function logoutAction() {
    fnAlertYesNo(i18n.t('userInfo.confirm_logout'), async () => {
      dispatch(setLoading.action({ isLoading: true }))
      const params = new FormData()
      params.append('token', fcmToken ? fcmToken : '123')

      if (typeUser == 1) {
        await API.logoutStudent(params)
          .then((res) => {
            dispatch(setLoading.action({ isLoading: false }))
            // console.log(res.data)
            if (res && res.data && res.status) {
              setToken('')
              dispatch(setFcmToken.action({ fcmToken: null }))
              dispatch(setUser.action({}))
              navigateAndSimpleReset('Main')
            } else {
              fnAlert(i18n.t('unknownError'))
              dispatch(setLoading.action({ isLoading: false }))
            }
          })
          .catch((error) => {
            // console.log(error)
            fnAlert(i18n.t('unknownError'))
            dispatch(setLoading.action({ isLoading: false }))
          })
      } else {
        await API.logoutTeacher(params)
          .then((res) => {
            dispatch(setLoading.action({ isLoading: false }))
            if (res && res.data && res.status) {
              setToken('')
              dispatch(setFcmToken.action({ fcmToken: null }))
              dispatch(setUser.action({}))
              navigateAndSimpleReset('Main')
            } else {
              fnAlert(i18n.t('unknownError'))
            }
          })
          .catch((error) => {
            fnAlert(i18n.t('unknownError'))
          })
      }
    })
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <HeaderScreen
        isShowBack={true}
        textContent={i18n.t('userInfo.title')}
        rightIcon={'account-lock'}
        isShowRightIcon={true}
        actionRightIcon={() => {
          removeAccount()
        }}
      />
      <SafeAreaView style={styles.container}>
        <View style={styles.body}>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
          >
            <ImageBackground
              style={styles.backgroundImage}
              source={Images.accountBackground}
              resizeMode="cover"
            >
              <Image
                style={styles.avatar}
                source={
                  userInfo.avatar
                    ? {
                        uri: Config.BASE_URL + userInfo.avatar,
                      }
                    : Images.userDefault
                }
              />

              <View style={styles.accountInfo}>
                <Text style={{ ...styles.boldText, ...styles.whiteColor }}>
                  {userInfo.fullname ? userInfo.fullname : 'N/A'}
                </Text>
                <Text style={{ ...styles.infoText, ...styles.whiteColor }}>
                  {userInfo.phone ? userInfo.phone : 'N/A'}
                </Text>
                <Text style={{ ...styles.infoText, ...styles.whiteColor }}>
                  {typeUser == 1
                    ? i18n.t('userInfo.student_type_1')
                    : i18n.t('userInfo.teacher_type')}
                </Text>
              </View>
            </ImageBackground>
            {typeUser == 1 ? (
              <View>
                <Text style={styles.titleUserText}>
                  {i18n.t('userInfo.user_info')}
                </Text>
                <MyView
                  title={i18n.t('userInfo.birthday')}
                  name={userInfo.birthday ? userInfo.birthday : 'N/A'}
                />
                <MyView
                  title={i18n.t('userInfo.passport')}
                  name={userInfo.passport ? userInfo.passport : 'N/A'}
                />
                <MyView
                  title={i18n.t('userInfo.driver_description')}
                  name={
                    userInfo.driver && userInfo.driver.description
                      ? userInfo.driver.description
                      : 'N/A'
                  }
                />
                <MyView
                  title={i18n.t('userInfo.course')}
                  name={
                    userInfo.course && userInfo.course.code
                      ? userInfo.course.code
                      : 'N/A'
                  }
                />
                <MyView
                  title={i18n.t('userInfo.teacher')}
                  name={
                    userInfo.teacher && userInfo.teacher.fullname
                      ? userInfo.teacher.fullname
                      : 'N/A'
                  }
                />
                <PhoneNumberView
                  title={i18n.t('userInfo.teacher_phone_number')}
                  number={
                    userInfo.teacher && userInfo.teacher.phone
                      ? userInfo.teacher.phone
                      : 'N/A'
                  }
                />
                <MyView
                  title={i18n.t('userInfo.person_reference')}
                  name={
                    userInfo.ref && userInfo.ref.name
                      ? userInfo.ref.name
                      : 'N/A'
                  }
                />
                <PhoneNumberView
                  title={i18n.t('userInfo.phone_reference')}
                  number={
                    userInfo.ref && userInfo.ref.phone
                      ? userInfo.ref.phone
                      : 'N/A'
                  }
                />
                <MyView
                  title={i18n.t('userInfo.fee')}
                  name={
                    userInfo.driver && userInfo.driver.fee
                      ? formatMoney(userInfo.driver.fee) + 'đ'
                      : 'N/A'
                  }
                />
                {userInfo.finance && userInfo.finance.promotion && (
                  <MyView
                    title={'Khuyến mãi:'}
                    name={formatMoney(userInfo.finance.promotion) + 'đ'}
                  />
                )}

                <MyView
                  title={i18n.t('userInfo.total_fee')}
                  name={
                    userInfo.total_fee != null
                      ? formatMoney(userInfo.total_fee) + 'đ'
                      : 'N/A'
                  }
                />
                <MyView title={i18n.t('userInfo.rest')} name={getUserFee()} />
                <MyView
                  title={i18n.t('userInfo.exam_day')}
                  name={
                    userInfo.course && userInfo.course.time_ct
                      ? userInfo.course.time_ct
                      : 'N/A'
                  }
                />
                <View style={styles.keyValueView}>
                  <Text style={styles.keyInfoText}>
                    {i18n.t('userInfo.list_exam_certificate')}
                  </Text>
                  <TouchableOpacity
                    style={styles.seeDetailsButton}
                    onPress={() => {
                      navigate('WebViewPage', {
                        title: i18n.t('userInfo.title_webView_certificate'),
                        link: Config.URL_CERTIFICATES,
                      })
                    }}
                  >
                    <Text style={styles.seeDetailsText}>
                      {i18n.t('userInfo.see_details')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <MyView
                  title={i18n.t('userInfo.close_day')}
                  name={
                    userInfo.course && userInfo.course.end_date
                      ? userInfo.course.end_date
                      : 'N/A'
                  }
                />
                <MyView
                  title={i18n.t('userInfo.main_exam')}
                  name={
                    userInfo.course && userInfo.course.time_sh
                      ? userInfo.course.time_sh
                      : 'N/A'
                  }
                />
                <View style={styles.keyValueView}>
                  <Text style={styles.keyInfoText}>
                    {i18n.t('userInfo.list_examination')}
                  </Text>
                  <TouchableOpacity
                    style={styles.seeDetailsButton}
                    onPress={() => {
                      navigate('WebViewPage', {
                        title: i18n.t('userInfo.title_webView_examination'),
                        link: Config.URL_EXAMIMATION,
                      })
                    }}
                  >
                    <Text style={styles.seeDetailsText}>
                      {i18n.t('userInfo.see_details')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <MyView
                  title={i18n.t('userInfo.result')}
                  name={
                    userInfo.course_done && userInfo.course_done == '1'
                      ? 'Đã hoàn thành'
                      : 'Chưa hoàn thành'
                  }
                />
                <MyView
                  title={i18n.t('userInfo.health_expiration_date')}
                  name={
                    userInfo.finance && userInfo.finance.health_time_1
                      ? userInfo.finance.health_time_1
                      : 'N/A'
                  }
                />
                {userInfo.ref && userInfo.ref.phone ? (
                  <PhoneNumberView
                    title={i18n.t('userInfo.phone_number')}
                    number={
                      userInfo.ref && userInfo.ref.phone
                        ? userInfo.ref.phone
                        : 'N/A'
                    }
                  />
                ) : (
                  <View style={styles.sendContainer}>
                    <Text style={styles.phonenumberText}>
                      {i18n.t('userInfo.phone_number')}
                    </Text>
                    <TextInput
                      style={styles.phonenumberInput}
                      placeholderTextColor={colors.lightGray}
                      value={coupon}
                      onChangeText={setCoupon}
                      keyboardType={'numeric'}
                    ></TextInput>
                    <TouchableOpacity
                      style={styles.sendButton}
                      onPress={() => {
                        validateInput()
                      }}
                    >
                      <Text style={styles.sendText}>
                        {i18n.t('userInfo.send')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ) : (
              <View>
                <Text style={styles.titleUserText}>
                  {i18n.t('userInfo.user_info')}
                </Text>
                <View style={styles.keyValueView}>
                  <Text style={styles.keyInfoText}>
                    {i18n.t('userInfo.list_exam_certificate')}
                  </Text>
                  <TouchableOpacity
                    style={styles.seeDetailsButton}
                    onPress={() => {
                      navigate('WebViewPage', {
                        title: i18n.t('userInfo.title_webView_certificate'),
                        link: Config.URL_CERTIFICATES,
                      })
                    }}
                  >
                    <Text style={styles.seeDetailsText}>
                      {i18n.t('userInfo.see_details')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.keyValueView}>
                  <Text style={styles.keyInfoText}>
                    {i18n.t('userInfo.list_examination')}
                  </Text>
                  <TouchableOpacity
                    style={styles.seeDetailsButton}
                    onPress={() => {
                      navigate('WebViewPage', {
                        title: i18n.t('userInfo.title_webView_examination'),
                        link: Config.URL_EXAMIMATION,
                      })
                    }}
                  >
                    <Text style={styles.seeDetailsText}>
                      {i18n.t('userInfo.see_details')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.keyValueView}>
                  <Text style={styles.keyInfoText}>
                    {i18n.t('userInfo.title_time_test')}
                  </Text>
                  <TouchableOpacity
                    style={styles.seeDetailsButton}
                    onPress={() => {
                      navigate('WebViewPage', {
                        title: i18n.t('userInfo.title_time_test'),
                        link: Config.URL_TIME_TEST,
                      })
                    }}
                  >
                    <Text style={styles.seeDetailsText}>
                      {i18n.t('userInfo.see_details')}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={{ ...styles.button, ...styles.changePassButton }}
                onPress={() => {
                  setShowChangePassword(true)
                }}
              >
                <Text style={styles.buttonText}>
                  {i18n.t('userInfo.change_pass')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{ ...styles.button, ...styles.logoutButton }}
                onPress={() => {
                  logoutAction()
                }}
              >
                <Text style={styles.buttonText}>
                  {i18n.t('userInfo.logout')}
                </Text>
              </TouchableOpacity>
            </View>
            <Text
              style={{ color: colors.text, fontSize: 12, marginBottom: 10 }}
            >
              {'Phiên bản: ' +
                (isAndroid
                  ? Config.VERSION_APP_ANDROID
                  : Config.VERSION_APP_IOS)}
            </Text>
          </ScrollView>
          <ChangePassword
            modalDisplay={showChangePassword}
            callbackClosedModal={() => {
              setShowChangePassword(false)
            }}
            typeUser={typeUser}
          />
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  )
}

export default UserInfo
