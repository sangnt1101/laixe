import { useTheme } from '@/Theme'
import React, { useState, useEffect } from 'react'
import { View, TouchableOpacity, Text, Dimensions } from 'react-native'
import QuestionDetailStyle from '../Styles/QuestionDetailStyle'

const AnswerItemView = (props) => {
  const {
    isTest,
    isRandomExam,
    question,
    number,
    content,
    isShowResult,
    chooseAnswerCallBack,
  } = props
  const { width } = Dimensions.get('window')
  const { Fonts, Gutters, Layout, Images, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = QuestionDetailStyle({ Fonts, Gutters, Layout, colors, width })
  const [colorAnswer, setColorAnswer] = useState(colors.darkGray)
  const [fontAnser, setFontAnser] = useState('normal')

  useEffect(() => {
    init()
  }, [props])

  const init = () => {
    if (question.userAnswer || isShowResult) {
      if (isTest || (isRandomExam && !question.isShowExplain)) {
        if (question.userAnswer == number) {
          setColorAnswer(colors.primary)
          setFontAnser('bold')
        } else {
          setColorAnswer(colors.darkGray)
          setFontAnser('normal')
        }
      } else {
        if (question.answer1 == '' + number) {
          setColorAnswer(colors.darkGreen)
          setFontAnser('bold')
        } else if (
          '' + question.userAnswer != question.answer1 &&
          question.userAnswer == number
        ) {
          setColorAnswer(colors.red)
        }
      }
    } else {
      setColorAnswer(colors.darkGray)
      setFontAnser('normal')
    }
  }

  function chooseAnswer(number) {
    chooseAnswerCallBack(number)
  }

  return (
    <TouchableOpacity
      style={styles.answerView}
      disabled={
        isTest ||
        (!question.userAnswer && !isTest) ||
        (isRandomExam && !question.isShowExplain)
          ? false
          : true
      }
      onPress={() => {
        if (!isShowResult) {
          if (
            isTest ||
            (!question.userAnswer && !isTest) ||
            (isRandomExam && !question.isShowExplain)
          ) {
            chooseAnswer(number)
          }
        }
      }}
    >
      <View
        style={[
          styles.answerNumberView,
          { color: colorAnswer, borderColor: colorAnswer },
        ]}
      >
        <Text
          style={[
            styles.answerNumberText,
            { color: colorAnswer, fontWeight: fontAnser },
          ]}
        >
          {number}
        </Text>
      </View>
      <View style={styles.answerContentView}>
        <Text
          style={[
            styles.answerText,
            { color: colorAnswer, fontWeight: fontAnser },
          ]}
        >
          {content}
        </Text>
      </View>
    </TouchableOpacity>
  )
}

export default AnswerItemView
