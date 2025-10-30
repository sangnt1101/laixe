import { useTheme } from '@/Theme'
import React, { useState } from 'react'
import { Modal, View, FlatList, TouchableOpacity, Text } from 'react-native'
import i18n from '@/Translations'
import CarPracticeSelectedModalStyle from '../Styles/CarPracticeSelectedModalStyle'

const InformationLookupModal = (props) => {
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
          <Text style={styles.title}>{i18n.t('home.label_search_info')}</Text>

          <View style={{ flex: 1, width: '100%' }}>
            <TouchableOpacity
              style={styles.selectItem}
              onPress={() => {
                handleClosed(1)
              }}
            >
              <Text>{i18n.t('searchColdPenalty.titleColdPenalty')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.selectItem}
              onPress={() => {
                handleClosed(2)
              }}
            >
              <Text>{i18n.t('searchColdPenalty.titleDriverLicence')}</Text>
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
export default InformationLookupModal
