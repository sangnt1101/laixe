import { useTheme } from '@/Theme'
import React, { useState } from 'react'
import { Modal, View, FlatList, TouchableOpacity, Text } from 'react-native'
import i18n from '@/Translations'
import SelectDateModalStyle from '../Styles/SelectDateModalStyle'
import { Calendar } from 'react-native-calendars'
import { formatDate, dateFromString } from '@/Utils/common-utils'

const SelectDateModal = (props) => {
  const { Fonts, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = SelectDateModalStyle({
    Fonts,
    Layout,
    colors,
  })
  const { minDate, maxDate, currentDate, callbackClosedModal } = props

  const handleClosed = (index) => {
    callbackClosedModal(index)
  }

  return (
    <Modal animationType="fade" transparent={true}>
      <View style={styles.container}>
        <View style={styles.modalView}>
          <Text style={styles.title}>{'Chọn ngày học'}</Text>

          <View style={{ width: '100%' }}>
            <Calendar
              style={{
                // borderWidth: 1,
                borderColor: colors.lightGray,
              }}
              markingType={'dot'}
              markedDates={{
                [formatDate(currentDate, 'YYYY-MM-DD')]: {
                  selected: true,
                  selectedColor: colors.primary,
                },
              }}
              // Minimum date that can be selected, dates before minDate will be grayed out. Default = undefined
              minDate={formatDate(minDate, 'YYYY-MM-DD')}
              // Maximum date that can be selected, dates after maxDate will be grayed out. Default = undefined
              maxDate={formatDate(maxDate, 'YYYY-MM-DD')}
              // Handler which gets executed on day press. Default = undefined
              onDayPress={(day) => {
                // console.log('selected day', day)
                handleClosed(dateFromString(day.dateString, 'YYYY-MM-DD'))
              }}
              monthFormat={'MMMM/yyyy'}
              firstDay={1}
              // Handler which gets executed when press arrow icon left. It receive a callback can go back month
              onPressArrowLeft={(subtractMonth) => subtractMonth()}
              // Handler which gets executed when press arrow icon right. It receive a callback can go next month
              onPressArrowRight={(addMonth) => addMonth()}
              // Disable all touch events for disabled days. can be override with disableTouchEvent in markedDates
              disableAllTouchEventsForDisabledDays={true}
              // Enable the option to swipe between months. Default = false
              enableSwipeMonths={true}
            />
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
export default SelectDateModal
