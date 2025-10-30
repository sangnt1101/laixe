import { useTheme } from '@/Theme'
import React, { useState, useEffect, useMemo } from 'react'
import { Modal, View, FlatList, TouchableOpacity, Text } from 'react-native'
import QuestionPointButton from './QuestionPointButton'
import i18n from '@/Translations'
import GridQuestionPointModalStyle from '../Styles/GridQuestionPointModalStyle'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import { navigate } from '@/Navigators/Root'

const GridQuestionPointModal = (props) => {
  const { Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = GridQuestionPointModalStyle({ Fonts, Gutters, Layout, colors })
  const {
    isTest,
    isRandomExam,
    listQuestion,
    currentQuestion,
    modalDisplay,
    callbackClosedModal,
  } = props
  const [trueAnswer, setTrueAnswer] = useState(0)
  const [falseAnswer, setFalseAnswer] = useState(0)
  // console.log('grid')

  useEffect(() => {
    getNumTrueAnswer()
  }, [listQuestion])

  const handleClosed = (index) => {
    callbackClosedModal(index)
  }

  const renderItem = ({ item, index }) => {
    return (
      <QuestionPointButton
        isTest={isTest}
        isRandomExam={isRandomExam}
        data={item}
        index={index}
        currentQuestion={currentQuestion}
        functionClick={() => {
          handleClosed(index)
        }}
      />
    )
  }

  const renderMemo = useMemo(() => renderItem)

  function getNumTrueAnswer() {
    var numberTrue = 0
    var numberFalse = 0
    listQuestion.map((item) => {
      if (item.userAnswer) {
        if ('' + item.userAnswer == item.answer1) {
          numberTrue++
        } else {
          numberFalse++
        }
      }
    })

    setTrueAnswer(numberTrue)
    setFalseAnswer(numberFalse)
  }

  return (
    <Modal animationType="fade" transparent={true} visible={modalDisplay}>
      <View style={styles.container}>
        <View style={styles.modalView}>
          <Text style={styles.title}>
            {i18n.t('listExamQuestion.list_question')}
          </Text>
          <FlatList
            keyExtractor={(item, index) => index.toString()}
            data={listQuestion}
            horizontal={false}
            numColumns={5}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            renderItem={renderItem}
            initialNumToRender={0}
          ></FlatList>

          {!isTest && (
            <View style={styles.infoContainView}>
              <Text style={{ marginRight: 5 }}>
                {i18n.t('listExamQuestion.num_true_answer') + ':'}
              </Text>
              <Text style={{ ...Fonts.textBold, color: colors.darkGreen }}>
                {trueAnswer}
              </Text>
              <Text style={{ marginLeft: 10, marginRight: 5 }}>
                {i18n.t('listExamQuestion.num_false_answer') + ':'}
              </Text>
              <Text style={{ ...Fonts.textBold, color: colors.red }}>
                {falseAnswer}
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.buttomView}
            onPress={() => {
              handleClosed(null)
            }}
          >
            <Text style={styles.buttomText}>{i18n.t('modalText.closed')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}
export default GridQuestionPointModal
