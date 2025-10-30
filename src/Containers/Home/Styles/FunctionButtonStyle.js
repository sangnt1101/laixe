import { StyleSheet } from 'react-native'

export default function ({ Layout, colors, widthFunctionButton }) {
  return StyleSheet.create({
    TouchableOpacity: {
      width: widthFunctionButton,
      height: widthFunctionButton,
      backgroundColor: colors.white,
      borderRadius: 8,
      margin: 10,
      shadowColor: colors.darkGray,
      shadowOffset: {
        width: -1,
        height: 2,
      },
      shadowOpacity: 0.2,
      shadowRadius: 3,
      elevation: 2,
      justifyContent: 'space-around',
      alignItems: 'center',
    },
    Icons: {
      marginTop: 20,
    },
    Text: {
      width: '100%',
      marginBottom: 10,
      fontSize: 12,
      textAlign: 'center',
      color: colors.gray,
    },
    notificationView: {
      position: 'absolute',
      top: 10,
      right: 10,
      backgroundColor: colors.red,
      width: 30,
      height: 30,
      borderRadius: 15,
      ...Layout.center,
    },
    notificationText: {
      color: colors.white,
    },
  })
}
