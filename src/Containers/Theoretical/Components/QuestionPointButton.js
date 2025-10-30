import React, { useEffect, useState, memo } from 'react'
import { Text, View, TouchableOpacity, Dimensions } from 'react-native'
import { useTheme } from '@/Theme'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import QuestionPointButtonStyle from '../Styles/QuestionPointButtonStyle'

const QuestionPointButton = (props) => {
  const { Common, Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const { width } = Dimensions.get('window')
  const itemWidth = width / 6
  const {
    isTest,
    isRandomExam,
    data,
    index,
    currentQuestion,
    functionClick = () => {},
  } = props

  const styles = QuestionPointButtonStyle({ Fonts, Layout, colors, itemWidth })
  const [backgroundColor, setBackgroundColor] = useState(colors.yellow)

  const handleClick = () => {
    functionClick()
  }

  useEffect(() => {
    getColorStatus()
  }, [props])

  function getColorStatus() {
    if (currentQuestion == index) {
      setBackgroundColor(colors.yellow)
      return
    }
    var status = 0
    if (data.userAnswer) {
      if (isTest || (isRandomExam && !data.isShowExplain)) {
        status = 3
      } else {
        if ('' + data.userAnswer == data.answer1) {
          status = 1
        } else {
          status = 2
        }
      }
    }
    switch (status) {
      case 0:
        setBackgroundColor(colors.darkGray)
        break
      case 1:
        setBackgroundColor(colors.darkGreen)
        break
      case 2:
        setBackgroundColor(colors.red)
        break
      case 3:
        setBackgroundColor(colors.primary)
        break
      default:
        setBackgroundColor(colors.darkGray)
        break
    }
  }
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={handleClick}
        style={[styles.contentView, { backgroundColor: backgroundColor }]}
      >
        <Text style={styles.numberText}>{index + 1}</Text>
      </TouchableOpacity>
    </View>
  )
}

export default memo(QuestionPointButton)
