import { StyleSheet } from 'react-native'

export default function ({ Fonts, Gutters, Layout, colors }) {
  return StyleSheet.create({
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    modalView: {
      backgroundColor: 'white',
      borderRadius: 20,
      padding: 35,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    button: {
      borderRadius: 20,
      padding: 10,
      height: 40,
      width: 250,
      borderWidth: 1,
      borderColor: 'white',
      backgroundColor: colors.primary,
    },
    buttonOpen: {
      backgroundColor: colors.red,
    },
    buttonClose: {
      marginTop: 20,
      backgroundColor: colors.red,
    },
    textStyle: {
      color: 'white',
      fontWeight: 'bold',
      textAlign: 'center',
    },
    modalText: {
      marginBottom: 15,
      fontSize: 16,
    },
    modalTitle: {
      marginBottom: 30,
      textAlign: 'center',
      fontWeight: 'bold',
      color: colors.darkgrey,
      fontSize: 16,
    },
    phoneNumberTxt: {
      color: colors.primary,
      marginBottom: 30,
      textAlign: 'center',
      fontWeight: 'bold',
      fontSize: 16,
    },
    hotlineView: {
      flexDirection: 'row',
      alignSelf: 'center',
    },
  })
}
