import { StyleSheet } from 'react-native'

export default function ({ Fonts, Gutters, Layout, colors }) {
  return StyleSheet.create({
    container: {
      padding: 20,
      backgroundColor: 'white',
      ...Layout.colVCenter,
      flex: 1,
    },
    backgroundView: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    },
    backgroundImage: {
      flex: 1,
      flexDirection: 'column',
      width: null,
      height: null,
      justifyContent: 'center',
      backgroundColor: 'transparent',
    },
    logoView: {
      height: '25%',
      ...Layout.colCenter,
      ...Gutters.smallHPadding,
    },
    titleSignIn: {
      paddingTop: 10,
      paddingBottom: 10,
      fontSize: 21,
      fontWeight: 'bold',
      color: colors.white,
    },
    input: {
      height: 40,
      marginTop: 20,
      borderWidth: 1,
      borderRadius: 20,
      backgroundColor: 'white',
      borderColor: colors.grey,
      width: '100%',
      ...Layout.rowHCenter,
    },

    inputText: {
      paddingLeft: 20,
      color: colors.text,
      height: '100%',
      flex: 1,
    },

    iconEyeView: {
      width: 40,
      height: 40,
      marginRight: 10,
      ...Layout.center,
    },

    iconEyeImage: {
      width: 24,
      height: 24,
    },

    forgetPassView: {
      marginTop: 20,
      ...Layout.rowHCenter,
      ...Layout.justifyContentBetween,
      width: '100%',
    },

    fogetPassButton: {},

    signinButton: {
      marginTop: 40,
      height: 40,
      width: '60%',
      borderWidth: 1,
      borderColor: 'white',
      borderRadius: 20,
      ...Layout.center,
    },

    signinTxt: {
      color: colors.white,
      ...Fonts.textBold,
    },

    fogetPassTxt: {
      alignSelf: 'flex-end',
      color: colors.white,
      fontWeight: 'bold',
    },
    signupButton: {
      marginTop: 40,
      width: '100%',
      height: 40,
      ...Layout.center,
      flexDirection: 'row',
    },
    leftArrowButton: {
      alignSelf: 'flex-start',
      marginTop: 20,
      height: 40,
      width: 40,
    },
    checkboxView: {
      flexDirection: 'row',
      alignSelf: 'flex-start',
      justifyContent: 'space-around',
      width: '100%',
    },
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
      // textAlign: ,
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
