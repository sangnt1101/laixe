import { StyleSheet } from 'react-native'

export default function ({ Fonts, Layout, colors }) {
  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },

    modalView: {
      backgroundColor: colors.white,
      borderRadius: 20,
      padding: 20,
      width: '100%',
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

    contentView: {
      width: '100%',
      ...Layout.colVCenter,
      marginTop: 10,
    },

    starView: {
      margin: 5,
    },

    input: {
      height: 100,
      width: '100%',
      margin: 10,
      borderWidth: 1,
      padding: 10,
      textAlignVertical: 'top',
    },

    title: {
      textAlign: 'center',
      fontWeight: 'bold',
      color: colors.darkGray,
      fontSize: 18,
      paddingBottom: 10,
      width: '100%',
    },

    commentTxt: {
      textAlign: 'center',
      color: colors.darkGray,
      fontSize: 16,
      paddingBottom: 10,
      width: '100%',
    },

    bottomView: {
      marginTop: 20,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
      height: 40,
      width: 150,
      borderWidth: 1,
      borderColor: colors.white,
      backgroundColor: colors.primary,
    },

    bottomText: {
      color: colors.white,
      fontWeight: 'bold',
      fontSize: 16,
    },
    buttonDefaultRevireText: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 30,
      paddingLeft: 15,
      paddingRight: 15,
      margin: 7,
      borderRadius: 15,
      shadowColor: colors.black,
      shadowOffset: {
        width: -3,
        height: 2,
      },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 2,
    },
  })
}
