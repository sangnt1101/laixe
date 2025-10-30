import { StyleSheet } from 'react-native'

export default function ({ Fonts, Gutters, Layout, colors, width }) {
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingLeft: 10,
      paddingRight: 10,
      width: width,
    },

    questionTitle: {
      marginTop: 10,
      marginBottom: 10,
      ...Fonts.textBold,
      fontSize: 18,
      color: colors.darkGray,
    },

    questionContent: {
      marginBottom: 10,
      ...Fonts.textBold,
      fontSize: 18,
      color: colors.darkGray,
    },

    questionImage: {
      width: '100%',
      height: 180,
    },

    answerView: {
      flex: 1,
      ...Layout.row,
      marginTop: 5,
    },

    answerNumberView: {
      width: 40,
      height: 40,
      borderRadius: 20,
      borderWidth: 1,
      margin: 5,
      ...Layout.center,
    },
    answerNumberText: {
      ...Fonts.textBold,
      fontSize: 18,
    },

    answerContentView: { flex: 1, justifyContent: 'center' },

    answerText: {
      fontSize: 18,
      color: colors.darkGray,
    },

    explainContainer: {
      marginVertical: 20,
      paddingHorizontal: 10,
      paddingBottom: 10,
      height: 'auto',
      width: '100%',
      backgroundColor: colors.lightSeaGreen,
      borderRadius: 10,
    },
    explainView: {
      marginTop: 8,
      marginBottom: 10,
      ...Layout.rowHCenter,
    },
    explainTitle: {
      marginLeft: 10,
      fontSize: 16,
      color: colors.darkGray,
      ...Fonts.textBold,
    },
    explainText: {
      fontSize: 14,
      color: colors.darkGray,
    },
    explainButton: {
      height: 60,
      backgroundColor: colors.primary,
      flexDirection: 'row',
    },
  })
}
