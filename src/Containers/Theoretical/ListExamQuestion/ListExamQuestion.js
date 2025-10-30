import { useTheme } from '@/Theme'
import { useDispatch, useSelector } from 'react-redux'
import React, { useEffect, useState, useCallback, useMemo } from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native'
import i18n from '@/Translations'
import HeaderScreen from '../../../Components/HeaderScreen'
import ListExamQuestionStyle from './Styles/ListExamQuestionStyle'
import DbService from '../../../Utils/DbService'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import { navigate } from '@/Navigators/Root'
import Constant from '../../../Utils/Constant'
import { fnAlertYesNo, fnAlertMultil } from '@/Utils/common-utils'
import { useIsFocused } from '@react-navigation/native'

const ListExamQuestion = () => {
  const { Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = ListExamQuestionStyle({ Fonts, Layout, colors })
  const [listExam, setListExam] = useState([])
  const [db, setDb] = useState(null)
  const rankStore = useSelector((state) => state.setting.rank)
  const { width, height } = Dimensions.get('window')
  const isFocused = useIsFocused()

  useEffect(() => {
    getDBConnection()
  }, [])

  useEffect(() => {
    if (db) {
      getListExam()
    }
  }, [db])

  useEffect(() => {
    if (isFocused) {
      if (db) {
        getListExam()
      }
    }
  }, [isFocused])

  async function getDBConnection() {
    let database = await DbService.getDBConnection()
    setDb(database)
  }

  async function getListExam() {
    // console.log('getListExam')
    if (db) {
      let result = await DbService.getNumberTests(db, rankStore)
      setListExam(result)
    } else {
      // console.log('lỗi load db')
    }
  }

  async function openExam(data, nameCourse = 'B2') {
    var result = await DbService.getQuestionsByCourse(
      db,
      nameCourse,
      data.course,
    )

    if (result.length > 0) {
      if (data.is_done) {
        let userAnswer = data.user_answer.split(',')

        for (let i = 0; i < result.length; i++) {
          result[i].userAnswer = userAnswer[i] != 0 ? userAnswer[i] : null
        }

        navigate('ResultTestScreen', {
          listQuestion: result,
          dataRank: Constant[rankStore],
          time: data.time_second,
          dataHistory: data,
          preTitle: i18n.t('listExamQuestion.exam_number') + ' ' + data.course,
        })
      } else {
        navigate('LessonAndTest', {
          isRandomExam: true,
          listQuestion: result,
          title: i18n.t('listExamQuestion.exam_number') + ' ' + data.course,
          isCheckFinish: true,
          isShowMap: true,
          dataHistory: data,
        })
      }
    }
  }

  const ExamQuestion = ({ data }) => {
    return (
      <View
        style={[
          styles.containerItem,
          {
            width: (width - 40) / 3,
            backgroundColor: data.is_done
              ? data.is_pass
                ? colors.lightGreen
                : colors.lightRed
              : colors.white,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.touchableItem}
          onPress={() => {
            openExam(data, rankStore)
          }}
        >
          <View style={styles.viewtitle}>
            <Text style={styles.titleText}>
              {i18n.t('listExamQuestion.exam_number')}
            </Text>
          </View>
          <Text style={styles.titleNumberText}>{data.course}</Text>
          <View style={styles.infoViewContent}>
            <Icons
              name="checkbox-marked-circle"
              size={26}
              color={colors.darkcyan}
            />
            <Text style={styles.countTxt}>{data.total_correct}</Text>
            <Icons name="close-circle" size={26} color={colors.red} />
            <Text style={styles.countTxt}>{data.total_false}</Text>
          </View>
        </TouchableOpacity>
      </View>
    )
  }

  const renderItem = ({ item, index }) => {
    return <ExamQuestion data={item} />
  }

  const renderMemo = useMemo(() => renderItem)

  const resetData = () => {
    fnAlertYesNo('Đặt lại tất cả dữ liệu đề thi?', async () => {
      await DbService.updateAllDataExam(
        db,
        Constant.COLUMN_COURSE_QUESTION[rankStore],
      )
        .then((res) => {
          getListExam()
        })
        .catch((error) => {
          // console.log(error)
        })
    })
  }

  return (
    <View style={styles.container}>
      <HeaderScreen
        isShowBack={true}
        textContent={i18n.t('listExamQuestion.title')}
        isShowRightIcon={true}
        rightIcon={'lock-reset'}
        actionRightIcon={() => {
          resetData()
        }}
      />
      <SafeAreaView style={styles.safeAreaView}>
        <FlatList
          keyExtractor={(item, index) => index.toString()}
          data={listExam}
          horizontal={false}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          renderItem={renderMemo}
        ></FlatList>
      </SafeAreaView>
    </View>
  )
}

export default ListExamQuestion
