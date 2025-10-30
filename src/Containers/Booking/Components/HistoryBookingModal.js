import React, { useState } from 'react'
import { Modal, Text, View, TouchableOpacity, FlatList } from 'react-native'
import { useTheme } from '@/Theme'
import TimeSlotModalStyle from '../Styles/TimeSlotModalStyle'
import { useTranslation } from 'react-i18next'
import { formatDateFromString } from '@/Utils/common-utils'

const HistoryBookingModal = (props) => {
  const { modalDisplay, listData, callbackClosedModal } = props
  const { Fonts, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = TimeSlotModalStyle({ Layout, Fonts, colors })
  const { t } = useTranslation()

  const handleClosed = (selectedItem) => {
    callbackClosedModal(selectedItem)
  }

  function getStatusName(status) {
    switch (status.toString()) {
      case '1':
        return 'học viên đặt lịch'
      case '2':
        return 'Giáo viên đã hủy'
      case '3':
        return 'Học viên đã huỷ'
      case '4':
        return 'Giáo viên đã xác nhận'
      case '5':
        return 'Buổi học đã hoàn thành'
      default:
        return ''
    }
  }

  const renderItem = (item) => {
    return (
      <View>
        <TouchableOpacity style={styles.timeslotItemView}>
          <Text>{getStatusName(item.status) + ' vào ' + item.time}</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <Modal animationType="fade" transparent={true} visible={modalDisplay}>
      <View style={styles.centeredView}>
        <View style={styles.mainContainer}>
          <Text style={styles.titleText}>{t('Lịch sử')}</Text>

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
              <Text>Không có lịch sử</Text>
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

export default HistoryBookingModal
