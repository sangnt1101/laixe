import { useTheme } from '@/Theme'
import React, { useState, useEffect, useMemo } from 'react'
import { Modal, View, FlatList, TouchableOpacity, Text } from 'react-native'
import i18n from '@/Translations'
import ResultTestModalStyle from '../Styles/ResultTestModalStyle'
import ResultTestItem from '../Components/ResultTestItem'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import HeaderScreen from '@/Components/HeaderScreen'
import { SafeAreaView } from 'react-native-safe-area-context'

const ResultTestModal = (props) => {
  const { Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = ResultTestModalStyle({ Fonts, Gutters, Layout, colors })
  const { listQuestion, dataRank, time, callbackClosedModal } = props
  const [trueAnswer, setTrueAnswer] = useState(0)
  const [falseAnswer, setFalseAnswer] = useState(0)
  const [incorrectImportantAnswer, setIncorrectImportantAnswer] = useState(0)
  const [isPass, setIsPass] = useState(false)

  useEffect(() => {
    getNumTrueAnswer()
  }, [listQuestion])

  const handleClosed = () => {
    callbackClosedModal()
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

    if (numberTrue >= dataRank.mark && numberIncorrectImportant == 0) {
      setIsPass(true)
    } else {
      setIsPass(false)
    }

    setTrueAnswer(numberTrue)
    setFalseAnswer(numberFalse)
    setIncorrectImportantAnswer(numberIncorrectImportant)
  }

  const renderItem = ({ item, index }) => {
    return (
      <ResultTestItem
        data={item}
        index={index}
        action={(number) => {
          chooseAnswer(index, number)
        }}
      />
    )
  }

  const renderMemo = useMemo(() => renderItem)

  return (
    <View style={{ flex: 1 }}>
      <HeaderScreen
        isShowBack={true}
        textContent={i18n.t('listExamQuestion.result_test')}
        isCustomBack={true}
        actionBack={handleClosed}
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
              <Text style={styles.infoSubtext}>00:02</Text>
              <Icons
                name={'checkbox-multiple-marked-circle'}
                size={30}
                color={colors.darkGreen}
              />
              <Text style={styles.infoSubtext}>00</Text>
              <Icons name={'sigma'} size={30} color={colors.grey} />
              <Text style={styles.infoSubtext}>35</Text>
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
export default ResultTestModal
