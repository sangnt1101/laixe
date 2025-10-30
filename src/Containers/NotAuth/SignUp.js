import { useTheme } from '@/Theme'
import React, { useEffect, useState } from 'react'
import {
  Text,
  TouchableOpacity,
  View,
  TextInput,
  StyleSheet,
  StatusBar,
  Image,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { CheckBox } from 'react-native-elements'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import i18n from '../../Translations'
import { back, navigate } from '@/Navigators/Root'
import SignUpStyle from './styles/SignUpStyle'
import { fnAlert, mobilevalidate } from '@/Utils/common-utils'
import { setLoading } from '@/Store/Common/Common'
import { API } from '@/Services/APICommon'

const SignUp = ({ route }) => {
  const dispatch = useDispatch()
  const { Common, Fonts, Gutters, Layout, Images, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = SignUpStyle({ Fonts, Gutters, Layout, colors })
  const [learnCar, setLearnCar] = useState(true)
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [rePassword, setRePassword] = useState('')

  const gotoSignIn = () => {
    if (route.params && route.params.parentScreen == 'signin') {
      back()
    } else {
      navigate('SignIn')
    }
  }

  async function validateInput() {
    Keyboard.dismiss()
    if (phone.trim() === '') {
      fnAlert(i18n.t('signUpText.phone_is_empty'))
      return
    }
    if (!mobilevalidate(phone)) {
      fnAlert('Số điện thoại không đúng định dạng')
      return
    }
    if (password.trim() == '') {
      fnAlert(i18n.t('userInfo.password_empty'))
      return
    }
    if (rePassword.trim() === '') {
      fnAlert(i18n.t('userInfo.re_password_empty'))
      return
    }
    if (rePassword !== password) {
      fnAlert(i18n.t('signUpText.password_not_match'))
      return
    }

    signUpAction()
  }

  const signUpAction = async () => {
    dispatch(setLoading.action({ isLoading: true }))

    const params = {
      phone: phone,
      password: password,
      password_confirmation: rePassword,
      type: learnCar ? 1 : 2,
    }
    // console.log(params)
    await API.register(params)
      .then((res) => {
        // console.log(res.data)
        if (res && res.data && res.data.status) {
          fnAlert(i18n.t('signUpText.signup_success'), () => {
            back()
          })
        } else {
          fnAlert(res.data.message)
        }
      })
      .catch((error) => {
        // console.log()
        fnAlert(t('unknownError'))
      })

    dispatch(setLoading.action({ isLoading: false }))
  }

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        Keyboard.dismiss()
      }}
    >
      <View style={[styles.container]}>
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
        <TouchableOpacity
          style={styles.leftArrowButton}
          onPress={() => {
            back()
          }}
        >
          <MaterialCommunityIcons
            name="chevron-left"
            color={colors.white}
            size={40}
          ></MaterialCommunityIcons>
        </TouchableOpacity>
        <View style={styles.logoSignUp}>
          <Text style={styles.titleSignUp}>
            {i18n.t('signUpText.title_signup')}
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder={i18n.t('signUpText.phone_number')}
          placeholderTextColor={colors.lightGray}
          onChangeText={(text) => setPhone(text)}
          keyboardType={'numeric'}
        ></TextInput>
        <TextInput
          style={styles.input}
          placeholder={i18n.t('signUpText.password')}
          secureTextEntry={true}
          placeholderTextColor={colors.lightGray}
          onChangeText={(text) => setPassword(text)}
        ></TextInput>
        <TextInput
          style={styles.input}
          placeholder={i18n.t('signUpText.re_password')}
          secureTextEntry={true}
          placeholderTextColor={colors.lightGray}
          onChangeText={(text) => setRePassword(text)}
        ></TextInput>
        <View style={styles.checkboxView}>
          <CheckBox
            containerStyle={{ backgroundColor: 'transparent', borderWidth: 0 }}
            textStyle={{ color: colors.white }}
            center
            size={20}
            title={i18n.t('signUpText.learn_car')}
            checkedIcon="circle"
            uncheckedIcon="circle"
            checked={learnCar}
            onPress={() => {
              setLearnCar(!learnCar)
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
            title={i18n.t('signUpText.learn_moto')}
            checkedIcon="circle"
            uncheckedIcon="circle"
            checked={!learnCar}
            onPress={() => {
              setLearnCar(!learnCar)
            }}
            checkedColor={colors.red}
            uncheckedColor={colors.white}
          />
        </View>

        <TouchableOpacity
          style={styles.signinButton}
          onPress={() => {
            validateInput()
          }}
        >
          <Text style={styles.signupTxt}>
            {i18n.t('signUpText.signup_text')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signupButton}
          onPress={() => {
            gotoSignIn()
          }}
        >
          <Text style={styles.signupTxt}>
            {i18n.t('signUpText.go_to_signin')}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableWithoutFeedback>
  )
}

export default SignUp
