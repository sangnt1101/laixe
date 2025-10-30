import { StyleSheet } from 'react-native'

export default function ({ Fonts, Gutters, Layout, colors }) {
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
      paddingTop: 20,
      paddingBottom: 20,
      height: '80%',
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

    title: {
      textAlign: 'center',
      fontWeight: 'bold',
      color: colors.darkGray,
      fontSize: 18,
      marginBottom: 15,
    },
    buttomView: {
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

    buttomText: {
      color: colors.white,
      fontWeight: 'bold',
      fontSize: 16,
    },

    infoContainView: {
      ...Layout.row,
      marginTop: 5,
    },
  })
}
