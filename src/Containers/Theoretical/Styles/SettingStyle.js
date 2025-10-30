import { StyleSheet } from 'react-native'

export default function ({ colors, width, height }) {
  return StyleSheet.create({
    ViewModalFullScreen: {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    SettingTopics: {
      width: width - 40,
      backgroundColor: colors.white,
      // height: 410,
      borderRadius: 8,
      alignItems: 'center',
    },
    RadioForm: {
      flexDirection: 'row',
      marginTop: 27,
      flexWrap: 'wrap',
      alignItems: 'stretch',
      justifyContent: 'space-around',
    },
    TouchableOpacity: {
      width: 148,
      height: 40,
      backgroundColor: '#0d2b88',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      marginTop: 32,
      marginBottom: 20,
    },
    Title: {
      fontSize: 18,
      marginTop: 30,
      fontWeight: 'bold',
    },
    RadioButton: {
      margin: 10,
      width: 110,
    },
    RadioButtonInput: {
      backgroundColor: colors.darkGray,
    },
    RadioButtonLabel: {
      fontSize: 20,
      fontWeight: 'bold',
    },
    Text: {
      color: colors.white,
      fontWeight: 'bold',
    },
  })
}
