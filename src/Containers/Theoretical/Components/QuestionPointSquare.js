import React, { useEffect, useState } from 'react'
import { Text, View, TouchableOpacity, Dimensions } from 'react-native'
import { useTheme } from '@/Theme'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import QuestionPointSquareStyle from '../Styles/QuestionPointSquareStyle'

const QuestionPointSquare = (props) => {
  const { isTest, data, index, isRandomExam } = props
  const { Common, Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme

  const styles = QuestionPointSquareStyle({ Fonts, Layout, colors })
  const [backgroundColor, setBackgroundColor] = useState(colors.yellow)

  useEffect(() => {
    getColorStatus()
  }, [props])

  function getColorStatus() {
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
        setBackgroundColor(colors.white)
        break
      default:
        setBackgroundColor(colors.darkGray)
        break
    }
  }
  return (
    <View style={[styles.container]}>
      <View
        style={[styles.contentView, { backgroundColor: backgroundColor }]}
      ></View>
    </View>
  )
}

export default QuestionPointSquare
