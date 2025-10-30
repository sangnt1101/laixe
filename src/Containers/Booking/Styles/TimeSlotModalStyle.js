import { StyleSheet } from 'react-native'

export default function ({ Layout, Fonts, colors }) {
  return StyleSheet.create({
    centeredView: {
      ...Layout.fill,
      ...Layout.center,
      padding: 20,
    },
    mainContainer: {
      width: '100%',
      height: '40%',
      padding: 20,
      backgroundColor: colors.white,
      borderRadius: 20,
      alignItems: 'center',
      shadowColor: colors.black,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    titleText: {
      marginBottom: 20,
      textAlign: 'center',
      fontWeight: 'bold',
      color: colors.darkgrey,
      fontSize: 18,
    },
    timeslotItemView: {
      marginTop: 5,
      marginBottom: 5,
      height: 40,
      ...Layout.center,
    },
    closeButton: {
      marginTop: 10,
      height: 40,
      width: 80,
      alignItems: 'center',
      justifyContent: 'center',
    },
    closeText: {
      fontWeight: 'bold',
      color: colors.darkgrey,
      fontSize: 16,
    },
  })
}
