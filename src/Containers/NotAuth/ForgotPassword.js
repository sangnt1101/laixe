import React, { useState } from 'react'
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native'
import { useTheme } from '@/Theme'
import ForgotPasswordStyle from './styles/ForgotPasswordStyle'
import i18n from '../../Translations'

const ForgotPassword = (props) => {
  const { modalDisplay, callbackClosedModal } = props
  const { Common, Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = ForgotPasswordStyle({ Fonts, Gutters, Layout, colors })

  const handleClosed = () => {
    callbackClosedModal()
  }

  return (
    <Modal animationType="fade" transparent={true} visible={modalDisplay}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>
            {i18n.t('modalText.reset_password')}
          </Text>
          <Text style={styles.modalText}>{i18n.t('modalText.modal_text')}</Text>
          <View style={styles.hotlineView}>
            <Text style={styles.modalTitle}>
              {i18n.t('modalText.hotline_text')}
            </Text>
            <TouchableOpacity>
              <Text style={styles.phoneNumberTxt}>
                {i18n.t('modalText.phone_number')}
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={[styles.button]}>
            <Text style={styles.textStyle}>{i18n.t('modalText.calling')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.buttonClose]}
            onPress={handleClosed}
          >
            <Text style={styles.textStyle}>{i18n.t('modalText.closed')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}

export default ForgotPassword
