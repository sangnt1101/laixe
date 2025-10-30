import { useTheme } from '@/Theme'
import React, { useEffect, useState, useRef } from 'react'
import {
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Image,
  StatusBar,
  BackHandler,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native'

import { useDispatch, useSelector } from 'react-redux'
import { CheckBox } from 'react-native-elements'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import i18n from '../../Translations'
import { navigateAndSimpleReset, navigate, back } from '@/Navigators/Root'
import { fnAlert } from '../../Utils/common-utils'
import ForgotPassword from './ForgotPassword'
import { API } from '@/Services/APICommon'
import { setToken } from '@/Services/TokenProvider'
import { setLoading } from '@/Store/Common/Common'
import { setUser } from '../../Store/User/User'
import { setTypeUser, saveLogin } from '@/Store/Setting/Setting'
import SignInStyle from './styles/SignInStyle'

const SignIn = () => {
  const { Common, Fonts, Gutters, Layout, Images, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const dispatch = useDispatch()
  const setting = useSelector((state) => state.setting)
  const [isStudent, setIsStudent] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isRemember, setIsRemember] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  // const [phone, setPhone] = useState('0943670164')
  // const [password, setPassword] = useState('123456789')
  // const [phone, setPhone] = useState('0969171665')
  // const [password, setPassword] = useState('170893')
  const [phone, setPhone] = useState(setting.phone ? setting.phone : '')
  const [password, setPassword] = useState(
    setting.password ? setting.password : '',
  )
  const refPassword = useRef()

  // useEffect(() => {
  //   BackHandler.addEventListener('hardwareBackPress', backCustomAction)

  //   return () =>
  //     BackHandler.removeEventListener('hardwareBackPress', backCustomAction)
  // }, [])

  // const backCustomAction = () => {
  //   navigateAndSimpleReset('Main')
  //   return true
  // }

  const FocusPassword = () => {
    refPassword.current.focus()
  }
  const styles = SignInStyle({ Fonts, Gutters, Layout, colors })

  const closedModal = () => {
    setModalVisible(false)
  }
  const gotoSignUp = () => {
    navigate('SignUp', { parentScreen: 'signin' })
  }
  const gotoHome = () => {
    back()
  }

  const signInAction = async () => {
    dispatch(setLoading.action({ isLoading: true }))

    const params = {
      phone: phone,
      password: password,
      type: isStudent ? 1 : 2,
    }
    await API.login(params)
      .then((res) => {
        if (res && res.data && res.data.data && res.data.data.token) {
          // console.log(res.data.data)
          setToken(res.data.data.token)
          dispatch(setUser.action(res.data.data.user))
          dispatch(setTypeUser.action({ typeUser: isStudent ? 1 : 2 }))
          if (isRemember) {
            dispatch(saveLogin.action({ phone: phone, password: password }))
          } else {
            dispatch(saveLogin.action({ phone: '', password: '' }))
          }
          navigateAndSimpleReset('Main')
        } else {
          // console.log(res.data)
          fnAlert(res.data.message)
        }
      })
      .catch((error) => {
        // console.log(error)
        fnAlert(i18n.t('unknownError'))
      })

    dispatch(setLoading.action({ isLoading: false }))
  }

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        Keyboard.dismiss()
      }}
    >
      <View style={styles.container}>
        <StatusBar
          barStyle="default"
          translucent
          backgroundColor="transparent"
        />
        <View style={styles.backgroundView}>
          <Image
            style={styles.backgroundImage}
            source={Images.imageBackground}
          ></Image>
        </View>
        <TouchableOpacity style={styles.leftArrowButton} onPress={gotoHome}>
          <MaterialCommunityIcons
            name="chevron-left"
            color={colors.white}
            size={40}
          ></MaterialCommunityIcons>
        </TouchableOpacity>
        <View style={styles.logoView}>
          <Text style={styles.titleSignIn}>
            {i18n.t('signInText.title_signin')}
          </Text>
        </View>
        <View style={styles.input}>
          <TextInput
            style={styles.inputText}
            value={phone}
            onChangeText={(text) => setPhone(text)}
            returnKeyType="next"
            blurOnSubmit={false}
            onSubmitEditing={FocusPassword}
            keyboardType={'numeric'}
            placeholder={i18n.t('signInText.phone_number')}
            placeholderTextColor={colors.lightGray}
          ></TextInput>
        </View>

        <View style={styles.input}>
          <TextInput
            style={styles.inputText}
            ref={refPassword}
            value={password}
            onChangeText={(text) => setPassword(text)}
            placeholder={i18n.t('signInText.password')}
            secureTextEntry={!showPassword}
            placeholderTextColor={colors.lightGray}
          ></TextInput>
          <TouchableOpacity
            style={styles.iconEyeView}
            onPress={() => {
              setShowPassword(!showPassword)
            }}
          >
            <Image
              style={styles.iconEyeImage}
              source={showPassword ? Images.eye_off : Images.eye_on}
            ></Image>
          </TouchableOpacity>
        </View>

        <View style={styles.checkboxView}>
          <CheckBox
            containerStyle={{
              backgroundColor: 'transparent',
              borderWidth: 0,
            }}
            textStyle={{ color: colors.white }}
            center
            size={20}
            title={i18n.t('signInText.student')}
            checkedIcon="circle"
            uncheckedIcon="circle"
            checked={isStudent}
            onPress={() => {
              setIsStudent(!isStudent)
            }}
            checkedColor={colors.red}
            uncheckedColor={colors.white}
          />
          <CheckBox
            containerStyle={{
              backgroundColor: 'transparent',
              borderWidth: 0,
            }}
            textStyle={{ color: colors.white }}
            center
            size={20}
            title={i18n.t('signInText.teacher')}
            checkedIcon="circle"
            uncheckedIcon="circle"
            checked={!isStudent}
            onPress={() => {
              setIsStudent(!isStudent)
            }}
            checkedColor={colors.red}
            uncheckedColor={colors.white}
          />
        </View>
        <View style={styles.forgetPassView}>
          <CheckBox
            containerStyle={{
              backgroundColor: 'transparent',
              borderWidth: 0,
            }}
            textStyle={{ color: colors.white }}
            center
            size={20}
            title={i18n.t('Giữ đăng nhập')}
            checkedIcon="check-square-o"
            uncheckedIcon="square"
            checked={isRemember}
            onPress={() => {
              setIsRemember(!isRemember)
            }}
            checkedColor={colors.red}
            uncheckedColor={colors.white}
          />

          <TouchableOpacity
            style={styles.fogetPassButton}
            onPress={() => {
              setModalVisible(true)
            }}
          >
            <Text style={styles.fogetPassTxt}>
              {i18n.t('signInText.forgot_password')}
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.signinButton}
          onPress={() => signInAction()}
        >
          <Text style={styles.signinTxt}>
            {i18n.t('signInText.signin_text')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signupButton}
          onPress={() => gotoSignUp()}
        >
          <Text style={styles.signinTxt}>
            {i18n.t('signInText.go_to_signup')}
          </Text>
        </TouchableOpacity>
        <ForgotPassword
          modalDisplay={modalVisible}
          callbackClosedModal={closedModal}
        />
      </View>
    </TouchableWithoutFeedback>
  )
}

export default SignIn
