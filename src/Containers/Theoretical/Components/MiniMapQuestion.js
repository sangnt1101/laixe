import { useTheme } from '@/Theme'
import React, { useState, useMemo } from 'react'
import { View, Dimensions } from 'react-native'
import QuestionPointSquare from './QuestionPointSquare'
import MiniMapQuestionStyle from '../Styles/MiniMapQuestionStyle'

const MiniMapQuestion = React.memo((props) => {
  const styles = MiniMapQuestionStyle()
  const {isTest,listData,isRandomExam} = props

  return (
    <View style={styles.container}>
      {listData.map((item, index) => (
        <QuestionPointSquare
          key={index}
          isTest={isTest}
          isRandomExam={isRandomExam}
          data={item}
          index={index}
        />
      ))}
    </View>
  )
})
export default MiniMapQuestion
