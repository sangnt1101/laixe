import { StyleSheet } from 'react-native'

export default function ({ Fonts, Gutters, Layout, colors }) {
  return StyleSheet.create({
    container: {
      backgroundColor: colors.white,
      padding: 10,
      width: '100%',
      height: '100%',
      alignItems: 'center',
    },

    fill: {
      ...Layout.fill,
    },

    hearderResult: {
      borderColor: colors.red,
      borderWidth: 2,
      borderRadius: 8,
      height: 40,
      ...Layout.center,
      width: '100%',
    },
    hearderResultTitle: {
      color: colors.red,
      fontWeight: 'bold',
      fontSize: 18,
    },
    infoContentSupView: {
      marginTop: 10,
      marginBottom: 10,
      ...Layout.rowHCenter,
      ...Layout.justifyContentAround,
    },
    infoSubtext: {
      fontSize: 18,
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

    infoContainerView: {
      ...Layout.colunm,
      // flex: 1,
      width: '100%',
      margin: 5,
    },
    infoContainerItem: {
      ...Layout.rowVCenter,
      marginTop: 5,
    },

    infoContainerTitle: {
      color: colors.text,
      width: 150,
    },
    infoContainerValue: {
      width: 30,
      ...Fonts.textBold,
      color: colors.text,
    },
    infoContainerResult: {
      ...Fonts.textBold,
      color: colors.text,
      fontSize: 18,
      marginTop: 15,
    },
  })
}
