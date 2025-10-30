import React, { useState } from 'react'
import { Modal, Text, View, TouchableOpacity, FlatList } from 'react-native'
import { useTheme } from '@/Theme'
import TimeSlotModalStyle from '../Styles/TimeSlotModalStyle'
import { useTranslation } from 'react-i18next'

const TimeSlotModal = (props) => {
  const { modalDisplay, listData, callbackClosedModal } = props
  const { Fonts, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = TimeSlotModalStyle({ Layout, Fonts, colors })
  const { t } = useTranslation()

  const handleClosed = (selectedItem) => {
    callbackClosedModal(selectedItem)
  }

  const renderItem = (item) => {
    return (
      <View>
        <TouchableOpacity
          style={styles.timeslotItemView}
          onPress={() => {
            handleClosed(item)
          }}
        >
          <Text>
            {t('booking.timeslot') +
              ' ' +
              item.order +
              ': ' +
              t('booking.from') +
              ' ' +
              item.starttime +
              ' ' +
              t('booking.to') +
              ' ' +
              item.endtime}
          </Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <Modal animationType="fade" transparent={true} visible={modalDisplay}>
      <View style={styles.centeredView}>
        <View style={styles.mainContainer}>
          <Text style={styles.titleText}>{t('booking.choose_timeslot')}</Text>

          {listData && listData.length > 0 ? (
            <FlatList
              data={listData}
              keyExtractor={(item, index) => index.toString()}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => renderItem(item)}
            />
          ) : (
            <View style={{ flex: 1, ...Layout.center }}>
              <Text>Không có ca học nào đang trống</Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => {
              handleClosed(null)
            }}
          >
            <Text style={styles.closeText}>{t('modalText.closed')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}

export default TimeSlotModal
