import { StyleSheet } from 'react-native'

export default function ({ colors }) {
  return StyleSheet.create({
    viewFullScreen: {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    viewModal: {
      width: '90%',
      height: '70%',
      borderRadius: 10,
      padding: 10,
      paddingTop: 20,
      backgroundColor: colors.white,
    },
    viewItem: {
      flexDirection: 'row',
      width: '80%',
      marginTop: 15,
    },
    textLabel: {
      fontSize: 18,
      fontWeight: 'bold',
      width: '60%',
    },
    textValue: {
      fontSize: 18,
      fontWeight: 'bold',
      width: '65%',
    },
    buttonClose: {
      width: '30%',
      height: 40,
      backgroundColor: colors.primary,
      borderRadius: 9,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      marginTop: 20,
    },
    textClose: { color: colors.white, fontSize: 15, fontWeight: 'bold' },
  })
}
