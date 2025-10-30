import { StyleSheet } from 'react-native'

export default function ({ Fonts, Gutters, Layout, colors }) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'stretch',
      backgroundColor: colors.opaleScent,
    },
    safeAreaView: {
      flex: 1,
      marginLeft: 5,
      marginRight: 5,
    },
    leftIcons: {
      alignItems: 'center',
      width: '15%',
    },
    rightIcons: {
      alignItems: 'center',
      width: '15%',
    },
    containerItem: {
      backgroundColor: colors.white,
      margin: 5,
    },
    touchableItem: {
      ...Layout.center,
      padding: 10,
    },
    titleText: {
      color: colors.darkGray,
      fontSize: 20,
    },
    titleNumberText: {
      ...Fonts.textBold,
      color: colors.darkGray,
      fontSize: 24,
    },
    viewtitle: { paddingBottom: 10 },
    infoViewContent: {
      marginTop: 10,
      ...Layout.rowHCenter,
      ...Layout.justifyContentAround,
      width: '100%',
    },
    countTxt: {
      color: colors.darkGray,
      fontSize: 18,
    },
  })
}
