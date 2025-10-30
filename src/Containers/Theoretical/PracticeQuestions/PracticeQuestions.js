import { useTheme } from '@/Theme'
import { useSelector } from 'react-redux'
import React, { useEffect, useState } from 'react'
import { View, FlatList } from 'react-native'
import HeaderScreen from '../../../Components/HeaderScreen'
import { QuestionsFunction } from './Components'
import i18n from '../../../Translations'
import DbService from '../../../Utils/DbService'
import PracticeQuestionsStyle from './style/PracticeQuestionsStyle'
import { navigate } from '@/Navigators/Root'

const PracticeQuestions = () => {
  const { Common, Fonts, Gutters, Layout, darkMode, NavigationTheme } =
    useTheme()
  const { colors } = NavigationTheme
  const [dataItem, setDataItem] = useState([])
  const styles = PracticeQuestionsStyle({ colors })
  const [db, setDb] = useState(null)
  const rankStore = useSelector((state) => state.setting.rank)
  const dataQuestionType = [
    {
      type: 0,
      nameIcon: 'library-shelves',
      color: colors.primary,
      title: 'Tất cả câu hỏi',
      data: [],
      des: '',
    },
    {
      type: 1,
      nameIcon: 'book-open-variant',
      color: colors.primary,
      title: 'Khái niệm và quy tắc giao thông',
      data: [],
      des: '',
    },
    {
      type: 2,
      nameIcon: 'train-car',
      color: colors.primary,
      title: 'Nghiệp vụ vận tải',
      data: [],
      des: '',
    },
    {
      type: 3,
      nameIcon: 'account-tie-voice',
      color: colors.primary,
      title: 'Văn hóa và đạo đức',
      data: [],
      des: '',
    },
    {
      type: 4,
      nameIcon: 'motorbike',
      color: colors.primary,
      title: 'Kỹ thuật lái xe',
      data: [],
      des: '',
    },
    {
      type: 5,
      nameIcon: 'cogs',
      color: colors.primary,
      title: 'Cấu tạo và sửa chữa',
      data: [],
      des: '',
    },
    {
      type: 6,
      nameIcon: 'traffic-light',
      color: colors.primary,
      title: 'Biển báo đường bộ',
      data: [],
      des: '',
    },
    {
      type: 7,
      nameIcon: 'transit-connection-variant',
      color: colors.primary,
      title: 'Sa hình',
      data: [],
      des: '',
    },
    {
      type: 8,
      nameIcon: 'alert-decagram',
      color: colors.primary,
      title: 'Các câu điểm liệt',
      data: [],
      des: '',
    },
  ]
  useEffect(() => {
    getDBConnection()
  }, [])

  useEffect(() => {
    if (db) {
      getQuestionTypeInDB()
    }
  }, [db])

  async function getDBConnection() {
    let database = await DbService.getDBConnection()
    setDb(database)
  }

  const handleClick = (index) => {
    // console.log(dataItem[index])
    navigate('LessonAndTest', {
      listQuestion: dataItem[index].data,
      title: dataItem[index].title,
      isCheckFinish: false,
      isShowMap: false,
      isShowResult: true,
    })
  }

  const getQuestionTypeInDB = async () => {
    const QuestionType = await DbService.getAllQuestionType(db)
    var dataQuestionTypeTemp = [...dataQuestionType]
    const listQuestion = []

    var result = await DbService.getQuestionByType(db, 0, rankStore)

    if (result.length > 0) {
      dataQuestionTypeTemp[0].data = result
      listQuestion.push(dataQuestionTypeTemp[0])
    }

    for (let i = 0; i < QuestionType.length; i++) {
      for (let j = 1; j < dataQuestionType.length; j++) {
        if (QuestionType[i].type === dataQuestionType[j].type) {
          result = await DbService.getQuestionByType(
            db,
            QuestionType[i].type,
            rankStore,
          )
          if (result.length > 0) {
            dataQuestionTypeTemp[j].data = result
            dataQuestionTypeTemp[j].des = QuestionType[i].name
            listQuestion.push(dataQuestionTypeTemp[j])
          }
          break
        }
      }
    }
    // console.log(listQuestion)
    setDataItem(listQuestion)
  }
  return (
    <View style={styles.view}>
      <HeaderScreen
        isShowBack={true}
        textContent={i18n.t('practiceQuestions.title_header')}
      />
      <FlatList
        data={dataItem}
        keyExtractor={(item, index) => index.toString()}
        horizontal={false}
        renderItem={({ item, index }) => (
          <QuestionsFunction
            data={item}
            functionClick={() => {
              handleClick(index)
            }}
          />
        )}
      />
    </View>
  )
}

export default PracticeQuestions
