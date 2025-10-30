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

    title: {
      textAlign: 'center',
      fontWeight: 'bold',
      color: colors.darkGray,
      fontSize: 18,
      paddingBottom: 10,
      width: '100%',
    },

    selectItem: {
      width: '100%',
      height: 50,
      borderBottomWidth: 0.5,
      ...Layout.center,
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
  })
}
