import React, { useEffect, useState } from 'react'
import { Text, View, TouchableOpacity, Dimensions } from 'react-native'
import { useTheme } from '@/Theme'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import ResultTestItemStyle from '../Styles/ResultTestItemStyle'

const ResultTestItem = ({ data, index, action }) => {
  const { Common, Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const [iconName, setIconName] = useState('alert-circle-outline')
  const [iconColor, setIconColor] = useState(colors.darkGreen)
  const [backgroundColor, setBackgroundColor] = useState(colors.lightGreen)

  const styles = ResultTestItemStyle({ Fonts, Layout, colors })

  useEffect(() => {
    getColorStatus()
  }, [])

  function getColorStatus() {
    var status = 0
    if (data.userAnswer) {
      if ('' + data.userAnswer == data.answer1) {
        status = 1
      } else {
        status = 2
      }
    }
    switch (status) {
      case 0:
        setBackgroundColor(colors.lightGray)
        if (data.important == 1) {
          setIconName('star-outline')
          setIconColor(colors.red)
        } else {
          setIconName('alert-circle-outline')
          setIconColor(colors.yellow)
        }
        break
      case 1:
        setBackgroundColor(colors.lightGreen)
        setIconColor(colors.darkGreen)
        if (data.important == 1) {
          setIconName('star-outline')
        } else {
          setIconName('checkbox-marked-circle-outline')
        }
        break
      case 2:
        setBackgroundColor(colors.lightRed)
        setIconColor(colors.red)
        if (data.important == 1) {
          setIconName('star-outline')
        } else {
          setIconName('close-octagon-outline')
        }
        break
    }
  }
  return (
    <TouchableOpacity
      style={[styles.container]}
      onPress={() => {
        action()
      }}
    >
      <View style={[styles.contentView, { backgroundColor: backgroundColor }]}>
        <Text style={{ marginBottom: 5, fontSize: 16 }}>
          {'Câu ' + (index + 1)}
        </Text>
        <Icons name={iconName} size={26} color={iconColor} />
      </View>
    </TouchableOpacity>
  )
}

export default ResultTestItem
