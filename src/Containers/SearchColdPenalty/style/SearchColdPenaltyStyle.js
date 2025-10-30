import { StyleSheet } from 'react-native'

export default function ({ colors }) {
  return StyleSheet.create({
    marginElement: {
      margin: 10,
      width: '85%',
    },
    dropDown: {
      height: 40,
      backgroundColor: 'transparent',
    },
    vehicleRegistrationPlate: {
      width: '100%',
      height: 40,
      padding: 10,
      borderWidth: 1,
      borderRadius: 8,
    },
    imageCaptcha: {
      width: '45%',
      height: 30,
    },
    textInputCaptcha: {
      width: '35%',
      height: 30,
      borderWidth: 1,
      padding: 5,
      borderRadius: 8,
      marginLeft: 5,
    },
    search: {
      margin: 10,
      width: '30%',
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.primary,
      borderRadius: 8,
    },
    text: { fontSize: 15, marginBottom: 5 },
    textSearch: { fontSize: 15, color: colors.white },
  })
}
