import { StyleSheet } from 'react-native'

export default function ({ Fonts, Gutters, Layout, colors }) {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    body: {
      paddingLeft: 20,
      paddingRight: 20,
      flex: 1,
      backgroundColor: colors.opaleScent,
    },
    headerText: {
      fontWeight: 'bold',
      fontSize: 16,
      marginTop: 20,
      color: colors.white,
    },
    boldText: {
      fontWeight: 'bold',
      fontSize: 16,
      marginBottom: 5,
    },
    whiteColor: {
      color: colors.white,
    },

    backgroundImage: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'flex-start',
      backgroundColor: 'transparent',
      borderRadius: 10,
      shadowOffset: {
        width: -3,
        height: 2,
      },
      shadowOpacity: 0.3,
      shadowRadius: 10,
      elevation: 10,
      overflow: 'hidden',
      marginTop: 20,
    },

    avatar: {
      margin: 15,
      width: 70,
      height: 70,
      borderRadius: 35,
      alignSelf: 'flex-end',
      marginTop: '20%',
      borderWidth: 1,
      borderColor: colors.black,
      backgroundColor: colors.white,
    },
    accountInfo: {
      marginBottom: 15,
      alignSelf: 'flex-end',
      flexDirection: 'column',
    },
    titleUserText: {
      fontWeight: 'bold',
      fontSize: 16,
      marginVertical: 20,
      color: colors.darkGray,
    },
    infoText: {
      fontSize: 14,
    },
    keyInfoText: {
      fontSize: 14,
      width: '50%',
      marginBottom: 10,
      color: colors.darkGray,
    },
    valueInfoText: {
      fontSize: 14,
      color: colors.primary,
      width: '50%',
    },
    seeDetailsButton: {
      fontSize: 14,
      width: '50%',
    },
    seeDetailsText: {
      textDecorationLine: 'underline',
      color: colors.lightblue,
      marginBottom: 10,
    },
    keyValueView: {
      ...Layout.rowVCenter,
    },

    phonenumberText: {
      width: '50%',
      color: colors.darkGray,
      alignSelf: 'center',
    },
    phonenumberInput: {
      borderColor: 'white',
      borderRadius: 10,
      borderColor: colors.grey,
      width: '25%',
      height: 36,
      fontSize: 12,
      borderWidth: 1,
      padding: 0,
      textAlign: 'center',
    },
    sendContainer: {
      ...Layout.rowCenter,
    },
    buttonContainer: {
      ...Layout.rowCenter,
      // height: '15%',
    },
    button: {
      borderRadius: 5,
      padding: 10,
      height: 40,
      marginTop: '10%',
      marginBottom: '5%',
      width: '45%',
      borderWidth: 1,
      borderColor: 'white',
    },
    changePassButton: {
      backgroundColor: colors.primary,
      marginRight: '10%',
    },
    logoutButton: {
      backgroundColor: colors.red,
    },
    sendText: {
      fontSize: 14,
      color: colors.white,
      marginTop: 7,
      textAlign: 'center',
    },
    buttonText: {
      fontSize: 14,
      alignSelf: 'center',
      color: colors.white,
      fontWeight: 'bold',
    },
    sendButton: {
      borderRadius: 10,
      padding: 10,
      height: 36,
      marginLeft: '5%',
      width: '20%',
      borderWidth: 1,
      borderColor: 'white',
      backgroundColor: colors.red,
      padding: 0,
    },
  })
}
