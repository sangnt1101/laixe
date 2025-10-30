import { StyleSheet } from 'react-native'

export default function ({ Layout, Fonts, colors }) {
  return StyleSheet.create({
    safeAreaView: { flex: 1, backgroundColor: colors.opaleScent },
    mainContainer: {
      flex: 1,
      padding: 20,
      backgroundColor: colors.opaleScent,
    },
    imageAccount: {
      width: 80,
      height: 80,
      borderRadius: 40,
      borderWidth: 1,
      borderColor: colors.black,
    },
    itemContainer: { borderBottomWidth: 0.5, marginBottom: 10 },
    itemTitleView: { marginBottom: 5, ...Layout.row },
    itemTitleText: {
      width: 100,
      fontSize: 16,
      ...Fonts.textBold,
      color: colors.black,
    },
    itemContentHeader: {
      fontSize: 16,
      color: colors.primary,
      ...Fonts.textBold,
    },
    itemContentView: {
      fontSize: 16,
      color: colors.primary,
      ...Fonts.textBold,
      flex: 1,
    },
    chooseTimeView: {
      width: '50%',
      alignSelf: 'stretch',
      ...Layout.center,
    },
    cancelButtonView: {
      height: 40,
      backgroundColor: colors.red,
      width: 100,
      alignSelf: 'center',
      borderRadius: 20,
      marginBottom: 10,
      marginTop: 10,
      ...Layout.center,
    },
    buttonView: {
      ...Layout.rowVCenter,
      ...Layout.justifyContentAround,
    },
    confirmButtonView: {
      height: 40,
      backgroundColor: colors.darkGreen,
      width: 100,
      alignSelf: 'center',
      borderRadius: 20,
      marginBottom: 10,
      marginTop: 10,
      ...Layout.center,
    },
    cancelButtonText: {
      color: colors.white,
    },
    statusText: {
      fontSize: 16,
      ...Fonts.textBold,
      marginTop: 10,
      marginBottom: 10,
      borderBottomWidth: 0.5,
    },
  })
}
