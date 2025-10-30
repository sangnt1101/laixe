import { StyleSheet } from 'react-native'

export default function ({ Fonts, Gutters, Layout, colors }) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.opaleScent,
    },
    safeAreaView: {
      flex: 1,
      marginTop: 10,
      marginLeft: 10,
      marginRight: 10,
      backgroundColor: colors.opaleScent,
    },
    carPracticeText1: {
      marginTop: 20,
      fontSize: 18,
      ...Fonts.textBold,
      textAlign: 'justify',
      color: colors.red,
    },
    carPracticeText2: {
      marginTop: 10,
      fontSize: 18,
      ...Fonts.textBold,
      textAlign: 'justify',
      color: colors.text,
    },
    carPracticeText3: {
      margin: 10,
      fontSize: 16,
      textAlign: 'justify',
      color: colors.text,
    },
    bikePracticeTextNote: {
      margin: 10,
      fontSize: 16,
      textAlign: 'justify',
      color: colors.red,
    },
  })
}
