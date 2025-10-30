import React from 'react'
import { Text, View } from 'react-native'
import { useTheme } from '@/Theme'
import LabelTrafficGroupsStyle from '../Style/LabelTrafficGroupsStyle'

const OneTrafficSigns = ({ title }) => {
  const { NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = LabelTrafficGroupsStyle({ colors })
  return (
    <View style={styles.viewLabel}>
      <Text style={styles.title}>{title.toUpperCase()}</Text>
    </View>
  )
}

export default OneTrafficSigns
