import { useTheme } from '@/Theme'
import React, { useState, useRef, useEffect, useMemo } from 'react'
import { useSelector } from 'react-redux'
import {
  View,
  FlatList,
  SafeAreaView,
  BackHandler,
  TouchableOpacity,
  Dimensions,
  Text,
} from 'react-native'
import QuestionPointButton from './Components/QuestionPointButton'
import MiniMapQuestion from './Components/MiniMapQuestion'
import GridQuestionPointModal from './Components/GridQuestionPointModal'
import QuestionDetail from './Components/QuestionDetail'
import i18n from '../../Translations'
import HeaderScreen from '../../Components/HeaderScreen'
import LessonAndTestStyle from './Styles/LessonAndTestStyle'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import { replace, back } from '@/Navigators/Root'
import { fnAlertYesNo, fnAlertMultil } from '@/Utils/common-utils'
import Constant from '../../Utils/Constant'
import CountDown from 'react-native-countdown-component'

const LessonAndTest = ({ route }) => {
  const { Common, Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = LessonAndTestStyle({ Fonts, Gutters, Layout, colors })
  const {
    listQuestion,
    title,
    isTest,
    isRandomExam = false,
    isCheckFinish = false,
    isShowMap = false,
    isShowResult = false,
    selectInput = 0,
    dataHistory,
  } = route.params
  const { width, height } = Dimensions.get('window')
  const [currentQuestion, setCurrentQuestion] = useState(selectInput)
  const [isShowGridModal, setIsShowGridModal] = useState(false)
  const [isRunCountDown, setIsRunCountDown] = useState(true)
  const [listQuestionUsing, setListQuestionUsing] = useState(listQuestion)
  const [numSelected, setNumSelected] = useState(0)

  const flatlistRef = useRef()
  const pointListRef = useRef()
  const countdownRef = useRef()

  const rankStore = useSelector((state) => state.setting.rank)

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', backCustomAction)

    return () =>
      BackHandler.removeEventListener('hardwareBackPress', backCustomAction)
  }, [])

  // useEffect(() => {
  //   listQuestion.map((item, index) => {
  //     console.log(index + ': ' + item.answer1)
  //   })
  // }, [])

  useEffect(() => {
    if (selectInput != 0) {
      flatlistRef.current?.scrollToIndex({
        animated: false,
        index: selectInput,
        viewOffset: 0,
      })
    }
  }, [])

  useEffect(() => {
    pointListRef.current?.scrollToIndex({
      animated: true,
      index: currentQuestion,
      viewOffset: 0,
      viewPosition: currentQuestion == 0 ? 0 : 0.5,
    })
    if (isRandomExam) {
      var dataChange = [...listQuestionUsing]
      var isUpdate = false
      for (let i = 0; i < dataChange.length; i++) {
        if (dataChange[i].isSelectAnswer && !dataChange[i].isShowExplain) {
          dataChange[i].isShowExplain = true
          isUpdate = true
        }
      }

      if (isUpdate) {
        setListQuestionUsing(dataChange)
      }
    }
  }, [currentQuestion])

  const renderItem = ({ item, index }) => {
    return (
      <QuestionDetail
        isTest={isTest}
        isRandomExam={isRandomExam}
        explainAction={() => {
          explainAction(index)
        }}
        question={item}
        position={index}
        isShowResult={isShowResult}
        chooseAnswerCallBack={(number) => {
          chooseAnswer(index, number)
        }}
      />
    )
  }

  const renderItemPoint = ({ item, index }) => {
    return (
      <QuestionPointButton
        isTest={isTest}
        isRandomExam={isRandomExam}
        data={item}
        index={index}
        isShowResult={isShowResult}
        currentQuestion={currentQuestion}
        functionClick={() => {
          setCurrentQuestion(index)
          animationSwipe(index)
        }}
      />
    )
  }

  const renderMemo = useMemo(() => renderItem)

  const renderPointMemo = useMemo(() => renderItemPoint)

  const backCustomAction = () => {
    if (isCheckFinish && !isShowResult) {
      fnAlertYesNo(i18n.t('listExamQuestion.exitLesson'), () => {
        back()
      })
    } else {
      back()
    }

    return true
  }

  function nextAndPreQuestion(number) {
    let newValue = currentQuestion + number
    if (newValue < listQuestionUsing.length && newValue >= 0) {
      setCurrentQuestion(newValue)
      animationSwipe(newValue)
    }
  }

  function explainAction(index) {
    var dataChange = [...listQuestionUsing]
    dataChange[index].isShowExplain = true
    setListQuestionUsing(dataChange)
  }

  function chooseAnswer(index, number) {
    if (isRandomExam) {
      var dataChange = [...listQuestionUsing]
      if (!dataChange[index].userAnswer) {
        setNumSelected(numSelected + 1)
        dataChange[index].userAnswer = number
        dataChange[index].isSelectAnswer = true
      } else {
        if (dataChange[index].userAnswer == number) {
          setNumSelected(numSelected - 1)
          dataChange[index].userAnswer = null
          dataChange[index].isSelectAnswer = false
        } else {
          dataChange[index].userAnswer = number
          dataChange[index].isSelectAnswer = true
        }
      }

      setListQuestionUsing(dataChange)
    } else {
      var dataChange = [...listQuestionUsing]
      if (!dataChange[index].userAnswer) {
        setNumSelected(numSelected + 1)
      }
      dataChange[index].userAnswer = number
      setListQuestionUsing(dataChange)
      if (!isTest) {
        explainAction(index)
      }
    }
  }

  function getTimeCountDown() {
    return Constant[rankStore].time * 60
  }

  function endTime() {
    let action = {
      text: i18n.t('listExamQuestion.view_result'),
      onPress: () => {
        replace('ResultTestScreen', {
          listQuestion: listQuestionUsing,
          dataRank: Constant[rankStore],
          time: getTimeCountDown(),
          dataHistory: dataHistory,
          preTitle: title,
        })
      },
    }
    fnAlertMultil(i18n.t('listExamQuestion.end_time_test'), [action])
  }

  function checkResult() {
    fnAlertYesNo(i18n.t('listExamQuestion.check_submit'), () => {
      setIsRunCountDown(false)
      // console.log(listQuestion[0])

      replace('ResultTestScreen', {
        listQuestion: listQuestionUsing,
        dataRank: Constant[rankStore],
        time: getTimeCountDown() - countdownRef.current?.state.until,
        dataHistory: dataHistory,
        preTitle: title,
      })
    })
  }

  const swipeAction = (e) => {
    // console.log('end')
    let contentOffset = e.nativeEvent.contentOffset
    let viewSize = e.nativeEvent.layoutMeasurement
    let pageNum = Math.floor(contentOffset.x / viewSize.width)
    if (pageNum >= 0 && pageNum < listQuestionUsing.length)
      setCurrentQuestion(pageNum)
  }

  const animationSwipe = (index) => {
    flatlistRef.current?.scrollToIndex({
      animated: false,
      index: index,
      viewOffset: 0,
    })
  }

  return (
    <View style={styles.container}>
      <HeaderScreen
        isShowBack={true}
        textContent={title}
        isShowRightIcon={true}
        isCustomBack={true}
        rightIcon={'view-grid-outline'}
        actionRightIcon={() => {
          setIsShowGridModal(true)
        }}
        actionBack={() => {
          backCustomAction()
        }}
      ></HeaderScreen>

      <SafeAreaView style={{ flex: 1, backgroundColor: colors.primary }}>
        <View
          style={{
            flex: 1,
            flexDirection: 'column',
            backgroundColor: colors.white,
          }}
        >
          {isShowMap && (
            <View style={styles.minimapView}>
              <View style={{ width: '50%', justifyContent: 'center' }}>
                <MiniMapQuestion
                  isTest={isTest}
                  listData={listQuestionUsing}
                  isRandomExam={isRandomExam}
                />
              </View>
              <View style={styles.countDownContentView}>
                <Text
                  style={{
                    color: colors.white,
                    fontSize: 18,
                    fontWeight: 'bold',
                  }}
                >
                  {numSelected + '/' + listQuestionUsing.length}
                </Text>
                <CountDown
                  digitTxtStyle={styles.countDownTxt}
                  ref={countdownRef}
                  style={styles.countDownView}
                  until={getTimeCountDown()}
                  running={isRunCountDown}
                  size={12}
                  onFinish={() => {
                    endTime()
                  }}
                  timeToShow={['M', 'S']}
                  timeLabels={{ m: '', s: '' }}
                />
              </View>
            </View>
          )}
          <View style={{ backgroundColor: colors.white }}>
            <FlatList
              keyExtractor={(item, index) => index.toString()}
              data={listQuestionUsing}
              horizontal={true}
              numColumns={1}
              ref={pointListRef}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              windowSize={10}
              renderItem={renderPointMemo}
              getItemLayout={(data, index) => ({
                length: width / 6,
                offset: (width / 6) * index,
                index,
              })}
            ></FlatList>
          </View>
          <FlatList
            keyExtractor={(item, index) => index.toString()}
            data={listQuestionUsing}
            horizontal={true}
            numColumns={1}
            ref={flatlistRef}
            pagingEnabled
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            renderItem={renderMemo}
            getItemLayout={(data, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
            onMomentumScrollEnd={swipeAction}
            initialNumToRender={0}
            windowSize={5}
          ></FlatList>

          <View style={styles.bottomView}>
            <TouchableOpacity
              style={styles.iconBottom}
              onPress={() => {
                nextAndPreQuestion(-1)
              }}
            >
              <Icons name="reply" size={32} color="white" />
            </TouchableOpacity>
            {isCheckFinish && (
              <TouchableOpacity
                style={styles.contentCenterBottomView}
                onPress={() => {
                  checkResult()
                }}
              >
                <Text style={styles.textBottomView}>
                  {i18n.t('listExamQuestion.submit')}
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.iconBottom}
              onPress={() => {
                nextAndPreQuestion(1)
              }}
            >
              <Icons name="share" size={32} color="white" />
            </TouchableOpacity>
          </View>
          {isShowGridModal && (
            <GridQuestionPointModal
              isTest={isTest}
              isRandomExam={isRandomExam}
              listQuestion={listQuestionUsing}
              currentQuestion={currentQuestion}
              modalDisplay={isShowGridModal}
              callbackClosedModal={(index) => {
                setIsShowGridModal(false)
                if (index != null) {
                  setCurrentQuestion(index)
                  animationSwipe(index)
                }
              }}
            />
          )}
        </View>
      </SafeAreaView>
    </View>
  )
}
export default LessonAndTest
