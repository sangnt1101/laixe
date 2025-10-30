import { StyleSheet } from 'react-native'

export default function () {
  return StyleSheet.create({
    listItem: {
      alignSelf: 'stretch',
      height: '100%',
      flexWrap: 'wrap',
      flexDirection: 'row',
      padding: 5,
      backgroundColor: '#ffffff',
    },
    flexScreen: {
      flex: 1,
    },
  })
}
