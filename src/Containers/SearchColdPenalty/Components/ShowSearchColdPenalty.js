import React, { useState } from 'react'
import { Modal, Text, View, TouchableOpacity, FlatList } from 'react-native'
import ShowSearchColdPenaltyStyle from '../style/ShowSearchColdPenaltyStyle'
import { useTheme } from '@/Theme'
import i18n from '../../../Translations'

const ShowSearchColdPenalty = ({ items, setShowSearchColdPenalty }) => {
  const { Common, Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = ShowSearchColdPenaltyStyle({ colors })
  const OneItem = ({ label, value }) => {
    return (
      <View style={styles.viewItem}>
        <Text style={styles.textLabel}>{label}</Text>
        <Text style={styles.textValue}>
          {value.replace(/(\n|\r)(\s+)/g, '')}
        </Text>
      </View>
    )
  }
  return (
    <Modal animationType="fade" transparent={true} visible={true}>
      <View style={styles.viewFullScreen}>
        <View style={styles.viewModal}>
          <FlatList
            data={items}
            bounces={false}
            keyExtractor={(item, index) => index.toString()}
            horizontal={false}
            renderItem={({ item }) => (
              <OneItem label={item.label} value={item.value} />
            )}
          />
          <TouchableOpacity
            style={styles.buttonClose}
            onPress={() => {
              setShowSearchColdPenalty(false)
            }}
          >
            <Text style={styles.textClose}>
              {i18n.t('searchColdPenalty.close')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}

export default ShowSearchColdPenalty
