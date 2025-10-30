import { StyleSheet } from 'react-native'

export default function ({ Fonts, Gutters, Layout, colors }) {
  return StyleSheet.create({
    container: {
      padding: 20,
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
    leftArrowButton: {
      alignSelf: 'flex-start',
      marginTop: 20,
      height: 40,
      width: 40,
    },
    logoSignUp: {
      height: '20%',
      ...Layout.colCenter,
      ...Gutters.smallHPadding,
    },
    titleSignUp: {
      paddingTop: 10,
      paddingBottom: 10,
      fontSize: 21,
      fontWeight: 'bold',
      color: colors.white,
    },
    input: {
      height: 40,
      marginTop: 20,
      paddingLeft: 23,
      borderWidth: 1,
      borderRadius: 20,
      borderColor: colors.grey,
      color: colors.text,
      backgroundColor: 'white',
      width: '100%',
    },
    checkboxView: {
      flexDirection: 'row',
      alignSelf: 'flex-start',
      justifyContent: 'space-around',
      width: '100%',
    },
    fogetPassButton: {
      width: '40%',
      alignSelf: 'flex-end',
      marginTop: 20,
    },
    signinButton: {
      marginTop: 20,
      height: 40,
      width: '60%',
      borderWidth: 1,
      borderColor: 'white',
      borderRadius: 20,
      ...Layout.center,
    },
    signupButton: {
      marginTop: 40,
      width: '100%',
      height: 40,
      ...Layout.center,
      flexDirection: 'row',
    },
    signupTxt: {
      color: colors.white,
      ...Fonts.textBold,
    },
  })
}
