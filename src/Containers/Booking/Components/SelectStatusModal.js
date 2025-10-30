import { useTheme } from '@/Theme'
import React, { useState } from 'react'
import { Modal, View, FlatList, TouchableOpacity, Text } from 'react-native'
import i18n from '@/Translations'
import SelectStatusModalStyle from '../Styles/SelectStatusModalStyle'

const SelectStatusModal = (props) => {
  const { Fonts, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = SelectStatusModalStyle({
    Fonts,
    Layout,
    colors,
  })
  const { listData, callbackClosedModal } = props

  const handleClosed = (index) => {
    callbackClosedModal(index)
  }

  return (
    <Modal animationType="fade" transparent={true}>
      <View style={styles.container}>
        <View style={styles.modalView}>
          <Text style={styles.title}>{'Trạng thái'}</Text>

          <View style={{ flex: 1, width: '100%' }}>
            {listData.map((item) => (
              <TouchableOpacity
                key={item.key}
                style={styles.selectItem}
                onPress={() => {
                  handleClosed(item.key)
                }}
              >
                <Text style={{ fontSize: 16 }}>{item.value}</Text>
              </TouchableOpacity>
            ))}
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
export default SelectStatusModal
