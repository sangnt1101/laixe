import { useTheme } from '@/Theme'
import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { View, FlatList, Dimensions, SafeAreaView } from 'react-native'
import { FunctionButtonTheoretical, SettingScreen } from './Components'
import i18n from '../../Translations'
import HeaderScreen from '../../Components/HeaderScreen'
import TheoreticalStyle from './Styles/TheoreticalStyle'
import { navigate } from '@/Navigators/Root'
import { setRankStore } from '../../Store/Setting/Setting'
import Constant from '../../Utils/Constant'
import DbService from '../../Utils/DbService'

const Theoretical = () => {
  const dispatch = useDispatch()
  const { Files, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const rankStore = useSelector((state) => state.setting.rank)
  const [indexSelectedRank, setIndexSelectedRank] = useState(0)
  const [showSetting, setShowSetting] = useState(false)
  const [dataRadioButton, setDataRadioButton] = useState([])
  const [database, setDatabase] = useState(null)

  const dataItem = [
    {
      title: i18n.t('theoretical.random_topic'),
      nameIcon: 'transition-masked',
      color: colors.white,
      colorBackground: '#98c15d',
      functionClick: () => {
        randomLesson()
      },
    },
    {
      title: i18n.t('theoretical.exam_according_to_the_set_of_topics'),
      nameIcon: 'bookshelf',
      color: colors.white,
      colorBackground: '#ea473e',
      functionClick: () => {
        navigate('ListExamQuestion')
      },
    },
    {
      title: i18n.t('theoretical.mock_exam'),
      nameIcon: 'format-list-checkbox',
      color: colors.white,
      colorBackground: colors.darkGray,
      functionClick: () => {
        mockExam()
      },
    },
    {
      title: i18n.t('theoretical.practice_questions'),
      nameIcon: 'book-open-page-variant',
      color: colors.white,
      colorBackground: '#725649',
      functionClick: () => {
        navigate('PracticeQuestions')
      },
    },
    {
      title: i18n.t('theoretical.read_the_signboard'),
      nameIcon: 'traffic-light',
      color: colors.white,
      colorBackground: '#4e89cf',
      functionClick: () => {
        navigate('TrafficSigns')
      },
    },
    {
      title: i18n.t('theoretical.memorization_tips'),
      nameIcon: 'sticker-emoji',
      color: colors.white,
      colorBackground: '#667c89',
      functionClick: () => {
        navigate('WebViewPage', {
          title: i18n.t('theoretical.memorization_tips'),
          link: Files.noteFile,
          fileName: 'meo_ghi_nho.html',
        })
      },
    },
    {
      title: i18n.t('theoretical._60_points_list'),
      nameIcon: 'security',
      color: colors.white,
      colorBackground: '#f2a53b',
      functionClick: () => {
        get60PointList()
      },
    },
    {
      title: i18n.t('theoretical.top_50_wrong_sentences'),
      nameIcon: 'poll',
      color: colors.white,
      colorBackground: '#60b8be',
      functionClick: () => {
        getTop50WrongSentences()
      },
    },
  ]

  useEffect(() => {
    getDBConnection()
  }, [])

  async function getDBConnection() {
    let db = await DbService.getDBConnection()
    setDatabase(db)
  }
  async function get60PointList() {
    if (database) {
      let result = await DbService.getQuestionByType(database, 8, rankStore)
      if (result.length > 0) {
        navigate('LessonAndTest', {
          listQuestion: result,
          title: i18n.t('theoretical._60_points_list'),
          isCheckFinish: false,
          isShowMap: false,
          isShowResult: true,
        })
      }
    }
  }
  async function getTop50WrongSentences() {
    if (database) {
      let result = await DbService.get50Question(database)
      if (result.length > 0) {
        navigate('LessonAndTest', {
          listQuestion: result,
          title: i18n.t('theoretical.top_50_wrong_sentences'),
          isCheckFinish: false,
          isShowMap: false,
          isShowResult: true,
        })
      }
    }
  }
  async function randomLesson() {
    if (database && rankStore) {
      const rank =
        rankStore == 'A2' || rankStore == 'A3' || rankStore == 'A4'
          ? 'A234'
          : rankStore == 'D' || rankStore == 'E' || rankStore == 'F'
          ? 'DEF'
          : rankStore
      const data = []
      const QuestionType = await DbService.getAllQuestionType(database)

      // console.log('rank', rank)
      // console.log('QuestionType', QuestionType)

      await Promise.all(
        QuestionType.map(async (item) => {
          let dataInDb = await DbService.getQuestionRandomByType(
            database,
            item.type,
            item[rank],
            rankStore,
          )
          data.push(...dataInDb)
        }),
      )
      if (data.length > 0) {
        navigate('LessonAndTest', {
          isRandomExam: true,
          listQuestion: data,
          title: i18n.t('theoretical.setting.rank.text') + rankStore,
          isCheckFinish: true,
          isShowMap: true,
        })
      }
    }
  }

  async function mockExam() {
    if (database && rankStore) {
      const rank =
        rankStore == 'A2' || rankStore == 'A3' || rankStore == 'A4'
          ? 'A234'
          : rankStore == 'D' || rankStore == 'E' || rankStore == 'F'
          ? 'DEF'
          : rankStore
      const data = []
      const QuestionType = await DbService.getAllQuestionType(database)

      await Promise.all(
        QuestionType.map(async (item) => {
          let dataInDb = await DbService.getQuestionRandomByType(
            database,
            item.type,
            item[rank],
            rankStore,
          )
          data.push(...dataInDb)
        }),
      )
      if (data.length > 0) {
        navigate('LessonAndTest', {
          title: i18n.t('theoretical.mock_exam'),
          listQuestion: data,
          isTest: true,
          isShowMap: true,
          isCheckFinish: true,
        })
      }
    }
  }

  useEffect(() => {
    if (dataRadioButton.length > 0) {
      if (!rankStore) {
        setShowSetting(true)
      } else {
        dataRadioButton.map((item, index) => {
          if (item.value === rankStore) {
            setIndexSelectedRank(index)
          }
        })
      }
    }
  }, [dataRadioButton])

  useEffect(() => {
    const data = []
    for (let i = 0; i < Constant.COURSE.length; i++) {
      const rank = Constant.COURSE[i]
      data.push({
        label: i18n.t('theoretical.setting.rank.text') + rank,
        value: rank,
      })
    }
    setDataRadioButton(data)
  }, [])

  const setDataRank = (selectedItem) => {
    let rank = dataRadioButton[selectedItem].value

    setIndexSelectedRank(selectedItem)

    dispatch(setRankStore.action({ rank: rank }))
  }

  // const renderItem = (item) => {
  //   return (
  //     <FunctionButtonTheoretical
  //       title={item.title}
  //       nameIcon={item.nameIcon}
  //       color={item.color}
  //       colorBackground={item.colorBackground}
  //       functionClick={item.functionClick}
  //     />
  //   )
  // }

  const styles = TheoreticalStyle()
  return (
    <View style={styles.flexScreen}>
      <HeaderScreen
        isShowBack={true}
        textContent={
          i18n.t('theoretical.theoretical') +
          (dataRadioButton.length > 0
            ? dataRadioButton[indexSelectedRank].value
            : 'B2')
        }
        isShowRightIcon={true}
        actionRightIcon={() => {
          setShowSetting(true)
        }}
      ></HeaderScreen>
      {showSetting && (
        <SettingScreen
          setDataRank={(selectedItem) => {
            setShowSetting(false)
            setDataRank(selectedItem)
          }}
          indexSelected={indexSelectedRank}
          dataRadioButton={dataRadioButton}
        />
      )}
      <SafeAreaView style={styles.flexScreen}>
        <View style={styles.listItem}>
          {dataItem.map((item, index) => (
            <FunctionButtonTheoretical
              key={index.toString()}
              title={item.title}
              nameIcon={item.nameIcon}
              color={item.color}
              colorBackground={item.colorBackground}
              functionClick={item.functionClick}
            />
          ))}
        </View>
      </SafeAreaView>
    </View>
  )
}
export default Theoretical
