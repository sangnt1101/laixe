import { useTheme } from '@/Theme'
import React, { useState, useEffect, useMemo } from 'react'
import {
  Modal,
  View,
  FlatList,
  TouchableOpacity,
  Text,
  SafeAreaView,
} from 'react-native'
import i18n from '@/Translations'
import ResultTestScreenStyle from './Styles/ResultTestScreenStyle'
import ResultTestItem from './Components/ResultTestItem'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import HeaderScreen from '@/Components/HeaderScreen'
import { navigate, replace } from '@/Navigators/Root'
import { fnAlertYesNo, fnAlertMultil } from '@/Utils/common-utils'
import DbService from '@/Utils/DbService'

const ResultTestScreen = ({ route }) => {
  const { Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = ResultTestScreenStyle({ Fonts, Gutters, Layout, colors })
  const { listQuestion, dataRank, time, dataHistory, preTitle } = route.params
  const [trueAnswer, setTrueAnswer] = useState(0)
  const [falseAnswer, setFalseAnswer] = useState(0)
  const [incorrectImportantAnswer, setIncorrectImportantAnswer] = useState(0)
  const [isPass, setIsPass] = useState(false)
  const [db, setDb] = useState(null)

  useEffect(() => {
    getDBConnection()
  }, [])

  useEffect(() => {
    if (db) {
      getNumTrueAnswer()
    }
  }, [db, listQuestion])

  async function saveDataExam(trueAnswer, falseAnswer, isPass) {
    if (dataHistory && !dataHistory.is_done) {
      var userAnswer = ''
      listQuestion.map((question) => {
        userAnswer =
          userAnswer + (question.userAnswer ? question.userAnswer : '0') + ','
      })

      let dataStore = { ...dataHistory }
      dataStore.total_correct = trueAnswer
      dataStore.total_false = falseAnswer
      dataStore.time_second = time
      dataStore.user_answer = userAnswer
      dataStore.is_pass = isPass
      dataStore.is_done = true

      // console.log(dataStore)
      // dataStore.
      await DbService.updateDataExam(db, dataStore)
        .then((res) => {
          // console.log(res)
        })
        .catch((error) => {
          // console.log(error)
        })
    }
  }

  async function reDoExam() {
    let dataStore = { ...dataHistory }
    dataStore.total_correct = 0
    dataStore.total_false = 0
    dataStore.time_second = 0
    dataStore.user_answer = ''
    dataStore.is_pass = false
    dataStore.is_done = false

    var dataRoot = listQuestion.map((question) => {
      question.isShowExplain = false
      question.userAnswer = null
      question.isSelectAnswer = false
      return question
    })

    await DbService.updateDataExam(db, dataStore)
      .then((res) => {
        replace('LessonAndTest', {
          isRandomExam: true,
          listQuestion: dataRoot,
          title: preTitle ? preTitle : '',
          isCheckFinish: true,
          isShowMap: true,
          dataHistory: dataStore,
        })
      })
      .catch((error) => {
        // console.log(error)
      })
  }

  async function getDBConnection() {
    let database = await DbService.getDBConnection()
    setDb(database)
  }

  function getNumTrueAnswer() {
    var numberTrue = 0
    var numberFalse = 0
    var numberIncorrectImportant = 0
    listQuestion.map((item) => {
      if (item.userAnswer) {
        if ('' + item.userAnswer == item.answer1) {
          numberTrue++
        } else {
          numberFalse++
        }
        if (item.important === '1') {
          if ('' + item.userAnswer != item.answer1) {
            numberIncorrectImportant++
          }
        }
      }
    })

    var isPass = false

    if (numberTrue >= dataRank.mark && numberIncorrectImportant == 0) {
      isPass = true
    } else {
      isPass = false
    }

    setTrueAnswer(numberTrue)
    setFalseAnswer(numberFalse)
    setIncorrectImportantAnswer(numberIncorrectImportant)
    setIsPass(isPass)
    saveDataExam(numberTrue, numberFalse, isPass)
  }
  const formatTime = () => {
    let minute = (time - (time % 60)) / 60
    let second = time - minute * 60

    return (
      (minute < 10 ? '0' + minute : minute) +
      ':' +
      (second < 10 ? '0' + second : second)
    )
  }

  const chooseAnswer = (index) => {
    navigate('LessonAndTest', {
      listQuestion: listQuestion,
      title: i18n.t('listExamQuestion.result_test'),
      isCheckFinish: false,
      isShowMap: false,
      isShowResult: true,
      selectInput: index,
    })
  }

  const renderItem = ({ item, index }) => {
    return (
      <ResultTestItem
        data={item}
        index={index}
        action={() => {
          chooseAnswer(index)
        }}
      />
    )
  }

  const renderMemo = useMemo(() => renderItem)

  return (
    <View style={styles.fill}>
      <HeaderScreen
        isShowBack={true}
        textContent={i18n.t('listExamQuestion.result_test')}
        rightIcon={'history'}
        isShowRightIcon={dataHistory ? true : false}
        actionRightIcon={() => {
          fnAlertYesNo('Làm lại bài thi này?', () => {
            reDoExam()
          })
        }}
      ></HeaderScreen>
      <SafeAreaView style={styles.fill}>
        <View style={styles.container}>
          <View style={styles.infoContainerView}>
            <View
              style={[
                styles.hearderResult,
                { borderColor: isPass ? colors.darkGreen : colors.red },
              ]}
            >
              <Text
                style={[
                  styles.hearderResultTitle,
                  { color: isPass ? colors.darkGreen : colors.red },
                ]}
              >
                {isPass
                  ? i18n.t('listExamQuestion.pass_exam')
                  : i18n.t('listExamQuestion.false_exam')}
              </Text>
            </View>

            <View style={styles.infoContentSupView}>
              <Icons name={'av-timer'} size={30} color={colors.primary} />
              <Text style={styles.infoSubtext}>{formatTime()}</Text>
              <Icons
                name={'checkbox-multiple-marked-circle'}
                size={30}
                color={colors.darkGreen}
              />
              <Text style={styles.infoSubtext}>{trueAnswer}</Text>
              <Icons name={'sigma'} size={30} color={colors.grey} />
              <Text style={styles.infoSubtext}>{dataRank.total}</Text>
            </View>
          </View>

          <FlatList
            style={{ backgroundColor: colors.opaleScent }}
            keyExtractor={(item, index) => index.toString()}
            data={listQuestion}
            numColumns={5}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            windowSize={10}
            renderItem={renderMemo}
          />
        </View>
      </SafeAreaView>
    </View>
  )
}
export default ResultTestScreen
