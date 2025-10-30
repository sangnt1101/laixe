import { useTheme } from '@/Theme'
import React, { useState } from 'react'
import { Modal, View, FlatList, TouchableOpacity, Text } from 'react-native'
import i18n from '@/Translations'
import SelectCourseModalStyle from './styles/SelectCourseModalStyle'

const SelectCourseModal = (props) => {
  const { Fonts, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = SelectCourseModalStyle({
    Fonts,
    Layout,
    colors,
  })
  const { listData, callbackClosedModal } = props

  const handleClosed = (index) => {
    callbackClosedModal(index)
  }

  const renderItem = (item, index) => {
    return (
      <View>
        <TouchableOpacity
          key={item._id}
          style={styles.selectItem}
          onPress={() => {
            handleClosed(index)
          }}
        >
          <Text style={{ fontSize: 16 }}>{item.code}</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <Modal animationType="fade" transparent={true}>
      <View style={styles.container}>
        <View style={styles.modalView}>
          <Text style={styles.title}>{'Chọn khóa học'}</Text>

          {listData && listData.length > 0 ? (
            <FlatList
              data={listData}
              keyExtractor={(item, index) => index.toString()}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => renderItem(item, index)}
            />
          ) : (
            <View style={{ flex: 1, ...Layout.center }}>
              <Text>Không có khóa học nào</Text>
            </View>
          )}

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
export default SelectCourseModal
