import { useTheme } from '@/Theme'
import React, { useState } from 'react'
import {
  Modal,
  View,
  TouchableOpacity,
  Text,
  Image,
  Dimensions,
} from 'react-native'
import AnswerItemView from './AnswerItemView'
import i18n from '@/Translations'
import QuestionDetailStyle from '../Styles/QuestionDetailStyle'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import { navigate } from '@/Navigators/Root'
import { ScrollView } from 'react-native-gesture-handler'

const QuestionDetail = (props) => {
  const { width } = Dimensions.get('window')
  const { Fonts, Gutters, Layout, Images, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const [styles] = useState(
    QuestionDetailStyle({ Fonts, Gutters, Layout, colors, width }),
  )
  const {
    isTest,
    isRandomExam,
    question,
    isShowResult,
    position,
    chooseAnswerCallBack,
    explainAction,
  } = props

  function getImageSource(image) {
    let imageName = image.split('.')[0]

    return 'img_' + imageName
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Text
          style={[
            styles.questionTitle,
            { color: question.important == '0' ? colors.darkGray : colors.red },
          ]}
        >
          {i18n.t('listExamQuestion.question') + ' ' + (position + 1)}
        </Text>
        <Text
          style={[
            styles.questionContent,
            { color: question.important == '0' ? colors.darkGray : colors.red },
          ]}
        >
          {question.content}
        </Text>

        {question.image1 && (
          <Image
            style={styles.questionImage}
            resizeMode="contain"
            source={Images[getImageSource(question.image1)]}
          ></Image>
        )}

        <AnswerItemView
          isTest={isTest}
          isRandomExam={isRandomExam}
          question={question}
          number={1}
          content={question.selection1}
          isShowResult={isShowResult}
          chooseAnswerCallBack={chooseAnswerCallBack}
        ></AnswerItemView>
        <AnswerItemView
          isTest={isTest}
          isRandomExam={isRandomExam}
          question={question}
          number={2}
          content={question.selection2}
          isShowResult={isShowResult}
          chooseAnswerCallBack={chooseAnswerCallBack}
        ></AnswerItemView>
        {question.selection3 && (
          <AnswerItemView
            isTest={isTest}
            isRandomExam={isRandomExam}
            question={question}
            number={3}
            content={question.selection3}
            isShowResult={isShowResult}
            chooseAnswerCallBack={chooseAnswerCallBack}
          ></AnswerItemView>
        )}
        {question.selection4 && (
          <AnswerItemView
            isTest={isTest}
            isRandomExam={isRandomExam}
            question={question}
            number={4}
            content={question.selection4}
            isShowResult={isShowResult}
            chooseAnswerCallBack={chooseAnswerCallBack}
          ></AnswerItemView>
        )}

        {(question.isShowExplain || isShowResult) && (
          <View style={styles.explainContainer}>
            <View style={styles.explainView}>
              <Icons name={'tag-faces'} size={24} color={colors.darkcyan} />
              <Text style={styles.explainTitle}>
                {i18n.t('listExamQuestion.explain_title')}
              </Text>
            </View>
            <Text style={styles.answerText}>{question.explain}</Text>
          </View>
        )}
        {question.isSelectAnswer && !question.isShowExplain && !isShowResult && (
          <View
            style={{
              height: 50,
            }}
          ></View>
        )}
      </ScrollView>
      {question.isSelectAnswer && !question.isShowExplain && !isShowResult && (
        <TouchableOpacity
          onPress={() => {
            explainAction()
          }}
          style={{
            position: 'absolute',
            bottom: 10,
            right: 10,
            backgroundColor: colors.red,
            padding: 10,
            borderRadius: 20,
          }}
        >
          <Text style={{ color: colors.white }}>Kiểm tra</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}
export default QuestionDetail
