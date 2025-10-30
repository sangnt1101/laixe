import React, { memo } from 'react'
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native'
import { useTheme } from '@/Theme'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import FunctionButtonStyle from '../Styles/FunctionButtonStyle'

const FunctionButton = ({
  title,
  nameIcon,
  color,
  size = 36,
  numberNoti = 0,
  functionClick = () => {},
}) => {
  const { Layout, NavigationTheme } = useTheme()
  const { width } = Dimensions.get('window')
  const { colors } = NavigationTheme
  const widthFunctionButton = (width - 80) / 3

  const styles = FunctionButtonStyle({ Layout, colors, widthFunctionButton })
  const handleClick = () => {
    functionClick()
  }
  return (
    <View>
      <TouchableOpacity
        style={styles.TouchableOpacity}
        onPress={() => handleClick()}
      >
        <Icons name={nameIcon} size={size} style={styles.Icons} color={color} />
        <Text style={styles.Text}>{title}</Text>
        {numberNoti > 0 && (
          <View style={styles.notificationView}>
            <Text style={styles.notificationText}>{numberNoti}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  )
}

export default memo(FunctionButton)
