import { StyleSheet } from 'react-native'

export default function ({ Layout, Fonts, colors }) {
  return StyleSheet.create({
    safeAreaView: { flex: 1, backgroundColor: colors.opaleScent },
    mainContainer: {
      flex: 1,
      padding: 20,
      backgroundColor: colors.opaleScent,
    },
    itemContainer: {
      borderBottomWidth: 0.5,
      marginBottom: 10,
    },
    itemTitleText: { width: 100, fontSize: 16, ...Fonts.textBold },
    itemContentText: { fontSize: 16 },
    itemContentView: {
      ...Layout.rowHCenter,
      marginLeft: 20,
      marginRight: 20,
      marginBottom: 5,
    },
    ImageAccount: {
      width: 60,
      height: 60,
      borderRadius: 30,
      borderWidth: 1,
      borderColor: colors.black,
      backgroundColor: colors.white,
      marginTop: 10,
      marginBottom: 10,
      marginRight: 80,
    },
    iconItem: {
      ...Layout.center,
      marginRight: 10,
    },
  })
}
