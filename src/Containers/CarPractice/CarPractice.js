import { useTheme } from '@/Theme'
import React, { useState, useRef } from 'react'
import { View, SafeAreaView, ScrollView, Text } from 'react-native'
import { useTranslation } from 'react-i18next'
import HeaderScreen from '../../Components/HeaderScreen'
import CarPracticeStyle from './Styles/CarPracticeStyle'
import Icons from 'react-native-vector-icons/MaterialCommunityIcons'
import { WebView } from 'react-native-webview'
import Constant from '@/Utils/Constant'

const CarPractice = ({ route }) => {
  const { Common, Fonts, Gutters, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = CarPracticeStyle({ Fonts, Gutters, Layout, colors })
  const { type } = route.params
  const { t } = useTranslation()

  return (
    <View style={styles.container}>
      <HeaderScreen
        isShowBack={true}
        textContent={
          type == 1 ? t('carPractice.title_car') : t('carPractice.title_bike')
        }
      ></HeaderScreen>

      <SafeAreaView style={styles.safeAreaView}>
        <View
          style={{
            width: '100%',
            height: undefined,
            aspectRatio: 3 / 2,
          }}
        >
          <WebView
            style={{
              width: '100%',
              height: '100%',
            }}
            source={{
              uri:
                type == 1
                  ? 'https://www.youtube.com/embed/X_VvdMgV__w'
                  : 'https://www.youtube.com/embed/JA7SaQg-J80',
            }}
          ></WebView>
        </View>
        {type == 1 ? (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.carPracticeText1}>
              {Constant.STATIC_TEXT.CAR_PRACTICE_TEXT_1}
            </Text>
            <Text style={styles.carPracticeText2}>
              {Constant.STATIC_TEXT.CAR_PRACTICE_TEXT_2}
            </Text>
            <Text style={styles.carPracticeText3}>
              {Constant.STATIC_TEXT.CAR_PRACTICE_TEXT_3}
            </Text>
            <Text style={styles.carPracticeText2}>
              {Constant.STATIC_TEXT.CAR_PRACTICE_TEXT_4}
            </Text>
            <Text style={styles.carPracticeText3}>
              {Constant.STATIC_TEXT.CAR_PRACTICE_TEXT_5}
            </Text>
          </ScrollView>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.carPracticeText2}>
              {Constant.STATIC_TEXT.BIKE_PRACTICE_TEXT_1}
            </Text>
            <Text style={styles.bikePracticeTextNote}>
              {Constant.STATIC_TEXT.BIKE_PRACTICE_TEXT_2}
            </Text>
            <Text style={styles.carPracticeText3}>
              {Constant.STATIC_TEXT.BIKE_PRACTICE_TEXT_3}
            </Text>
            <Text style={styles.carPracticeText2}>
              {Constant.STATIC_TEXT.BIKE_PRACTICE_TEXT_4}
            </Text>
            <Text style={styles.bikePracticeTextNote}>
              {Constant.STATIC_TEXT.BIKE_PRACTICE_TEXT_5}
            </Text>
            <Text style={styles.carPracticeText3}>
              {Constant.STATIC_TEXT.BIKE_PRACTICE_TEXT_6}
            </Text>
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  )
}
export default CarPractice
