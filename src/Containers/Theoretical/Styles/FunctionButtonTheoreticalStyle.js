import { StyleSheet } from 'react-native'

export default function ({
  colors,
  widthFunctionButton,
  heightFunctionButton,
}) {
  return StyleSheet.create({
    contentView: {
      width: widthFunctionButton,
      height: '25%',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: 5,
    },
    TouchableOpacity: {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    Icons: {
      marginBottom: 20,
    },
    Text: {
      width: '100%',
      fontSize: 16,
      textAlign: 'center',
      color: colors.white,
    },
  })
}
