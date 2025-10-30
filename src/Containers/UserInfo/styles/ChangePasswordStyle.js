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
    },

    title: {
      textAlign: 'center',
      fontWeight: 'bold',
      color: colors.darkGray,
      fontSize: 18,
      paddingBottom: 10,
      width: '100%',
    },

    input: {
      height: 40,
      marginTop: 10,
      marginBottom: 10,
      paddingLeft: 20,
      borderWidth: 1,
      borderRadius: 20,
      borderColor: colors.grey,
      color: colors.text,
      width: '100%',
    },

    bottomView: {
      width: '100%',
      ...Layout.rowVCenter,
      ...Layout.justifyContentAround,
      marginTop: 20,
    },

    buttonView: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
      height: 40,
      width: 120,
      borderWidth: 1,
      borderColor: colors.white,
      backgroundColor: colors.primary,
    },

    buttonText: {
      color: colors.white,
      fontWeight: 'bold',
      fontSize: 16,
    },
  })
}
