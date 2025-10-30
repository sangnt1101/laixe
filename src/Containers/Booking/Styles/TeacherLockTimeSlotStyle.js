import { StyleSheet } from 'react-native'

export default function ({ Layout, Fonts, colors }) {
  return StyleSheet.create({
    safeAreaView: { flex: 1 },
    mainContainer: {
      flex: 1,
      padding: 20,
      backgroundColor: colors.opaleScent,
    },
    labelView: {
      ...Layout.rowHCenter,
    },
    labelText: {
      color: colors.darkGray,
      ...Fonts.textBold,
      marginLeft: 10,
    },
    chooseDateButton: {
      marginTop: 20,
      marginBottom: 20,
      height: 40,
      width: '100%',
      borderWidth: 1,
      borderColor: colors.red,
      borderRadius: 20,
      ...Layout.center,
    },
    reservationButton: {
      marginTop: 30,
      height: 40,
      width: '60%',
      backgroundColor: colors.red,
      borderRadius: 20,
      alignSelf: 'center',
      ...Layout.center,
    },
    reservationButtonText: {
      color: colors.white,
      ...Fonts.textBold,
    },
    timeslotItemView: {
      margin: 5,
      height: 40,
      ...Layout.rowHCenter,
      borderBottomWidth: 0.5,
    },
  })
}
