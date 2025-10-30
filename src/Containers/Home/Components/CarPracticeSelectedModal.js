import { useTheme } from '@/Theme'
import React, { useState } from 'react'
import { Modal, View, FlatList, TouchableOpacity, Text } from 'react-native'
import i18n from '@/Translations'
import CarPracticeSelectedModalStyle from '../Styles/CarPracticeSelectedModalStyle'

const CarPracticeSelectedModal = (props) => {
  const { Fonts, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = CarPracticeSelectedModalStyle({
    Fonts,
    Layout,
    colors,
  })
  const { modalDisplay, callbackClosedModal } = props

  const handleClosed = (index) => {
    callbackClosedModal(index)
  }

  return (
    <Modal animationType="fade" transparent={true} visible={modalDisplay}>
      <View style={styles.container}>
        <View style={styles.modalView}>
          <Text style={styles.title}>{i18n.t('carPractice.title_modal')}</Text>

          <View style={{ flex: 1, width: '100%' }}>
            <TouchableOpacity
              style={styles.selectItem}
              onPress={() => {
                handleClosed(1)
              }}
            >
              <Text>{i18n.t('carPractice.title_car')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.selectItem}
              onPress={() => {
                handleClosed(2)
              }}
            >
              <Text>{i18n.t('carPractice.title_bike')}</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.bottomView}
            onPress={() => {
              handleClosed(null)
            }}
          >
            <Text style={styles.bottomText}>{i18n.t('modalText.closed')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}
export default CarPracticeSelectedModal
