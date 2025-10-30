import React from 'react'
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native'
import { useTheme } from '@/Theme'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import FunctionButtonTheoreticalStyle from '../Styles/FunctionButtonTheoreticalStyle'

const FunctionButton = ({
  title,
  nameIcon,
  color,
  size = 35,
  colorBackground,
  functionClick = () => {},
}) => {
  const { Common, Fonts, Gutters, Layout, darkMode, NavigationTheme } =
    useTheme()
  const { colors } = NavigationTheme
  const { width, height } = Dimensions.get('window')
  const widthFunctionButton = (width - 10) / 2

  const styles = FunctionButtonTheoreticalStyle({
    colors,
    widthFunctionButton,
  })
  const handleClick = () => {
    functionClick()
  }
  return (
    <View style={styles.contentView}>
      <TouchableOpacity
        style={[styles.TouchableOpacity, { backgroundColor: colorBackground }]}
        onPress={() => handleClick()}
      >
        <Icons name={nameIcon} size={size} style={styles.Icons} color={color} />
        <Text style={styles.Text}>{title}</Text>
      </TouchableOpacity>
    </View>
  )
}

export default FunctionButton
