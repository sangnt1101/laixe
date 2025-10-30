import { useTheme } from '@/Theme'
import { useDispatch, useSelector } from 'react-redux'
import React, { useState } from 'react'
import { Modal, View, TouchableOpacity, Text, TextInput } from 'react-native'
import i18n from '@/Translations'
import ChangePasswordStyle from './styles/ChangePasswordStyle'
import { fnAlert } from '@/Utils/common-utils'
import { setLoading } from '@/Store/Common/Common'
import { API } from '@/Services/APICommon'

const ChangePassword = (props) => {
  const dispatch = useDispatch()
  const { Fonts, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = ChangePasswordStyle({
    Fonts,
    Layout,
    colors,
  })
  const { modalDisplay, callbackClosedModal, typeUser } = props
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [rePassword, setRePassword] = useState('')

  const handleClosed = () => {
    callbackClosedModal()
  }

  async function validateInput() {
    if (currentPassword.trim() == '') {
      fnAlert(i18n.t('userInfo.password_empty'))
      return
    }
    if (newPassword.trim() === '') {
      fnAlert(i18n.t('userInfo.new_password_empty'))
      return
    }
    if (rePassword.trim() === '') {
      fnAlert(i18n.t('userInfo.re_password_empty'))
      return
    }
    if (rePassword !== newPassword) {
      fnAlert(i18n.t('userInfo.password_not_match'))
      return
    }

    if (typeUser == 1) {
      await changePasswordStudent()
    } else {
      await changePasswordTeacher()
    }
  }

  async function changePasswordStudent() {
    dispatch(setLoading.action({ isLoading: true }))

    const params = {
      old_password: currentPassword,
      password: newPassword,
      password_confirmation: rePassword,
    }

    await API.changePasswordStudent(params)
      .then((res) => {
        if (res && res.data && res.data.message) {
          fnAlert(res.data.message)
        } else {
          fnAlert(i18n.t('unknownError'))
        }
      })
      .catch((error) => {
        fnAlert(i18n.t('unknownError'))
      })

    dispatch(setLoading.action({ isLoading: false }))
    handleClosed()
  }

  async function changePasswordTeacher() {
    dispatch(setLoading.action({ isLoading: true }))

    const params = {
      old_password: currentPassword,
      password: newPassword,
      password_confirmation: rePassword,
    }

    await API.changePasswordTeacher(params)
      .then((res) => {
        if (res && res.data && res.data.message) {
          fnAlert(res.data.message)
        } else {
          fnAlert(i18n.t('unknownError'))
        }
      })
      .catch((error) => {
        fnAlert(i18n.t('unknownError'))
      })

    dispatch(setLoading.action({ isLoading: false }))
    handleClosed()
  }

  return (
    <Modal animationType="fade" transparent={true} visible={modalDisplay}>
      <View style={styles.container}>
        <View style={styles.modalView}>
          <Text style={styles.title}>{i18n.t('userInfo.change_password')}</Text>

          <View style={styles.contentView}>
            <TextInput
              style={styles.input}
              placeholder={i18n.t('userInfo.current_password')}
              secureTextEntry={true}
              placeholderTextColor={colors.lightGray}
              onChangeText={(txt) => {
                setCurrentPassword(txt)
              }}
            ></TextInput>
            <TextInput
              style={styles.input}
              placeholder={i18n.t('userInfo.new_password')}
              secureTextEntry={true}
              placeholderTextColor={colors.lightGray}
              onChangeText={(txt) => {
                setNewPassword(txt)
              }}
            ></TextInput>
            <TextInput
              style={styles.input}
              placeholder={i18n.t('userInfo.re_password')}
              secureTextEntry={true}
              placeholderTextColor={colors.lightGray}
              onChangeText={(txt) => {
                setRePassword(txt)
              }}
            ></TextInput>
          </View>
          <View style={styles.bottomView}>
            <TouchableOpacity
              style={styles.buttonView}
              onPress={() => {
                validateInput()
              }}
            >
              <Text style={styles.buttonText}>{i18n.t('confirm')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.buttonView, { backgroundColor: colors.red }]}
              onPress={() => {
                handleClosed()
              }}
            >
              <Text style={styles.buttonText}>{i18n.t('cancel')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}
export default ChangePassword
